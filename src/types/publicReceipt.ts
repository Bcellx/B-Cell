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

export interface PublicReceiptRecord {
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

export const formatPublicReceiptIDR = (val: number): string =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(Math.round(val || 0));

export const formatPublicReceiptDate = (iso: string): string => {
  try {
    return new Date(iso).toLocaleString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
};
