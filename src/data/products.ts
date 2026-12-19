import type { CategoryId } from './categories';

import tshirtOversizeImg from '../assets/images/product_tshirt_oversize_1797666177818.jpg';
import dorsSweatshirtImg from '../assets/images/product_dors_sweatshirt_1797666179102.jpg';
import shomizLinenImg from '../assets/images/product_shomiz_linen_1797666179202.jpg';
import hoodieCasualImg from '../assets/images/product_hoodie_casual_1797666179707.jpg';
import sportSetImg from '../assets/images/product_sport_set_1797666177173.jpg';
import tshirtStripedSvg from '../assets/images/product_tshirt_striped.svg';
import shomizPopelinSvg from '../assets/images/product_shomiz_popelin.svg';
import dorsCroppedSvg from '../assets/images/product_dors_cropped.svg';
import totebagCanvasSvg from '../assets/images/product_totebag_canvas.svg';
import pantsJoggerSvg from '../assets/images/product_pants_jogger.svg';

export interface ProductVariant {
  id: string;
  label: string;
  colorName: string;
  colorHex: string;
  optionGroupLabel: string;
  optionValue: string;
  price: number;
  originalPrice?: number;
  stock: number;
  image: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  title: string;
  englishModel: string;
  brandName: string;
  categoryId: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  image: string;
  gallery: string[];
  hasVariants: boolean;
  variants: ProductVariant[];
  shortDescription: string;
  fullDescription: string;
  specs: ProductSpec[];
  faqs: ProductFaq[];
  isSpecialOffer?: boolean;
  specialBadge?: string;
  bestSellerRank?: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 'mia-dors-sage',
    title: 'دورس یقه گرد پنبه‌ای میا مدل نچرال سبز سِیج',
    englishModel: 'Mia Natural Crewneck',
    brandName: 'Mia shop',
    categoryId: 'dors',
    categoryLabel: 'دورس و هودی',
    image: dorsSweatshirtImg,
    gallery: [dorsSweatshirtImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'پیشنهاد ویژه',
    bestSellerRank: 1,
    shortDescription:
      'دورس سه نخ نرم و سبک با یقه و سرآستین کشباف خوش‌فرم، مناسب استایل اسپرت و روزمره (اطلاعات و قیمت نمونه).',
    fullDescription:
      'این دورس یقه گرد برای نمایش تجربه انتخاب رنگ و سایز پوشاک در فروشگاه میا شاپ طراحی شده است. پارچه نخی لطیف با ایستایی آزاد، گزینه مناسبی برای ست‌کردن با شلوارهای جین، جاگر یا دامن‌های کژوال در روزهای خنک سال است.',
    variants: [
      {
        id: 'dors-sage-m',
        label: 'سبز سِیج · سایز M (۳۶ تا ۳۸)',
        colorName: 'سبز سِیج',
        colorHex: '#7e8c72',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'M (۳۶ تا ۳۸)',
        price: 785000,
        originalPrice: 890000,
        stock: 9,
        image: dorsSweatshirtImg,
      },
      {
        id: 'dors-sage-l',
        label: 'سبز سِیج · سایز L (۴۰ تا ۴۲)',
        colorName: 'سبز سِیج',
        colorHex: '#7e8c72',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'L (۴۰ تا ۴۲)',
        price: 785000,
        originalPrice: 890000,
        stock: 6,
        image: dorsSweatshirtImg,
      },
      {
        id: 'dors-sage-xl',
        label: 'سبز سِیج · سایز XL (۴۴ تا ۴۶)',
        colorName: 'سبز سِیج',
        colorHex: '#7e8c72',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'XL (۴۴ تا ۴۶)',
        price: 810000,
        stock: 0,
        image: dorsSweatshirtImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'دورس پنبه‌ای لطیف (نمونه)' },
      { label: 'قواره و تن‌خور', value: 'آزاد و ریلکس (Relaxed Fit)' },
      { label: 'یقه و آستین', value: 'یقه گرد کشباف با سرآستین دوخته‌شده' },
      { label: 'فصل مناسب', value: 'پاییز، زمستان و بهار خنک' },
      { label: 'نحوه شست‌وشو', value: 'شست‌وشو با آب سرد و بدون سفیدکننده' },
    ],
    faqs: [
      {
        question: 'آیا امکان خرید اقساطی این دورس وجود دارد؟',
        answer:
          'در اطلاعات معرفی فروشگاه میا شاپ، امکان پرداخت اقساطی از طریق اسنپ‌پی ذکر شده است؛ این نسخه پیش‌نمایش بدون اتصال به درگاه پرداخت واقعی است.',
      },
      {
        question: 'برای تن‌خور آزادتر چه سایزی را انتخاب کنم؟',
        answer:
          'قواره این مدل به‌صورت استاندارد آزاد است؛ اگر ظاهر کاملاً اورسایز را می‌پسندید، یک سایز بزرگ‌تر انتخاب کنید.',
      },
    ],
  },
  {
    id: 'mia-tshirt-ivory',
    title: 'تیشرت اورسایز نخی میا رنگ کرم شیری',
    englishModel: 'Mia Soft Cotton Tee',
    brandName: 'Mia shop',
    categoryId: 'tshirts',
    categoryLabel: 'تیشرت',
    image: tshirtOversizeImg,
    gallery: [tshirtOversizeImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'ترند روز',
    bestSellerRank: 2,
    shortDescription:
      'تیشرت بیسیک دخترانه با پارچه نخی خنک، سرشانه افتاده و دوخت تمیز پایین لباس (مشخصات نمونه).',
    fullDescription:
      'یک تیشرت کرم شیری خوش‌دوخت که به‌سادگی با انواع شلوار جین، مام‌استایل و کت‌های کژوال هماهنگ می‌شود. یقه گرد مقاوم و لطافت پارچه آن را به انتخابی کاربردی برای استفاده روزانه تبدیل می‌کند.',
    variants: [
      {
        id: 'tee-ivory-m',
        label: 'کرم شیری · سایز M',
        colorName: 'کرم شیری',
        colorHex: '#efe6d5',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'M (۳۶ تا ۳۸)',
        price: 465000,
        originalPrice: 540000,
        stock: 15,
        image: tshirtOversizeImg,
      },
      {
        id: 'tee-ivory-l',
        label: 'کرم شیری · سایز L',
        colorName: 'کرم شیری',
        colorHex: '#efe6d5',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'L (۴۰ تا ۴۲)',
        price: 465000,
        originalPrice: 540000,
        stock: 11,
        image: tshirtOversizeImg,
      },
      {
        id: 'tee-ivory-xl',
        label: 'کرم شیری · سایز XL',
        colorName: 'کرم شیری',
        colorHex: '#efe6d5',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'XL (۴۴ تا ۴۶)',
        price: 485000,
        stock: 4,
        image: tshirtOversizeImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'نخی سوپر پنبه خنک (نمونه)' },
      { label: 'قواره', value: 'اورسایز با سرشانه افتاده' },
      { label: 'قد لباس', value: 'حدود ۶۸ تا ۷۲ سانتی‌متر بسته به سایز' },
      { label: 'مناسب برای', value: 'استایل روزمره، دانشگاه و اسپرت' },
    ],
    faqs: [
      {
        question: 'آیا پارچه کرم شیری بدن‌نما است؟',
        answer:
          'مدل نمونه با گرماژ متوسط تا ضخیم طراحی شده تا در کنار خنکی، پوشش مناسبی داشته باشد.',
      },
    ],
  },
  {
    id: 'mia-shomiz-linen',
    title: 'شومیز لنین دکمه‌دار میا مدل پرل سفید مرواریدی',
    englishModel: 'Mia Pearl Linen Shirt',
    brandName: 'Mia shop',
    categoryId: 'shomiz',
    categoryLabel: 'شومیز و بلوز',
    image: shomizLinenImg,
    gallery: [shomizLinenImg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'محبوب',
    bestSellerRank: 3,
    shortDescription:
      'شومیز آزاد زنانه با بافت لنین سبک، دکمه‌های صدفی و سرآستین پیلی‌دار ظریف (داده‌های نمونه).',
    fullDescription:
      'شومیز پرل با طراحی مینیمال و رنگ سفید مرواریدی، گزینه‌ای شیک برای قرارهای روزانه، محل کار و استایل‌های لایه‌لایه بهاری و تابستانی است. برش هلالی پایین لباس امکان پوشیدن به‌صورت آزاد یا داخل شلوار را فراهم می‌کند.',
    variants: [
      {
        id: 'shomiz-pearl-38',
        label: 'سفید مرواریدی · سایز ۳۶-۳۸',
        colorName: 'سفید مرواریدی',
        colorHex: '#f4efe6',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: '۱ (۳۶ تا ۳۸)',
        price: 890000,
        originalPrice: 1050000,
        stock: 8,
        image: shomizLinenImg,
      },
      {
        id: 'shomiz-pearl-42',
        label: 'سفید مرواریدی · سایز ۴۰-۴۲',
        colorName: 'سفید مرواریدی',
        colorHex: '#f4efe6',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: '۲ (۴۰ تا ۴۲)',
        price: 890000,
        originalPrice: 1050000,
        stock: 5,
        image: shomizLinenImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'لنین بافت طبیعی و تنفس‌پذیر (نمونه)' },
      { label: 'جزئیات', value: 'جیب سینه، دکمه صدفی و سرآستین پیلی‌دار' },
      { label: 'قواره', value: 'آزاد و خوش‌فرم' },
      { label: 'نگهداری', value: 'اتوکشی با بخار ملایم از پشت کار' },
    ],
    faqs: [
      {
        question: 'این شومیز با چه رنگ شلواری زیباتر ست می‌شود؟',
        answer:
          'رنگ سفید مرواریدی با شلوارهای سبز سِیج، کرم شنی، جین روشن و ذغالی ترکیبی بسیار شیک و مدرن می‌سازد.',
      },
    ],
  },
  {
    id: 'mia-hoodie-oatmeal',
    title: 'هودی کلاه‌دار کژوال میا رنگ اوت‌میل کرم شنی',
    englishModel: 'Mia Cozy Hoodie',
    brandName: 'Mia shop',
    categoryId: 'dors',
    categoryLabel: 'دورس و هودی',
    image: hoodieCasualImg,
    gallery: [hoodieCasualImg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 4,
    shortDescription:
      'هودی اورسایز دخترانه با جیب کانگورویی، بندهای ضخیم هم‌رنگ و پارچه دورس گرم و لطیف (نمونه).',
    fullDescription:
      'هودی اوت‌میل با رنگ خنثی و گرم، یکی از پرکاربردترین آیتم‌های کمد پاییزی و زمستانی است. طراحی جیب جلو و کلاه دولایه، حس صمیمی و استایل جوان‌پسندی به تیپ روزمره می‌بخشد.',
    variants: [
      {
        id: 'hoodie-oat-free',
        label: 'کرم شنی · فری‌سایز (۳۶ تا ۴۴)',
        colorName: 'کرم شنی',
        colorHex: '#ded0bc',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'فری‌سایز (۳۶ تا ۴۴)',
        price: 960000,
        originalPrice: 1120000,
        stock: 10,
        image: hoodieCasualImg,
      },
      {
        id: 'hoodie-oat-xl',
        label: 'کرم شنی · سایز بزرگ (۴۴ تا ۴۸)',
        colorName: 'کرم شنی',
        colorHex: '#ded0bc',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'XL+ (۴۴ تا ۴۸)',
        price: 995000,
        stock: 3,
        image: hoodieCasualImg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'پنبه ضخیم توکرکی لطیف (نمونه)' },
      { label: 'مدل کلاه', value: 'دولایه با بند پنبه‌ای هم‌رنگ' },
      { label: 'قواره', value: 'اورسایز اسپرت' },
      { label: 'جیب', value: 'جیب کانگورویی کاربردی در جلو' },
    ],
    faqs: [
      {
        question: 'آیا داخل کلاه هودی آستر دارد؟',
        answer: 'در طراحی نمونه این مدل، کلاه به‌صورت دولایه هم‌جنس دوخته شده تا فرم خود را به‌خوبی حفظ کند.',
      },
    ],
  },
  {
    id: 'mia-sport-set',
    title: 'ست دو تکه اسپرت و راحتی میا رنگ سبز اکالیپتوسی',
    englishModel: 'Mia Eucalyptus Lounge Set',
    brandName: 'Mia shop',
    categoryId: 'sets',
    categoryLabel: 'ست اسپرت و شلوار',
    image: sportSetImg,
    gallery: [sportSetImg, pantsJoggerSvg],
    hasVariants: true,
    isSpecialOffer: true,
    specialBadge: 'ست کامل',
    bestSellerRank: 5,
    shortDescription:
      'ست هماهنگ دورس آزاد و شلوار واید کمرکش با بند تنظیمی و جیب‌های جانبی (مشخصات نمونه).',
    fullDescription:
      'ست اکالیپتوسی میا شاپ یک انتخاب آماده و بی‌دردسر برای سفر، پیاده‌روی، باشگاه یا دورهمی‌های دوستانه است. هر دو تکه از پارچه نخی راحت با تن‌خور ریلکس تهیه شده‌اند.',
    variants: [
      {
        id: 'set-euc-1',
        label: 'سبز اکالیپتوسی · سایز ۱ (۳۶-۳۸)',
        colorName: 'سبز اکالیپتوسی',
        colorHex: '#8ba395',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: '۱ (۳۶ تا ۳۸)',
        price: 1480000,
        originalPrice: 1720000,
        stock: 7,
        image: sportSetImg,
      },
      {
        id: 'set-euc-2',
        label: 'سبز اکالیپتوسی · سایز ۲ (۴۰-۴۲)',
        colorName: 'سبز اکالیپتوسی',
        colorHex: '#8ba395',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: '۲ (۴۰ تا ۴۲)',
        price: 1480000,
        originalPrice: 1720000,
        stock: 5,
        image: sportSetImg,
      },
    ],
    specs: [
      { label: 'اجزای ست', value: 'دورس آستین بلند + شلوار راسته کمرکش' },
      { label: 'جنس پارچه', value: 'پنبه دورس سبک چهارفصل (نمونه)' },
      { label: 'نوع شلوار', value: 'دمپا آزاد (Wide Leg) همراه دو جیب' },
      { label: 'کاربرد', value: 'اسپرت، روزمره، سفر و استایل راحتی' },
    ],
    faqs: [
      {
        question: 'آیا دورس و شلوار این ست با هم ارسال می‌شوند؟',
        answer: 'بله، این محصول به‌صورت ست کامل دو تکه شامل بالاتنه و شلوار در نظر گرفته شده است.',
      },
    ],
  },
  {
    id: 'mia-tshirt-striped',
    title: 'تیشرت راه‌راه کژوال میا طرح برتون سبز و عاجی',
    englishModel: 'Mia Breton Stripe Tee',
    brandName: 'Mia shop',
    categoryId: 'tshirts',
    categoryLabel: 'تیشرت',
    image: tshirtStripedSvg,
    gallery: [tshirtStripedSvg],
    hasVariants: true,
    bestSellerRank: 6,
    shortDescription:
      'تیشرت کلاسیک راه‌راه با نوارهای سبز ملایم روی زمینه عاجی برای استایل‌های دخترانه و تازه (نمونه).',
    fullDescription:
      'طرح راه‌راه همیشه در مد روز می‌ماند. این تیشرت با ترکیب رنگ هماهنگ با هویت میا شاپ، انرژی شاد و مدرنی به استایل‌های روزمره و کافه‌گردی می‌دهد.',
    variants: [
      {
        id: 'stripe-m',
        label: 'عاجی / سبز · سایز M',
        colorName: 'عاجی و سبز',
        colorHex: '#5f715b',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'M (۳۶ تا ۳۸)',
        price: 510000,
        originalPrice: 580000,
        stock: 12,
        image: tshirtStripedSvg,
      },
      {
        id: 'stripe-l',
        label: 'عاجی / سبز · سایز L',
        colorName: 'عاجی و سبز',
        colorHex: '#5f715b',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'L (۴۰ تا ۴۲)',
        price: 510000,
        stock: 8,
        image: tshirtStripedSvg,
      },
    ],
    specs: [
      { label: 'طرح پارچه', value: 'راه‌راه بافته شده (نه چاپی)' },
      { label: 'جنس', value: 'نخی تنفس‌پذیر مناسب روزهای گرم و معتدل (نمونه)' },
      { label: 'قواره', value: 'آزاد و راحت' },
    ],
    faqs: [],
  },
  {
    id: 'mia-shomiz-rose',
    title: 'شومیز پاپلین دخترانه میا رنگ رز کالباسی ملایم',
    englishModel: 'Mia Dusty Rose Blouse',
    brandName: 'Mia shop',
    categoryId: 'shomiz',
    categoryLabel: 'شومیز و بلوز',
    image: shomizPopelinSvg,
    gallery: [shomizPopelinSvg],
    hasVariants: true,
    isSpecialOffer: true,
    bestSellerRank: 7,
    shortDescription:
      'شومیز لطیف با رنگ صورتی کالباسی ملایم، یقه کلاسیک و دکمه‌های مرواریدی ظریف (نمونه).',
    fullDescription:
      'اگر به دنبال یک رنگ دخترانه، آرام و شیک در کمد لباس خود هستید، شومیز پاپلین رز کالباسی گزینه‌ای دلنشین برای ست‌های روزانه و مهمانی‌های ساده است.',
    variants: [
      {
        id: 'rose-blouse-s',
        label: 'رز کالباسی · سایز ۱ (۳۶-۳۸)',
        colorName: 'رز کالباسی',
        colorHex: '#d4b3b1',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: '۱ (۳۶ تا ۳۸)',
        price: 760000,
        originalPrice: 860000,
        stock: 9,
        image: shomizPopelinSvg,
      },
      {
        id: 'rose-blouse-m',
        label: 'رز کالباسی · سایز ۲ (۴۰-۴۲)',
        colorName: 'رز کالباسی',
        colorHex: '#d4b3b1',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: '۲ (۴۰ تا ۴۲)',
        price: 760000,
        stock: 6,
        image: shomizPopelinSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'پاپلین نخی سبک و خوش‌ایست (نمونه)' },
      { label: 'مدل دکمه', value: 'صدفی هم‌راستای نوار وسط' },
      { label: 'جیب', value: 'تک جیب ظریف روی سینه' },
    ],
    faqs: [],
  },
  {
    id: 'mia-dors-cropped',
    title: 'دورس کراپ اسپرت میا رنگ ذغالی زیتونی',
    englishModel: 'Mia Cropped Sweatshirt',
    brandName: 'Mia shop',
    categoryId: 'dors',
    categoryLabel: 'دورس و هودی',
    image: dorsCroppedSvg,
    gallery: [dorsCroppedSvg],
    hasVariants: false,
    bestSellerRank: 8,
    shortDescription:
      'دورس کوتاه با کشباف پهن پایین لباس و سرشانه آزاد، مناسب ست با شلوارهای فاق بلند (نمونه).',
    fullDescription:
      'طراحی کراپ مدرن این دورس ذغالی زیتونی، استایلی چابک و جوان‌پسند برای استفاده با شلوارهای واید و جین‌های فاق بلند ایجاد می‌کند.',
    variants: [
      {
        id: 'crop-charcoal-free',
        label: 'ذغالی زیتونی · فری‌سایز',
        colorName: 'ذغالی زیتونی',
        colorHex: '#4b514a',
        optionGroupLabel: 'سایز',
        optionValue: 'فری‌سایز (۳۶ تا ۴۲)',
        price: 695000,
        originalPrice: 790000,
        stock: 14,
        image: dorsCroppedSvg,
      },
    ],
    specs: [
      { label: 'قد لباس', value: 'کراپ (حدود ۵۳ سانتی‌متر - نمونه)' },
      { label: 'جنس پارچه', value: 'دورس دو نخ نرم' },
      { label: 'رنگ', value: 'ذغالی با ته‌مایه زیتونی' },
    ],
    faqs: [],
  },
  {
    id: 'mia-pants-jogger',
    title: 'شلوار جاگر اسپرت کمرکش میا رنگ کرم ماسه‌ای',
    englishModel: 'Mia Sand Jogger Pants',
    brandName: 'Mia shop',
    categoryId: 'sets',
    categoryLabel: 'ست اسپرت و شلوار',
    image: pantsJoggerSvg,
    gallery: [pantsJoggerSvg],
    hasVariants: true,
    bestSellerRank: 9,
    shortDescription:
      'شلوار راحتی کمرکش با دمپای کشی، جیب‌های کناری و رنگ خنثی قابل ست با انواع تیشرت و دورس (نمونه).',
    fullDescription:
      'شلوار جاگر کرم ماسه‌ای یکی از منعطف‌ترین آیتم‌های استایل کژوال است و در کنار هودی، دورس و تیشرت‌های نخی ظاهری شیک و راحت می‌سازد.',
    variants: [
      {
        id: 'jogger-m',
        label: 'کرم ماسه‌ای · سایز M',
        colorName: 'کرم ماسه‌ای',
        colorHex: '#c9beb0',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'M (۳۶ تا ۳۸)',
        price: 720000,
        stock: 10,
        image: pantsJoggerSvg,
      },
      {
        id: 'jogger-l',
        label: 'کرم ماسه‌ای · سایز L',
        colorName: 'کرم ماسه‌ای',
        colorHex: '#c9beb0',
        optionGroupLabel: 'انتخاب سایز',
        optionValue: 'L (۴۰ تا ۴۲)',
        price: 720000,
        stock: 7,
        image: pantsJoggerSvg,
      },
    ],
    specs: [
      { label: 'مدل فاق', value: 'فاق بلند با کمر کشی و بند تنظیم' },
      { label: 'جنس', value: 'پنبه دورس سبک (نمونه)' },
      { label: 'جزئیات', value: 'دو جیب جانبی و مچ کشباف' },
    ],
    faqs: [],
  },
  {
    id: 'mia-totebag-canvas',
    title: 'توت‌بگ کتان مینیمال میا شاپ با دسته سبز سِیج',
    englishModel: 'Mia Canvas Tote',
    brandName: 'Mia shop',
    categoryId: 'accessories',
    categoryLabel: 'اکسسوری استایل',
    image: totebagCanvasSvg,
    gallery: [totebagCanvasSvg],
    hasVariants: false,
    shortDescription:
      'کیف دوشی پارچه‌ای از کتان ضخیم طبیعی با دسته بلند سبز سِیج برای تکمیل استایل روزمره و دانشگاه (نمونه).',
    fullDescription:
      'توت‌بگ کتان میا شاپ همراهی سبک و دوست‌داشتنی برای خریدهای روزانه، کتاب و وسایل شخصی است و با رنگ‌های خنثی و پاستلی کاملاً هماهنگ می‌شود.',
    variants: [
      {
        id: 'tote-natural-std',
        label: 'کتان طبیعی / دسته سبز سِیج',
        colorName: 'کتان طبیعی',
        colorHex: '#e9e2d2',
        optionGroupLabel: 'ابعاد',
        optionValue: '۳۸ × ۴۲ سانتی‌متر',
        price: 345000,
        originalPrice: 395000,
        stock: 20,
        image: totebagCanvasSvg,
      },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'کتان ضخیم طبیعی (نمونه)' },
      { label: 'ابعاد حدودی', value: '۳۸ × ۴۲ سانتی‌متر' },
      { label: 'بند', value: 'دسته دوشی مقاوم به رنگ سبز برند' },
    ],
    faqs: [],
  },
];

export function getProductById(id: string | undefined): Product | undefined {
  if (!id) return undefined;
  return PRODUCTS.find((item) => item.id === id);
}
