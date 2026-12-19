import type { CategoryId } from './categories';

export type StoryIconKey =
  | 'shirt'
  | 'sparkles'
  | 'heart'
  | 'shoppingBag'
  | 'creditCard'
  | 'truck'
  | 'sun'
  | 'layers';

export interface StorySlide {
  id: string;
  headline: string;
  caption: string;
  accentLabel: string;
  targetProductId: string;
  targetCategory?: CategoryId;
  gradientClass: string;
}

export interface StoryItem {
  id: string;
  title: string;
  icon: StoryIconKey;
  badge?: string;
  slides: StorySlide[];
}

export const STORIES: StoryItem[] = [
  {
    id: 'story-dors',
    title: 'دورس جدید',
    icon: 'shirt',
    badge: 'جدید',
    slides: [
      {
        id: 'st-1-1',
        headline: 'دورس پنبه‌ای رنگ سبز سِیج',
        caption: 'پارچه نرم و سرآستین کشباف خوش‌فرم، انتخابی صمیمی برای استایل اسپرت و روزمره.',
        accentLabel: 'کالکشن دورس',
        targetProductId: 'mia-dors-sage',
        gradientClass: 'from-[#344032] via-[#4e614c] to-[#344032]',
      },
      {
        id: 'st-1-2',
        headline: 'انتخاب آسان سایز در صفحه محصول',
        caption: 'می‌توانید موجودی نمونه سایزهای M، L و XL را پیش از افزودن به سبد خرید بررسی کنید.',
        accentLabel: 'راهنمای سایز',
        targetProductId: 'mia-dors-sage',
        gradientClass: 'from-[#2e3a2c] via-[#475a45] to-[#2e3a2c]',
      },
    ],
  },
  {
    id: 'story-tshirt',
    title: 'تیشرت نخی',
    icon: 'sun',
    badge: 'ویژه',
    slides: [
      {
        id: 'st-2-1',
        headline: 'تیشرت اورسایز کرم شیری',
        caption: 'استایل بیسیک، خنک و راحت برای ست‌کردن با شلوارهای جین و جاگر.',
        accentLabel: 'استایل روزمره',
        targetProductId: 'mia-tshirt-ivory',
        gradientClass: 'from-[#3e4c3c] via-[#5a6c57] to-[#3b4739]',
      },
    ],
  },
  {
    id: 'story-shomiz',
    title: 'شومیز لنین',
    icon: 'sparkles',
    slides: [
      {
        id: 'st-3-1',
        headline: 'ظرافت شومیز پرل با بافت لنین',
        caption: 'دکمه‌های صدفی، برش آزاد و رنگ سفید مرواریدی برای استایل‌های شیک و سبک.',
        accentLabel: 'ترند فصل',
        targetProductId: 'mia-shomiz-linen',
        gradientClass: 'from-[#424f40] via-[#5f6f5c] to-[#384436]',
      },
    ],
  },
  {
    id: 'story-snapppay',
    title: 'اقساطی اسنپ‌پی',
    icon: 'creditCard',
    badge: 'قسطی',
    slides: [
      {
        id: 'st-4-1',
        headline: 'خرید آسان‌تر با اسنپ‌پی',
        caption: 'در میا شاپ امکان خرید اقساطی از طریق اسنپ‌پی معرفی شده است؛ این نسخه یک پیش‌نمایش نمایشی است.',
        accentLabel: 'مزیت میا شاپ',
        targetProductId: 'mia-sport-set',
        gradientClass: 'from-[#304237] via-[#476a58] to-[#2e3c33]',
      },
    ],
  },
  {
    id: 'story-set',
    title: 'ست اسپرت',
    icon: 'layers',
    slides: [
      {
        id: 'st-5-1',
        headline: 'ست دو تکه سبز اکالیپتوسی',
        caption: 'دورس آزاد و شلوار واید کمرکش هماهنگ برای پیاده‌روی، سفر و استایل راحتی.',
        accentLabel: 'پیشنهاد ست',
        targetProductId: 'mia-sport-set',
        gradientClass: 'from-[#35443a] via-[#52695b] to-[#303d34]',
      },
    ],
  },
  {
    id: 'story-hoodie',
    title: 'هودی کژوال',
    icon: 'heart',
    slides: [
      {
        id: 'st-6-1',
        headline: 'هودی اوت‌میل کرم شنی',
        caption: 'حس گرم و دوست‌داشتنی در رنگ خنثی و محبوب پاییز و زمستان.',
        accentLabel: 'پرفروش نمونه',
        targetProductId: 'mia-hoodie-oatmeal',
        gradientClass: 'from-[#4a463d] via-[#666054] to-[#3d3a33]',
      },
    ],
  },
  {
    id: 'story-shipping',
    title: 'ارسال سراسری',
    icon: 'truck',
    slides: [
      {
        id: 'st-7-1',
        headline: 'همراه شما در سراسر کشور',
        caption: 'هر خرید، یک لبخند — میا شاپ با هدف تجربه خرید لذت‌بخش و ارسال به سراسر کشور.',
        accentLabel: 'تجربه خرید',
        targetProductId: 'mia-tshirt-striped',
        gradientClass: 'from-[#364234] via-[#4f624d] to-[#2f392d]',
      },
    ],
  },
  {
    id: 'story-tote',
    title: 'توت‌بگ میا',
    icon: 'shoppingBag',
    slides: [
      {
        id: 'st-8-1',
        headline: 'کیف کتان مینیمال با دسته سبز',
        caption: 'تکمیل‌کننده ساده و کاربردی برای تیپ دانشگاهی و خریدهای روزمره.',
        accentLabel: 'اکسسوری',
        targetProductId: 'mia-totebag-canvas',
        gradientClass: 'from-[#3f4a3d] via-[#566654] to-[#333c31]',
      },
    ],
  },
];
