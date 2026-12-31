import {
  ensurePublicReceiptsTable,
  getReceiptSqlClient,
  sanitizePublicReceiptPayload,
  verifyKonterXSignature,
  type PublicReceiptPayload,
} from './_lib/receiptDb.js';

const NO_STORE_HEADERS = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store, max-age=0',
};

const jsonResponse = (body: unknown, status = 200): Response =>
  new Response(JSON.stringify(body), {
    status,
    headers: NO_STORE_HEADERS,
  });

export async function GET(request: Request): Promise<Response> {
  const url = new URL(request.url);
  if (url.searchParams.get('ping') !== '1') {
    return jsonResponse({ ok: false, error: 'Method not allowed' }, 405);
  }

  const auth = verifyKonterXSignature(
    'ping',
    request.headers.get('x-konterx-timestamp'),
    request.headers.get('x-konterx-signature'),
  );
  if (!auth.valid) {
    return jsonResponse({ ok: false, error: auth.reason ?? 'Unauthorized' }, 401);
  }

  try {
    const sql = getReceiptSqlClient();
    await ensurePublicReceiptsTable(sql);
    const countRows = await sql`SELECT COUNT(*)::int AS total FROM public_receipts`;
    const totalReceipts = Number(countRows[0]?.total ?? 0);

    return jsonResponse({
      ok: true,
      service: 'bcell-online-receipt-sync',
      totalReceipts,
      serverTime: new Date().toISOString(),
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Database error';
    return jsonResponse({ ok: false, error: message }, 500);
  }
}

export async function POST(request: Request): Promise<Response> {
  let rawBody = '';
  try {
    rawBody = await request.text();
  } catch {
    return jsonResponse({ ok: false, error: 'Gagal membaca body request.' }, 400);
  }

  const auth = verifyKonterXSignature(
    rawBody,
    request.headers.get('x-konterx-timestamp'),
    request.headers.get('x-konterx-signature'),
  );
  if (!auth.valid) {
    return jsonResponse({ ok: false, error: auth.reason ?? 'Unauthorized' }, 401);
  }

  let parsedBody: unknown;
  try {
    parsedBody = JSON.parse(rawBody);
  } catch {
    return jsonResponse({ ok: false, error: 'Format JSON tidak valid.' }, 400);
  }

  const bodyObj = (parsedBody && typeof parsedBody === 'object' ? parsedBody : {}) as Record<string, unknown>;
  const rawList = Array.isArray(bodyObj.receipts)
    ? bodyObj.receipts
    : bodyObj.receipt
      ? [bodyObj.receipt]
      : [parsedBody];

  const validReceipts: PublicReceiptPayload[] = [];
  for (const item of rawList.slice(0, 50)) {
    const sanitized = sanitizePublicReceiptPayload(item);
    if (sanitized) {
      validReceipts.push(sanitized);
    }
  }

  if (validReceipts.length === 0) {
    return jsonResponse({ ok: false, error: 'Tidak ada payload nota valid yang dapat disimpan.' }, 400);
  }

  try {
    const sql = getReceiptSqlClient();
    await ensurePublicReceiptsTable(sql);

    const syncedTokens: string[] = [];
    for (const receipt of validReceipts) {
      const payloadJson = JSON.stringify(receipt);
      await sql`
        INSERT INTO public_receipts (
          public_token,
          receipt_type,
          receipt_code,
          entity_id,
          phone_last4,
          is_voided,
          payload,
          issued_at,
          updated_at
        )
        VALUES (
          ${receipt.public_token},
          ${receipt.receipt_type},
          ${receipt.receipt_code},
          ${receipt.entity_id},
          ${receipt.phone_last4},
          ${receipt.is_voided},
          ${payloadJson}::jsonb,
          ${receipt.issued_at}::timestamptz,
          ${receipt.updated_at}::timestamptz
        )
        ON CONFLICT (public_token)
        DO UPDATE SET
          receipt_type = EXCLUDED.receipt_type,
          receipt_code = EXCLUDED.receipt_code,
          entity_id = EXCLUDED.entity_id,
          phone_last4 = EXCLUDED.phone_last4,
          is_voided = EXCLUDED.is_voided,
          payload = EXCLUDED.payload,
          updated_at = EXCLUDED.updated_at
      `;
      syncedTokens.push(receipt.public_token);
    }

    return jsonResponse({
      ok: true,
      syncedCount: syncedTokens.length,
      syncedTokens,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Gagal menyimpan nota ke database cloud.';
    return jsonResponse({ ok: false, error: message }, 500);
  }
}
