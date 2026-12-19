import miaShopLogo from '../assets/images/mia_shop_logo.jpg';

export interface BrandPalette {
  primary: string;
  primaryHover: string;
  primarySoft: string;
  secondary: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  darkElevated: string;
}

export interface BrandConfig {
  id: string;
  persianName: string;
  latinName: string;
  domainTitle: string;
  slogan: string;
  description: string;
  previewNotice: string;
  installmentNote: string;
  shippingNote: string;
  logoUrl?: string;
  palette: BrandPalette;
  searchKeywords: string[];
}

export const BRAND: BrandConfig = {
  id: 'mia-shop',
  persianName: 'میا شاپ',
  latinName: 'Mia shop',
  domainTitle: 'پوشاک زنانه و دخترانه',
  slogan: 'هر خرید، یک لبخند',
  description:
    'فروشگاه اینترنتی میا شاپ؛ عرضه‌کننده انواع تیشرت، دورس، هودی و شومیز زنانه و دخترانه با تمرکز بر استایل‌های اسپرت، کژوال، روزمره و ترندهای روز، همراه با امکان خرید اقساطی از طریق اسنپ‌پی و ارسال به سراسر کشور.',
  previewNotice:
    'پیش‌نمایش طراحی میا شاپ؛ محصولات، قیمت‌ها، موجودی و شرایط پرداخت نمونه هستند.',
  installmentNote: 'امکان خرید اقساطی ۴ ماهه از طریق اسنپ‌پی (نمونه)',
  shippingNote: 'ارسال به سراسر کشور',
  logoUrl: miaShopLogo,
  palette: {
    primary: '#4e614c',
    primaryHover: '#3d4e3c',
    primarySoft: 'rgba(78, 97, 76, 0.1)',
    secondary: '#476a58',
    background: '#f7f7f4',
    surface: '#ffffff',
    surfaceAlt: '#efefe9',
    text: '#222922',
    muted: '#5f685e',
    border: '#e1e3db',
    dark: '#435041',
    darkElevated: '#364234',
  },
  searchKeywords: [
    'تیشرت اورسایز',
    'دورس نخی',
    'شومیز لنین',
    'هودی کژوال',
    'ست اسپرت',
    'شلوار جاگر',
  ],
};

export function getBrandStorageKey(key: string): string {
  return `${BRAND.id}_${key}`;
}

export function applyBrandCssVariables(palette: BrandPalette = BRAND.palette): void {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-primary-hover', palette.primaryHover);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-surface-alt', palette.surfaceAlt);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-dark-elevated', palette.darkElevated);
}
