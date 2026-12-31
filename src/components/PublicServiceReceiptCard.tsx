import React from 'react';
import {
  CheckCircle2,
  Clock,
  Shield,
  MessageSquare,
  Smartphone,
  Printer,
  Ban,
  AlertTriangle,
} from 'lucide-react';
import {
  formatPublicReceiptDate,
  formatPublicReceiptIDR,
  type PublicReceiptRecord,
} from '../types/publicReceipt';
import { getWhatsAppLink } from '../data/storeConfig';
import { BCellLogo } from './BCellLogo';

interface PublicServiceReceiptCardProps {
  receipt: PublicReceiptRecord;
}

const SERVICE_STEPS = [
  { num: 1, label: 'Diterima & Cek', desc: 'Unit masuk & validasi sparepart' },
  { num: 2, label: 'Pengerjaan', desc: 'Perbaikan & pemasangan komponen' },
  { num: 3, label: 'Siap Diambil', desc: 'Selesai & menunggu pembayaran' },
  { num: 4, label: 'Lunas & Garansi', desc: 'Transaksi selesai, garansi aktif' },
];

export const PublicServiceReceiptCard: React.FC<PublicServiceReceiptCardProps> = ({ receipt }) => {
  const isPaid = !receipt.is_voided && receipt.payment_status === 'paid';
  const hasBalance = !receipt.is_voided && receipt.remaining_balance > 0;

  return (
    <div className="bg-black border border-zinc-800 rounded-3xl p-6 sm:p-9 shadow-2xl card-glow animate-in fade-in duration-300">
      {receipt.is_voided && (
        <div className="mb-6 flex items-start gap-3 rounded-2xl border border-rose-500/40 bg-rose-950/50 p-4 text-xs text-rose-200">
          <Ban className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
          <div>
            <p className="font-bold text-rose-300 uppercase tracking-wide">
              Nota Dibatalkan / Status Diubah (VOID)
            </p>
            <p className="mt-1 text-rose-200/90">
              {receipt.void_reason || 'Nota ini telah dibatalkan di sistem kasir sehingga tidak berlaku untuk klaim garansi.'}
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
              <span className="text-xs font-mono text-zinc-400">NOTA SERVIS RESMI:</span>
              <span className="text-sm font-mono font-bold text-white bg-zinc-900 px-2.5 py-1 rounded-lg border border-zinc-800">
                {receipt.receipt_code}
              </span>
              <span className="text-[10px] font-mono font-semibold text-blue-300 bg-blue-500/15 border border-blue-500/30 px-2 py-0.5 rounded">
                {receipt.public_token}
              </span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-white mt-2 flex items-center gap-2">
              <Smartphone className="w-5 h-5 text-blue-400 shrink-0" />
              <span>{receipt.device_model || 'Perangkat Servis'}</span>
            </h3>
            <p className="text-xs text-zinc-400 mt-1">
              Pelanggan: <strong className="text-zinc-200">{receipt.customer_name}</strong>
              {receipt.phone_masked ? ` (${receipt.phone_masked})` : ''} · Masuk: {formatPublicReceiptDate(receipt.issued_at)}
            </p>
            {receipt.device_imei_masked && (
              <p className="text-[11px] font-mono text-zinc-500 mt-0.5">
                IMEI/SN: {receipt.device_imei_masked}
              </p>
            )}
          </div>
        </div>

        <div className="sm:text-right">
          <span className="text-xs text-zinc-500 block mb-1">Status Pengerjaan:</span>
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border ${
              receipt.is_voided
                ? 'bg-rose-500/15 text-rose-300 border-rose-500/30'
                : isPaid
                  ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                  : 'bg-blue-500/15 text-blue-300 border-blue-500/30'
            }`}
          >
            {receipt.is_voided ? <Ban className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
            <span>{receipt.status_label}</span>
          </span>
          <p className="text-[10px] text-zinc-500 mt-1">
            Update: {formatPublicReceiptDate(receipt.updated_at)}
          </p>
        </div>
      </div>

      {/* 4-Step Progress Bar */}
      <div className="py-7 border-b border-zinc-800/80">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
          {SERVICE_STEPS.map((st) => {
            const isDone = !receipt.is_voided && receipt.progress_step >= st.num;
            return (
              <div
                key={st.num}
                className={`p-3.5 rounded-2xl border transition ${
                  isDone
                    ? 'bg-zinc-900/90 border-blue-500/40 text-white'
                    : 'bg-zinc-950 border-zinc-800/60 text-zinc-600'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${
                      isDone ? 'bg-blue-600 text-white' : 'bg-zinc-800 text-zinc-500'
                    }`}
                  >
                    LANGKAH {st.num}
                  </span>
                  {isDone && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                </div>
                <div className={`text-xs font-bold ${isDone ? 'text-white' : 'text-zinc-500'}`}>
                  {st.label}
                </div>
                <div className="text-[11px] text-zinc-400 mt-0.5 leading-tight">{st.desc}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Details */}
      <div className="pt-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-start text-xs">
        <div className="md:col-span-7 space-y-3">
          <div className="p-4 rounded-2xl bg-zinc-900/60 border border-zinc-800 space-y-3">
            <div>
              <span className="text-zinc-400 font-medium block mb-1">Keluhan / Kerusakan:</span>
              <p className="text-zinc-200 leading-relaxed">
                {receipt.damage_description || '-'}
              </p>
            </div>

            {receipt.unit_completeness && (
              <div className="pt-2 border-t border-zinc-800/80">
                <span className="text-zinc-400 font-medium block mb-0.5">Kelengkapan Unit:</span>
                <p className="text-zinc-300">{receipt.unit_completeness}</p>
              </div>
            )}

            {receipt.items.length > 0 && (
              <div className="pt-3 border-t border-zinc-800/80">
                <span className="text-zinc-400 font-medium block mb-2">Sparepart / Komponen Terpasang:</span>
                <div className="space-y-1.5">
                  {receipt.items.map((part, idx) => (
                    <div
                      key={`${part.name}-${idx}`}
                      className="flex items-center justify-between gap-2 rounded-lg bg-zinc-950/70 px-3 py-1.5 border border-zinc-800/70"
                    >
                      <span className="text-zinc-200">
                        {part.name} <span className="text-zinc-500">({part.qty}x)</span>
                      </span>
                      <span className="font-mono text-zinc-300 shrink-0">
                        {part.is_included ? 'Termasuk Paket' : formatPublicReceiptIDR(part.amount)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-zinc-400">
            {receipt.technician_label && (
              <span>
                Petugas: <strong className="text-white">{receipt.technician_label}</strong>
              </span>
            )}
            {receipt.warranty_days && receipt.warranty_days > 0 ? (
              <span className="flex items-center gap-1 text-emerald-400 font-medium">
                <Shield className="w-3.5 h-3.5" />
                <span>Garansi Toko {receipt.warranty_days} Hari</span>
              </span>
            ) : null}
            {receipt.security_token && (
              <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-300">
                Kode Keaslian: {receipt.security_token}
              </span>
            )}
          </div>
        </div>

        <div className="md:col-span-5 p-5 rounded-2xl bg-zinc-900 border border-zinc-800 space-y-4">
          <div className="space-y-1.5">
            <div className="flex justify-between text-zinc-400">
              <span>Status Pembayaran</span>
              <strong className={isPaid ? 'text-emerald-400' : 'text-amber-300'}>
                {isPaid ? 'LUNAS' : receipt.payment_method_label}
              </strong>
            </div>
            {receipt.paid_amount > 0 && hasBalance && (
              <div className="flex justify-between text-zinc-400">
                <span>Sudah Dibayar / DP</span>
                <span className="font-mono text-zinc-200">{formatPublicReceiptIDR(receipt.paid_amount)}</span>
              </div>
            )}
            {hasBalance && (
              <div className="flex justify-between text-amber-300 font-semibold">
                <span className="flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Sisa Tagihan</span>
                </span>
                <span className="font-mono">{formatPublicReceiptIDR(receipt.remaining_balance)}</span>
              </div>
            )}
            {receipt.due_date && hasBalance && (
              <div className="flex items-center gap-1.5 text-[11px] text-amber-300/90 pt-1">
                <Clock className="w-3.5 h-3.5" />
                <span>Jatuh Tempo: {receipt.due_date}</span>
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-zinc-800">
            <span className="text-zinc-400 block mb-1">Total Biaya Servis:</span>
            <div className="text-2xl font-extrabold text-blue-400 font-mono">
              {formatPublicReceiptIDR(receipt.total)}
            </div>
          </div>

          <div className="flex flex-col gap-2 pt-1 print:hidden">
            <a
              href={getWhatsAppLink(
                `Halo B-Cell Sangatta, saya ingin konfirmasi nota servis ${receipt.receipt_code} (${receipt.device_model || 'HP'}).`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-2.5 px-4 rounded-xl font-semibold text-xs transition flex items-center justify-center gap-2 shadow-md shadow-emerald-700/20"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Konfirmasi / Tanya Teknisi via WA</span>
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="w-full bg-zinc-800 hover:bg-zinc-700 text-zinc-200 py-2 px-4 rounded-xl font-semibold text-xs transition flex items-center justify-center gap-2 border border-zinc-700 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Cetak / Simpan PDF</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
