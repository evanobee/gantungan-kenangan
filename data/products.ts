export type ProductCategory = 'custom' | 'diy';

export interface BeadPalette {
  id: string;
  name: string;
  colors: string[];
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  image: string;
  shortDescription: string;
  description: string;
  unitPrice: number;
  unitLabel: string;
  unitWord: string;
  type: 'custom-keychain' | 'letter-beads' | 'rings' | 'nylon-thread';
}

export const BEAD_PALETTES: BeadPalette[] = [
  { id: 'pastel', name: 'Pastel', colors: ['#F7D9D7', '#E9E0F4', '#DCECE2', '#F7EDC9'] },
  { id: 'candy', name: 'Candy', colors: ['#F3B9B5', '#F9C74F', '#90DBF4', '#B8E0D2'] },
  { id: 'rainbow', name: 'Pelangi', colors: ['#F94144', '#F3722C', '#F9C74F', '#90BE6D', '#577590'] },
  { id: 'ocean', name: 'Samudra', colors: ['#DCECE2', '#A8DADC', '#457B9D', '#1D3557'] },
  { id: 'sunset', name: 'Senja', colors: ['#F7D9D7', '#F4A261', '#E76F51', '#F7EDC9'] },
];

export const THREAD_COLORS = [
  { id: 'pink', name: 'Pink', hex: '#F3B9B5' },
  { id: 'cream', name: 'Krem', hex: '#FFFAF4' },
  { id: 'lavender', name: 'Lavender', hex: '#E9E0F4' },
  { id: 'mint', name: 'Mint', hex: '#DCECE2' },
  { id: 'yellow', name: 'Kuning', hex: '#F7EDC9' },
  { id: 'dark', name: 'Hijau Tua', hex: '#30352E' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'custom-keychain',
    name: 'Gantungan Kunci Custom Nama',
    category: 'custom',
    image:
      'https://images.pexels.com/photos/5933529/pexels-photo-5933529.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    shortDescription: 'Gantungan kunci dengan nama pilihanmu, dirangkai dari manik-manik warna cerah.',
    description:
      'Gantungan kunci custom yang dibuat satu per satu dengan tangan. Pilih nama, warna manik-manik, dan warna benang favoritmu — kami rangkai menjadi kenangan kecil yang bisa dibawa ke mana-mana. Cocok untuk hadiah ulang tahun, sampul buku, tas, atau kado spesial untuk orang tersayang.',
    unitPrice: 15000,
    unitLabel: '/pcs',
    unitWord: 'pcs',
    type: 'custom-keychain',
  },
  {
    id: 'letter-beads',
    name: 'Manik-Manik Huruf',
    category: 'diy',
    image:
      'https://images.pexels.com/photos/1225127/pexels-photo-1225127.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    shortDescription: 'Manik-manik kotak berhuruf A-Z untuk membuat rangkaian namamu sendiri.',
    description:
      'Manik-manik huruf kotak dengan sudut membulat, warna cerah, dan huruf hitam yang jelas di tengah. Dijual per huruf sehingga kamu bebas membeli sesuai nama yang ingin dibuat. Dijual satuan per huruf, cocok untuk proyek DIY pembuka hadiah hingga dekorasi tas.',
    unitPrice: 500,
    unitLabel: '/huruf',
    unitWord: 'huruf',
    type: 'letter-beads',
  },
  {
    id: 'keychain-rings',
    name: 'Ring Gantungan Kunci',
    category: 'diy',
    image: "/foto/2.jpeg",
    shortDescription: 'Ring metal kokoh untuk menggantungkan hasil karyamu dengan rapi.',
    description:
      'Ring gantungan kunci metal berkualitas yang kuat dan tidak mudah berkarat. Pas untuk melengkapi gantungan kunci buatanmu sendiri, mulai dari manik-manik, tali, hingga hiasan lainnya. Dijual satuan per ring.',
    unitPrice: 500,
    unitLabel: '/ring',
    unitWord: 'ring',
    type: 'rings',
  },
  {
    id: 'nylon-thread',
    name: 'Benang Jahit Nilon',
    category: 'diy',
    image:
      'https://images.pexels.com/photos/2564890/pexels-photo-2564890.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    shortDescription: 'Benang nilon kuat dan lentur untuk merangkai manik-manik dengan aman.',
    description:
      'Benang jahit nilon yang kuat, lentur, dan tidak mudah putus — pas untuk merangkai manik-manik menjadi gantungan kunci yang tahan lama. Dijual per gantungan benang.',
    unitPrice: 5000,
    unitLabel: '/gantungan',
    unitWord: 'gantungan',
    type: 'nylon-thread',
  },
  {
    id: 'gantungan-kunci-2',
    name: 'Gantungan Kunci Custom Cantik',
    category: 'diy',
    image: "/foto/1.jpg",
    shortDescription: 'Gantungan kunci custom yang cantik dan unik.',
    description:
      'Benang jahit nilon yang kuat, lentur, dan tidak mudah putus — pas untuk merangkai manik-manik menjadi gantungan kunci yang tahan lama. Dijual per gantungan benang.',
    unitPrice: 15000,
    unitLabel: '/gantungan',
    unitWord: 'gantungan',
    type: 'gantungan-kunci-2',
  },
  {
    id: 'Manik-Manik-2',
    name: 'Manik-Manik Huruf Cantik',
    category: 'diy',
    image: "/foto/9.jpeg",
    shortDescription: 'Manik-manik huruf dengan desain cantik dan warna cerah.',
    description:
      'Manik-manik huruf yang indah dan bervariasi, cocok untuk membuat gantungan kunci custom yang unik. Dijual per huruf.',
    unitPrice: 500,
    unitLabel: '/huruf',
    unitWord: 'huruf',
    type: 'letter-beads',
  },
];

export const CUSTOM_PRODUCT = PRODUCTS[0];
