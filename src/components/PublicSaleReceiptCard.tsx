import React from 'react';
import {
  CheckCircle2,
  Receipt,
  Shield,
  MessageSquare,
  Printer,
  Ban,
  AlertTriangle,
  Clock,
} from 'lucide-react';
import {
  formatPublicReceiptDate,
  formatPublicReceiptIDR,
  type PublicReceiptRecord,
} from '../types/publicReceipt';
import { getWhatsAppLink } from '../data/storeConfig';
import { BCellLogo } from './BCellLogo';

interface PublicSaleReceiptCardProps {
  receipt: PublicReceiptRecord;
}

export const PublicSaleReceiptCard: React.FC<PublicSaleReceiptCardProps> = ({ receipt }) => {
  const isPaid = !receipt.is_voided && receipt.payment_status === 'lunas';
  const hasBalance = !receipt.is_voided && receipt.remaining_balance > 0;

  return (
    <div className="bg-black border border-zinc-800 rounded-3xl p-6 sm:p-9 shadow-2xl card-glow animate-in fade-in duration-300">
      {receipt.is_voided && (
        <div className="mb-6 flex items-start gap-3 rounded-2xl border border-rose-500/40 bg-rose-950/50 p-4 text-xs text-rose-200">
          <Ban className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-rose-300 uppercase tracking-wide">
              Transaksi Dibatalkan (VOID)
            </p>
            <p className="mt-1 text-rose-200/90">
              {receipt.void_reason || 'Nota penjualan ini telah dibatalkan di sistem kasir dan tidak lagi berlaku.'}
            </p>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-zinc-800/80 gap-4">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-zinc-800 p-2.5 shrink-0 hidden sm:flex items-center justify-center">
            <BCellLogo className="w-full h-full text-white" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono text-zinc-400">NOTA PEMBELIAN RESMI:</span>
              <span className="text-sm font-mono font-bold text-white bg-zinc-900 px-2.5 py-1 rounded-lg border border-zinc-800">
                {receipt.receipt_code}
              </span>
              <span className="text-[10px] font-mono font-semibold text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 rounded">
                {receipt.public_token}
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white mt-2 flex items-center gap-2">
              <Receipt className="w-5 h-5 text-emerald-400 shrink-0" />
              <span>{receipt.shop_name}</span>
            </h3>
            <p className="text-xs text-zinc-400 mt-1">
              Pelanggan: <strong className="text-zinc-200">{receipt.customer_name}</strong>
              {receipt.phone_masked ? ` (${receipt.phone_masked})` : ''} · Tanggal: {formatPublicReceiptDate(receipt.issued_at)}
            </p>
          </div>
        </div>

        <div className="sm:text-right">
          <span className="text-xs text-zinc-500 block mb-1">Status Transaksi:</span>
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border ${
              receipt.is_voided
                ? 'bg-rose-500/15 text-rose-300 border-rose-500/30'
                : isPaid
                  ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                  : 'bg-amber-500/15 text-amber-300 border-amber-500/30'
            }`}
          >
            {receipt.is_voided ? <Ban className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
            <span>{receipt.status_label}</span>
          </span>
        </div>
      </div>

      {/* Item List */}
      <div className="py-6 border-b border-zinc-800/80">
        <h4 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">
          Rincian Barang ({receipt.items.length} item)
        </h4>
        <div className="space-y-2">
          {receipt.items.map((item, idx) => (
            <div
              key={`${item.name}-${idx}`}
              className="flex items-start justify-between gap-3 rounded-xl bg-zinc-900/60 border border-zinc-800 px-4 py-3 text-xs"
            >
              <div className="min-w-0">
                <p className="font-semibold text-white">{item.name}</p>
                <p className="text-[11px] text-zinc-400 mt-0.5">
                  {item.qty}x @ {formatPublicReceiptIDR(item.unit_price)}
                </p>
                {item.imei_masked && (
                  <p className="text-[11px] font-mono text-zinc-500 mt-0.5">
                    IMEI: {item.imei_masked}
                  </p>
                )}
              </div>
              <span className="font-mono font-bold text-zinc-100 shrink-0">
                {formatPublicReceiptIDR(item.amount)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Summary & Actions */}
      <div className="pt-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-start text-xs">
        <div className="md:col-span-7 space-y-3">
          <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-2 text-zinc-300">
            <div className="flex items-center gap-2 text-emerald-400 font-semibold">
              <Shield className="w-4 h-4" />
              <span>Bukti Transaksi Resmi Konter B-Cell</span>
            </div>
            <p className="text-zinc-400 leading-relaxed">
              Simpan tautan nota digital ini sebagai bukti sah pembelian &amp; klaim garansi resmi di {receipt.shop_name}.
            </p>
            {receipt.security_token && (
              <p className="font-mono text-[11px] text-zinc-300 pt-1">
                Kode Keaslian: <strong className="text-white">{receipt.security_token}</strong>
              </p>
            )}
          </div>
        </div>

        <div className="md:col-span-5 p-5 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-3">
          <div className="space-y-1.5">
            <div className="flex justify-between text-zinc-400">
              <span>Subtotal</span>
              <span className="font-mono text-zinc-200">{formatPublicReceiptIDR(receipt.subtotal)}</span>
            </div>
            {receipt.discount_amount > 0 && (
              <div className="flex justify-between text-emerald-400">
                <span>Diskon</span>
                <span className="font-mono">-{formatPublicReceiptIDR(receipt.discount_amount)}</span>
              </div>
            )}
            {receipt.tax_amount > 0 && (
              <div className="flex justify-between text-zinc-400">
                <span>Pajak</span>
                <span className="font-mono text-zinc-200">{formatPublicReceiptIDR(receipt.tax_amount)}</span>
              </div>
            )}
            <div className="flex justify-between text-zinc-400">
              <span>Metode Bayar</span>
              <strong className="text-zinc-200">{receipt.payment_method_label}</strong>
            </div>
            {hasBalance && (
              <>
                <div className="flex justify-between text-zinc-400">
                  <span>Sudah Dibayar</span>
                  <span className="font-mono text-zinc-200">{formatPublicReceiptIDR(receipt.paid_amount)}</span>
                </div>
                <div className="flex justify-between text-amber-300 font-semibold">
                  <span className="flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>Sisa Tagihan</span>
                  </span>
                  <span className="font-mono">{formatPublicReceiptIDR(receipt.remaining_balance)}</span>
                </div>
                {receipt.due_date && (
                  <div className="flex items-center gap-1.5 text-[11px] text-amber-300/90">
                    <Clock className="w-3.5 h-3.5" />
                    <span>Jatuh Tempo: {receipt.due_date}</span>
                  </div>
                )}
              </>
            )}
          </div>

          <div className="pt-3 border-t border-zinc-800">
            <span className="text-zinc-400 block mb-1">Total Pembelian:</span>
            <div className="text-2xl font-extrabold text-emerald-400 font-mono">
              {formatPublicReceiptIDR(receipt.total)}
            </div>
          </div>

          <div className="flex flex-col gap-2 pt-1 print:hidden">
            <button
              type="button"
              onClick={() => window.print()}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white py-2.5 px-4 rounded-xl font-semibold text-xs transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>Cetak / Simpan PDF</span>
            </button>
            <a
              href={getWhatsAppLink(
                `Halo B-Cell Sangatta, saya ingin menanyakan nota pembelian ${receipt.receipt_code}.`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-zinc-800 hover:bg-zinc-700 text-zinc-200 py-2 px-4 rounded-xl font-semibold text-xs transition flex items-center justify-center gap-2 border border-zinc-700"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Hubungi Konter via WA</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
