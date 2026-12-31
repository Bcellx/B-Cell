import {
  checkManualLookupRateLimit,
  ensurePublicReceiptsTable,
  extractClientIp,
  getReceiptSqlClient,
} from './_lib/receiptDb.js';

const jsonResponse = (body: unknown, status = 200, extraHeaders?: Record<string, string>): Response =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store, max-age=0',
      ...extraHeaders,
    },
  });

const normalizeReceiptCodeInput = (rawCode: string): string[] => {
  const clean = rawCode.trim().toUpperCase().replace(/^#/, '');
  if (!clean) return [];

  if (/^\d+$/.test(clean)) {
    const padded = clean.padStart(4, '0');
    return [`SRV-${padded}`, `POS-${padded}`, `SRV-${clean}`, `POS-${clean}`];
  }

  const srvMatch = clean.match(/^SRV[- ]?(\d+)$/);
  if (srvMatch) {
    return [`SRV-${srvMatch[1].padStart(4, '0')}`, `SRV-${srvMatch[1]}`];
  }

  const posMatch = clean.match(/^POS[- ]?(\d+)$/);
  if (posMatch) {
    return [`POS-${posMatch[1].padStart(4, '0')}`, `POS-${posMatch[1]}`];
  }

  return [clean];
};

export async function GET(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const rawToken = (url.searchParams.get('token') || url.searchParams.get('kode') || '').trim().toUpperCase();
  const rawCode = (url.searchParams.get('code') || '').trim().toUpperCase();
  const rawPhone4 = (url.searchParams.get('phone4') || '').replace(/\D/g, '');

  const isFullPublicToken = /^BC-[A-Z0-9]{8,24}$/.test(rawToken);
  const codeCandidate = isFullPublicToken ? '' : (rawCode || rawToken);

  if (!isFullPublicToken && !codeCandidate) {
    return jsonResponse(
      {
        ok: false,
        error: 'Masukkan kode nota atau tautan nota resmi dari WhatsApp / struk.',
      },
      400,
    );
  }

  if (!isFullPublicToken && rawPhone4.length !== 4) {
    return jsonResponse(
      {
        ok: false,
        requiresPhone4: true,
        error: 'Untuk menjaga privasi pelanggan, masukkan juga 4 digit terakhir nomor HP Anda.',
      },
      400,
    );
  }

  try {
    const sql = getReceiptSqlClient();
    await ensurePublicReceiptsTable(sql);

    if (isFullPublicToken) {
      const rows = await sql`
        SELECT payload
        FROM public_receipts
        WHERE public_token = ${rawToken}
        LIMIT 1
      `;
      if (rows.length === 0) {
        return jsonResponse(
          {
            ok: false,
            error: 'Nota tidak ditemukan. Pastikan kode tautan benar atau tunggu beberapa detik jika transaksi baru saja dibuat.',
          },
          404,
        );
      }
      return jsonResponse({ ok: true, receipt: rows[0].payload });
    }

    const clientIp = extractClientIp(request);
    const rateLimit = await checkManualLookupRateLimit(sql, clientIp);
    if (!rateLimit.allowed) {
      return jsonResponse(
        {
          ok: false,
          error: 'Terlalu banyak percobaan pencarian nota. Silakan coba lagi dalam beberapa menit atau buka langsung dari tautan WhatsApp / QR struk.',
        },
        429,
        { 'Retry-After': String(rateLimit.retryAfterSeconds) },
      );
    }

    const candidates = normalizeReceiptCodeInput(codeCandidate);
    const rows = await sql`
      SELECT payload
      FROM public_receipts
      WHERE receipt_code = ANY(${candidates})
        AND phone_last4 = ${rawPhone4}
      ORDER BY updated_at DESC
      LIMIT 1
    `;

    if (rows.length === 0) {
      return jsonResponse(
        {
          ok: false,
          error: 'Nota tidak ditemukan. Periksa kembali Nomor Nota dan 4 digit terakhir nomor HP Anda.',
        },
        404,
      );
    }

    return jsonResponse({ ok: true, receipt: rows[0].payload });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Layanan lacak nota sedang gangguan sementara.';
    return jsonResponse({ ok: false, error: message }, 500);
  }
}
