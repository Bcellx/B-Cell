/**
 * Konfigurasi Utama Konter B-Cell Sangatta
 * Digunakan secara terpusat untuk konsistensi nomor kontak, alamat, dan link komunikasi.
 */

export const STORE_CONFIG = {
  name: 'Konter B-Cell Sangatta',
  shortName: 'B-Cell',
  tagline: 'Service HP Express & Penjualan Sparepart HP OEM/Original Terpercaya Sangatta',
  address: 'Jl. Margo Santoso 2 RT.41, Sangatta, Kab. Kutai Timur, Kalimantan Timur',
  streetAddress: 'Jl. Margo Santoso 2 RT.41',
  locality: 'Sangatta',
  region: 'Kalimantan Timur',
  postalCode: '75683',
  phoneRaw: '082259116538',
  phoneFormatted: '0822-5911-6538',
  whatsappNumber: '6282259116538',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61576051101379&locale=id_ID',
  shopeeUrl: 'https://shopee.co.id/boroallocell',
  shopeeHandle: 'boroallocell',
  googleMapsUrl: 'https://share.google/pLVQPXjPMADQlHlRQ',
  latitude: 0.5096054,
  longitude: 117.5436609,
  operatingHours: {
    weekday: 'Setiap Hari (Senin – Minggu): 08.00 – 22.00 WITA',
    weekend: 'Hari Libur Tetap Buka: 08.00 – 22.00 WITA'
  }
};

export const getWhatsAppLink = (message: string) => {
  return `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
};
