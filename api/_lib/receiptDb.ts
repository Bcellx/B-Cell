import crypto from 'node:crypto';
import { neon, type NeonQueryFunction } from '@neondatabase/serverless';

export type PublicReceiptType = 'service' | 'sale';

export interface PublicReceiptItem {
  name: string;
  qty: number;
  unit_price: number;
  amount: number;
  imei_masked?: string | null;
  is_included?: boolean;
  description?: string | null;
}

export interface PublicReceiptPayload {
  public_token: string;
  receipt_type: PublicReceiptType;
  receipt_code: string;
  entity_id: number;
  phone_last4: string | null;
  phone_masked: string | null;
  customer_name: string;
  status_code: string;
  status_label: string;
  progress_step: number;
  is_voided: boolean;
  void_reason?: string | null;
  device_model?: string | null;
  device_imei_masked?: string | null;
  damage_description?: string | null;
  unit_completeness?: string | null;
  technician_label?: string | null;
  warranty_days?: number | null;
  items: PublicReceiptItem[];
  service_cost?: number | null;
  subtotal: number;
  discount_amount: number;
  tax_amount: number;
  total: number;
  paid_amount: number;
  remaining_balance: number;
  payment_status: string;
  payment_method_label: string;
  due_date?: string | null;
  security_token?: string | null;
  issued_at: string;
  updated_at: string;
  shop_name: string;
  shop_address?: string | null;
  shop_phone?: string | null;
  shop_operating_hours?: string | null;
  receipt_footer?: string | null;
}

let sqlClient: NeonQueryFunction<false, false> | null = null;
let tableInitPromise: Promise<void> | null = null;

export const getReceiptSqlClient = (): NeonQueryFunction<false, false> => {
  if (sqlClient) return sqlClient;
  const databaseUrl =
    process.env.DATABASE_URL?.trim() ||
    process.env.POSTGRES_URL?.trim() ||
    process.env.NEON_DATABASE_URL?.trim() ||
    '';
  if (!databaseUrl) {
    throw new Error('DATABASE_URL belum dikonfigurasi pada environment Vercel.');
  }
  sqlClient = neon(databaseUrl);
  return sqlClient;
};

export const ensurePublicReceiptsTable = async (
  sql: NeonQueryFunction<false, false>,
): Promise<void> => {
  if (!tableInitPromise) {
    tableInitPromise = (async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS public_receipts (
          public_token VARCHAR(40) PRIMARY KEY,
          receipt_type VARCHAR(16) NOT NULL,
          receipt_code VARCHAR(32) NOT NULL,
          entity_id INTEGER NOT NULL,
          phone_last4 VARCHAR(8),
          is_voided BOOLEAN NOT NULL DEFAULT FALSE,
          payload JSONB NOT NULL,
          issued_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;
      await sql`
        CREATE INDEX IF NOT EXISTS idx_public_receipts_code_phone
        ON public_receipts (receipt_code, phone_last4)
      `;
      await sql`
        CREATE INDEX IF NOT EXISTS idx_public_receipts_updated_at
        ON public_receipts (updated_at DESC)
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS receipt_lookup_rate_limits (
          ip_hash VARCHAR(64) PRIMARY KEY,
          attempts INTEGER NOT NULL DEFAULT 1,
          window_started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;
    })().catch((err) => {
      tableInitPromise = null;
      throw err;
    });
  }
  return tableInitPromise;
};

const MAX_SIGNATURE_AGE_SECONDS = 300;
const MANUAL_LOOKUP_RATE_LIMIT_MAX = 15;
const MANUAL_LOOKUP_RATE_LIMIT_WINDOW_SECONDS = 600;

export const extractClientIp = (request: Request): string => {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  const realIp = request.headers.get('x-real-ip')?.trim();
  if (realIp) return realIp;
  return 'unknown';
};

export const checkManualLookupRateLimit = async (
  sql: NeonQueryFunction<false, false>,
  clientIp: string,
): Promise<{ allowed: boolean; retryAfterSeconds: number; remaining: number }> => {
  const ipHash = crypto.createHash('sha256').update(`bcell-receipt-rl:${clientIp}`).digest('hex');

  const rows = await sql`
    INSERT INTO receipt_lookup_rate_limits (ip_hash, attempts, window_started_at, updated_at)
    VALUES (${ipHash}, 1, NOW(), NOW())
    ON CONFLICT (ip_hash) DO UPDATE SET
      attempts = CASE
        WHEN receipt_lookup_rate_limits.window_started_at < NOW() - INTERVAL '10 minutes' THEN 1
        ELSE receipt_lookup_rate_limits.attempts + 1
      END,
      window_started_at = CASE
        WHEN receipt_lookup_rate_limits.window_started_at < NOW() - INTERVAL '10 minutes' THEN NOW()
        ELSE receipt_lookup_rate_limits.window_started_at
      END,
      updated_at = NOW()
    RETURNING
      attempts,
      GREATEST(1, CEIL(EXTRACT(EPOCH FROM (window_started_at + INTERVAL '10 minutes' - NOW())))::int) AS retry_after_sec
  `;

  if (Math.random() < 0.05) {
    void sql`
      DELETE FROM receipt_lookup_rate_limits
      WHERE updated_at < NOW() - INTERVAL '1 day'
    `.catch(() => undefined);
  }

  const attempts = Number(rows[0]?.attempts ?? 1);
  const retryAfterSeconds = Math.min(
    MANUAL_LOOKUP_RATE_LIMIT_WINDOW_SECONDS,
    Math.max(1, Number(rows[0]?.retry_after_sec ?? MANUAL_LOOKUP_RATE_LIMIT_WINDOW_SECONDS)),
  );

  return {
    allowed: attempts <= MANUAL_LOOKUP_RATE_LIMIT_MAX,
    retryAfterSeconds,
    remaining: Math.max(0, MANUAL_LOOKUP_RATE_LIMIT_MAX - attempts),
  };
};

export const verifyKonterXSignature = (
  rawBody: string,
  timestampHeader: string | string[] | null | undefined,
  signatureHeader: string | string[] | null | undefined,
): { valid: boolean; reason?: string } => {
  const secret = process.env.ONLINE_RECEIPT_SYNC_SECRET?.trim();
  if (!secret) {
    return { valid: false, reason: 'ONLINE_RECEIPT_SYNC_SECRET belum diatur di server web.' };
  }

  const tsStr = Array.isArray(timestampHeader) ? timestampHeader[0] : timestampHeader;
  const sigStr = Array.isArray(signatureHeader) ? signatureHeader[0] : signatureHeader;
  if (!tsStr || !sigStr) {
    return { valid: false, reason: 'Header otentikasi X-KonterX-Timestamp / X-KonterX-Signature tidak lengkap.' };
  }

  const timestampSec = Number.parseInt(tsStr, 10);
  if (!Number.isFinite(timestampSec)) {
    return { valid: false, reason: 'Timestamp tidak valid.' };
  }

  const nowSec = Math.floor(Date.now() / 1000);
  if (Math.abs(nowSec - timestampSec) > MAX_SIGNATURE_AGE_SECONDS) {
    return { valid: false, reason: 'Timestamp kedaluwarsa (melebihi 5 menit).' };
  }

  const expectedHex = crypto
    .createHmac('sha256', secret)
    .update(`${timestampSec}.${rawBody}`)
    .digest('hex');

  const expectedBuf = Buffer.from(expectedHex, 'hex');
  const providedBuf = Buffer.from(sigStr.trim().toLowerCase(), 'hex');
  if (expectedBuf.length !== providedBuf.length) {
    return { valid: false, reason: 'Signature tidak cocok.' };
  }

  const isEqual = crypto.timingSafeEqual(expectedBuf, providedBuf);
  return isEqual ? { valid: true } : { valid: false, reason: 'Signature tidak valid.' };
};

const toSafeString = (value: unknown, maxLen = 300): string | null => {
  if (typeof value !== 'string') return null;
  const trimmed = value.trim();
  return trimmed ? trimmed.slice(0, maxLen) : null;
};

const toSafeNumber = (value: unknown, fallback = 0): number => {
  const num = Number(value);
  return Number.isFinite(num) ? Math.round(num) : fallback;
};

/**
 * Validasi & whitelist ketat payload nota publik sebelum disimpan ke Neon Postgres.
 * Menjamin tidak ada field internal (buy_price, margin, supplier, dll.) yang lolos tersimpan.
 */
export const sanitizePublicReceiptPayload = (raw: unknown): PublicReceiptPayload | null => {
  if (!raw || typeof raw !== 'object') return null;
  const record = raw as Record<string, unknown>;

  const publicToken = toSafeString(record.public_token, 40)?.toUpperCase();
  const receiptType = record.receipt_type === 'service' || record.receipt_type === 'sale'
    ? record.receipt_type
    : null;
  const receiptCode = toSafeString(record.receipt_code, 32)?.toUpperCase();
  const entityId = toSafeNumber(record.entity_id, 0);

  if (!publicToken || !receiptType || !receiptCode || entityId <= 0) {
    return null;
  }

  const rawItems = Array.isArray(record.items) ? record.items : [];
  const items: PublicReceiptItem[] = rawItems
    .slice(0, 100)
    .filter((entry): entry is Record<string, unknown> => Boolean(entry && typeof entry === 'object'))
    .map((entry) => ({
      name: toSafeString(entry.name, 200) ?? 'Item',
      qty: Math.max(1, toSafeNumber(entry.qty, 1)),
      unit_price: Math.max(0, toSafeNumber(entry.unit_price, 0)),
      amount: Math.max(0, toSafeNumber(entry.amount, 0)),
      imei_masked: toSafeString(entry.imei_masked, 32),
      is_included: Boolean(entry.is_included),
      description: toSafeString(entry.description, 160),
    }));

  const phoneLast4Raw = toSafeString(record.phone_last4, 8);
  const phoneLast4 = phoneLast4Raw ? phoneLast4Raw.replace(/\D/g, '').slice(-4) || null : null;

  return {
    public_token: publicToken,
    receipt_type: receiptType,
    receipt_code: receiptCode,
    entity_id: entityId,
    phone_last4: phoneLast4,
    phone_masked: toSafeString(record.phone_masked, 32),
    customer_name: toSafeString(record.customer_name, 120) ?? 'Pelanggan',
    status_code: toSafeString(record.status_code, 48) ?? 'in_progress',
    status_label: toSafeString(record.status_label, 80) ?? 'Diproses',
    progress_step: Math.min(4, Math.max(1, toSafeNumber(record.progress_step, 1))),
    is_voided: Boolean(record.is_voided),
    void_reason: toSafeString(record.void_reason, 200),
    device_model: toSafeString(record.device_model, 160),
    device_imei_masked: toSafeString(record.device_imei_masked, 32),
    damage_description: toSafeString(record.damage_description, 500),
    unit_completeness: toSafeString(record.unit_completeness, 250),
    technician_label: toSafeString(record.technician_label, 80),
    warranty_days: record.warranty_days !== undefined && record.warranty_days !== null
      ? Math.max(0, toSafeNumber(record.warranty_days, 0))
      : null,
    items,
    service_cost: record.service_cost !== undefined && record.service_cost !== null
      ? Math.max(0, toSafeNumber(record.service_cost, 0))
      : null,
    subtotal: Math.max(0, toSafeNumber(record.subtotal, 0)),
    discount_amount: Math.max(0, toSafeNumber(record.discount_amount, 0)),
    tax_amount: Math.max(0, toSafeNumber(record.tax_amount, 0)),
    total: Math.max(0, toSafeNumber(record.total, 0)),
    paid_amount: Math.max(0, toSafeNumber(record.paid_amount, 0)),
    remaining_balance: Math.max(0, toSafeNumber(record.remaining_balance, 0)),
    payment_status: toSafeString(record.payment_status, 32) ?? 'belum_lunas',
    payment_method_label: toSafeString(record.payment_method_label, 64) ?? '-',
    due_date: toSafeString(record.due_date, 32),
    security_token: toSafeString(record.security_token, 40),
    issued_at: toSafeString(record.issued_at, 40) ?? new Date().toISOString(),
    updated_at: toSafeString(record.updated_at, 40) ?? new Date().toISOString(),
    shop_name: toSafeString(record.shop_name, 120) ?? 'Konter B-Cell Sangatta',
    shop_address: toSafeString(record.shop_address, 250),
    shop_phone: toSafeString(record.shop_phone, 40),
    shop_operating_hours: toSafeString(record.shop_operating_hours, 120),
    receipt_footer: toSafeString(record.receipt_footer, 300),
  };
};
