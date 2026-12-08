import { SITE_CONFIG } from './config';
import { formatCurrency } from './formatCurrency';

export interface OrderDetails {
  productName: string;
  customName?: string;
  beadColor?: string;
  threadColor?: string;
  quantityLabel: string;
  unitPrice: number;
  total: number;
}

function buildOrderMessage(order: OrderDetails): string {
  const lines = [
    'Halo Gantungan Kenangan!',
    '',
    'Saya mau memesan ' + order.productName + ':',
    '',
    'Produk: ' + order.productName,
  ];
  if (order.customName) lines.push('Nama: ' + order.customName);
  if (order.beadColor) lines.push('Warna manik-manik: ' + order.beadColor);
  if (order.threadColor) lines.push('Warna benang: ' + order.threadColor);
  lines.push(
    'Jumlah: ' + order.quantityLabel,
    'Harga satuan: ' + formatCurrency(order.unitPrice),
    'Total: ' + formatCurrency(order.total),
    '',
    'Mohon informasi proses pemesanannya. Terima kasih!'
  );
  return lines.join(String.fromCharCode(10));
}

export function buildWhatsAppUrl(order: OrderDetails): string {
  const text = buildOrderMessage(order);
  return 'https://wa.me/' + SITE_CONFIG.whatsappNumber + '?text=' + encodeURIComponent(text);
}
