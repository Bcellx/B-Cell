import React, { useState, useEffect, useCallback } from 'react';
import {
  Search,
  MessageSquare,
  AlertCircle,
  Loader2,
  QrCode,
  ShieldCheck,
} from 'lucide-react';
import { getWhatsAppLink } from '../data/storeConfig';
import type { PublicReceiptRecord } from '../types/publicReceipt';
import { PublicServiceReceiptCard } from './PublicServiceReceiptCard';
import { PublicSaleReceiptCard } from './PublicSaleReceiptCard';

const extractInitialTokenFromUrl = (): string => {
  if (typeof window === 'undefined') return '';
  const params = new URLSearchParams(window.location.search);
  const fromQuery = (params.get('kode') || params.get('token') || params.get('code') || '').trim();
  if (fromQuery) return fromQuery.toUpperCase();

  const pathMatch = window.location.pathname.match(/^\/nota\/([A-Za-z0-9-]+)$/i);
  if (pathMatch?.[1]) return pathMatch[1].toUpperCase();

  return '';
};

const isFullPublicToken = (value: string): boolean => /^BC-[A-Z0-9]{8,24}$/i.test(value.trim());

export const ServiceTracker: React.FC = () => {
  const [codeInput, setCodeInput] = useState<string>(() => extractInitialTokenFromUrl());
  const [phone4Input, setPhone4Input] = useState<string>('');
  const [receipt, setReceipt] = useState<PublicReceiptRecord | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [hasSearched, setHasSearched] = useState<boolean>(false);

  const fetchReceipt = useCallback(async (rawCode: string, rawPhone4: string) => {
    const cleanCode = rawCode.trim().toUpperCase();
    const cleanPhone4 = rawPhone4.replace(/\D/g, '').slice(0, 4);

    if (!cleanCode) {
      setErrorMessage('Masukkan nomor nota atau kode tautan nota terlebih dahulu.');
      return;
    }

    const usingToken = isFullPublicToken(cleanCode);
    if (!usingToken && cleanPhone4.length !== 4) {
      setErrorMessage('Masukkan 4 digit terakhir nomor HP Anda untuk verifikasi keamanan.');
      return;
    }

    setIsLoading(true);
    setErrorMessage('');
    setHasSearched(true);

    try {
      const qs = usingToken
        ? `token=${encodeURIComponent(cleanCode)}`
        : `code=${encodeURIComponent(cleanCode)}&phone4=${encodeURIComponent(cleanPhone4)}`;
      const response = await fetch(`/api/receipt?${qs}`, {
        headers: { Accept: 'application/json' },
      });
      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; receipt?: PublicReceiptRecord; error?: string }
        | null;

      if (!response.ok || !data?.ok || !data.receipt) {
        setReceipt(null);
        setErrorMessage(
          data?.error || 'Nota tidak ditemukan. Pastikan Nomor Nota & 4 digit terakhir HP sudah benar.',
        );
        return;
      }

      setReceipt(data.receipt);
      setErrorMessage('');
    } catch {
      setReceipt(null);
      setErrorMessage('Gagal terhubung ke server nota online. Periksa koneksi internet Anda lalu coba lagi.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const initialToken = extractInitialTokenFromUrl();
    if (initialToken && isFullPublicToken(initialToken)) {
      setCodeInput(initialToken);
      void fetchReceipt(initialToken, '');
    }
  }, [fetchReceipt]);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    void fetchReceipt(codeInput, phone4Input);
  };

  const showPhone4Field = !isFullPublicToken(codeInput);

  return (
    <section id="tracking" className="py-10 md:py-14 bg-zinc-950/80 border-t border-zinc-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Search Form */}
        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto mb-10 print:hidden">
          <div className="flex flex-col sm:flex-row gap-2 p-2 bg-black border border-zinc-800 rounded-2xl shadow-xl focus-within:border-blue-500 transition">
            <div className="flex items-center flex-1 gap-2 px-2">
              <Search className="w-4 h-4 text-zinc-500 shrink-0" />
              <input
                type="text"
                value={codeInput}
                onChange={(e) => setCodeInput(e.target.value)}
                placeholder="No. Nota (SRV-0004 / POS-0125) atau Kode BC-..."
                className="w-full bg-transparent py-2 text-base sm:text-sm text-white focus:outline-none placeholder:text-zinc-600 font-mono"
              />
            </div>

            {showPhone4Field && (
              <div className="flex items-center sm:w-44 border-t sm:border-t-0 sm:border-l border-zinc-800 pt-2 sm:pt-0 sm:pl-3 px-2">
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={4}
                  value={phone4Input}
                  onChange={(e) => setPhone4Input(e.target.value.replace(/\D/g, '').slice(0, 4))}
                  placeholder="4 digit akhir HP"
                  className="w-full bg-transparent py-2 text-base sm:text-sm text-white focus:outline-none placeholder:text-zinc-600 font-mono"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="bg-blue-600 hover:bg-blue-500 disabled:bg-zinc-700 text-white px-5 py-2.5 rounded-xl text-xs font-semibold transition shrink-0 cursor-pointer flex items-center justify-center gap-1.5"
            >
              {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
              <span>{isLoading ? 'Mencari...' : 'Cek Nota'}</span>
            </button>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-center gap-4 text-[11px] text-zinc-500">
            <span className="inline-flex items-center gap-1">
              <QrCode className="w-3.5 h-3.5 text-blue-400" />
              <span>Buka otomatis via link WA, scan QR struk, atau masukkan No. Nota + 4 digit akhir HP</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Privasi No. HP &amp; IMEI otomatis tersamar</span>
            </span>
          </div>
        </form>

        {/* Loading State */}
        {isLoading && (
          <div className="py-12 text-center text-zinc-400 flex flex-col items-center gap-3">
            <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
            <p className="text-xs font-mono">Memuat data nota resmi Konter B-Cell...</p>
          </div>
        )}

        {/* Result Card */}
        {!isLoading && receipt && (
          receipt.receipt_type === 'service'
            ? <PublicServiceReceiptCard receipt={receipt} />
            : <PublicSaleReceiptCard receipt={receipt} />
        )}

        {/* Error / Not Found State */}
        {!isLoading && !receipt && (errorMessage || hasSearched) && (
          <div className="p-8 rounded-3xl bg-zinc-950 border border-zinc-800 text-center max-w-xl mx-auto space-y-4">
            <AlertCircle className="w-10 h-10 text-amber-400 mx-auto" />
            <h3 className="text-lg font-bold text-white">Nota Tidak Ditemukan</h3>
            <p className="text-xs text-zinc-400 leading-relaxed">
              {errorMessage || 'Pastikan nomor nota dan 4 digit terakhir nomor HP Anda sesuai dengan yang tercatat di kasir.'}
            </p>
            <div className="pt-2">
              <a
                href={getWhatsAppLink(
                  `Halo B-Cell Sangatta, saya ingin cek status nota saya (${codeInput || '-'}). Mohon dibantu ya.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white py-2.5 px-5 rounded-xl text-xs font-semibold transition"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Tanya Langsung ke WhatsApp Konter</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
