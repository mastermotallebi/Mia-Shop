import type { CategoryId } from './categories';

import heroFashionImg from '../assets/images/hero_mia_fashion_1797666178435.jpg';
import tshirtOversizeImg from '../assets/images/product_tshirt_oversize_1797666177818.jpg';
import dorsSweatshirtImg from '../assets/images/product_dors_sweatshirt_1797666179102.jpg';
import shomizLinenImg from '../assets/images/product_shomiz_linen_1797666179202.jpg';
import hoodieCasualImg from '../assets/images/product_hoodie_casual_1797666179707.jpg';
import sportSetImg from '../assets/images/product_sport_set_1797666177173.jpg';
import totebagCanvasSvg from '../assets/images/product_totebag_canvas.svg';
import shomizPopelinSvg from '../assets/images/product_shomiz_popelin.svg';

export interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  targetProductId?: string;
  targetCategory?: CategoryId;
  image: string;
  gradientBg: string;
}

export interface PromoQuadCard {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
  surfaceGradient: string;
}

export interface PartnerBrand {
  id: string;
  name: string;
  subtitle: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-collection',
    eyebrow: 'کالکشن کژوال و روزمره میا شاپ',
    title: 'هر خرید، یک لبخند',
    subtitle:
      'تیشرت‌های نخی، دورس‌های لطیف و شومیزهای ترند زنانه و دخترانه با امکان خرید اقساطی اسنپ‌پی',
    ctaLabel: 'مشاهده جدیدترین‌ها',
    targetProductId: 'mia-dors-sage',
    image: heroFashionImg,
    gradientBg: 'from-[#334031] via-[#435041] to-[#566654]',
  },
  {
    id: 'slide-dors',
    eyebrow: 'استایل اسپرت و راحت',
    title: 'دورس و هودی‌های فصل',
    subtitle:
      'رنگ‌های ملایم سبز سِیج و کرم شنی با پارچه پنبه‌ای خوش‌فرم برای روزهای خنک و پرانرژی',
    ctaLabel: 'بررسی دورس و هودی',
    targetCategory: 'dors',
    image: dorsSweatshirtImg,
    gradientBg: 'from-[#2f3b2d] via-[#425240] to-[#586a56]',
  },
  {
    id: 'slide-shomiz',
    eyebrow: 'ظرافت و خنکی پارچه لنین',
    title: 'شومیزهای سبک دخترانه',
    subtitle:
      'برش آزاد و دکمه‌های صدفی، مناسب قرارهای دوستانه، استایل دانشگاهی و ارسال به سراسر کشور',
    ctaLabel: 'مشاهده شومیزها',
    targetCategory: 'shomiz',
    image: shomizLinenImg,
    gradientBg: 'from-[#3b4739] via-[#4e5f4b] to-[#687965]',
  },
];

export const QUAD_BANNERS: PromoQuadCard[] = [
  {
    id: 'quad-tshirts',
    tag: 'بیسیک و ترند',
    title: 'تیشرت‌های اورسایز',
    subtitle: 'نخی، خنک و خوش‌استایل',
    categoryId: 'tshirts',
    image: tshirtOversizeImg,
    surfaceGradient: 'from-[#3d4c3b] via-[#4e614c] to-[#61755f]',
  },
  {
    id: 'quad-dors',
    tag: 'استایل اسپرت',
    title: 'دورس و هودی',
    subtitle: 'لطیف و چهارفصل',
    categoryId: 'dors',
    image: hoodieCasualImg,
    surfaceGradient: 'from-[#444e42] via-[#556352] to-[#687765]',
  },
  {
    id: 'quad-shomiz',
    tag: 'شیک و دخترانه',
    title: 'شومیزهای لنین و پاپلین',
    subtitle: 'رنگ‌های آرام و دلنشین',
    categoryId: 'shomiz',
    image: shomizPopelinSvg,
    surfaceGradient: 'from-[#4c5a4a] via-[#5e6e5b] to-[#748570]',
  },
  {
    id: 'quad-acc',
    tag: 'تکمیل استایل',
    title: 'ست اسپرت و توت‌بگ',
    subtitle: 'هماهنگ و کاربردی',
    categoryId: 'accessories',
    image: totebagCanvasSvg,
    surfaceGradient: 'from-[#364234] via-[#475645] to-[#5a6b57]',
  },
];

export const PARTNER_BRANDS_ROW_1: PartnerBrand[] = [
  { id: 'st-oversize', name: 'Oversize', subtitle: 'قواره‌های آزاد و راحت' },
  { id: 'st-casual', name: 'Casual', subtitle: 'استایل روزمره دخترانه' },
  { id: 'st-cotton', name: 'Cotton', subtitle: 'پارچه نخی لطیف' },
  { id: 'st-linen', name: 'Linen', subtitle: 'شومیزهای سبک و خنک' },
  { id: 'st-sport', name: 'Sport Chic', subtitle: 'اسپرت و پرانرژی' },
  { id: 'st-snapppay', name: 'SnappPay', subtitle: 'امکان خرید اقساطی' },
];

export const PARTNER_BRANDS_ROW_2: PartnerBrand[] = [
  { id: 'st-minimal', name: 'Minimal', subtitle: 'طراحی ساده و ماندگار' },
  { id: 'st-trend', name: 'Daily Trend', subtitle: 'مدل‌های به‌روز فصل' },
  { id: 'st-pastel', name: 'Soft Sage', subtitle: 'پالت رنگ آرام و گرم' },
  { id: 'st-basics', name: 'Basics', subtitle: 'آیتم‌های کاربردی کمد' },
  { id: 'st-comfort', name: 'Comfort Fit', subtitle: 'آزادی حرکت در طول روز' },
  { id: 'st-shipping', name: 'Nationwide', subtitle: 'ارسال به سراسر کشور' },
];

export const CATEGORY_SPOTLIGHT_BANNERS: {
  id: string;
  title: string;
  subtitle: string;
  categoryId: CategoryId;
  image: string;
}[] = [
  {
    id: 'spot-dors-sets',
    title: 'ست‌های اسپرت و دورس‌های راحت',
    subtitle: 'ترکیب آماده برای استایل روزمره و سفر',
    categoryId: 'sets',
    image: sportSetImg,
  },
  {
    id: 'spot-shomiz',
    title: 'شومیزهای لنین و پاپلین دخترانه',
    subtitle: 'ایستایی زیبا و رنگ‌های روشن بهاری',
    categoryId: 'shomiz',
    image: shomizLinenImg,
  },
];
