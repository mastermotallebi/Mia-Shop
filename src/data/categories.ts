export type CategoryId =
  | 'all'
  | 'tshirts'
  | 'dors'
  | 'shomiz'
  | 'sets'
  | 'accessories';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  shortTitle: string;
  description: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'all',
    title: 'همه محصولات',
    shortTitle: 'همه',
    description: 'نمایش تمام پوشاک و اکسسوری‌های منتخب زنانه و دخترانه در میا شاپ',
  },
  {
    id: 'tshirts',
    title: 'تیشرت',
    shortTitle: 'تیشرت',
    description: 'تیشرت‌های نخی، اورسایز و راه‌راه مناسب استایل روزمره و کژوال',
  },
  {
    id: 'dors',
    title: 'دورس و هودی',
    shortTitle: 'دورس',
    description: 'دورس‌های یقه گرد، کراپ و هودی‌های لطیف اسپرت و جوان‌پسند',
  },
  {
    id: 'shomiz',
    title: 'شومیز و بلوز',
    shortTitle: 'شومیز',
    description: 'شومیزهای لنین و پاپلین دکمه‌دار برای استایل‌های شیک و سبک',
  },
  {
    id: 'sets',
    title: 'ست اسپرت و شلوار',
    shortTitle: 'ست و شلوار',
    description: 'ست‌های راحتی دو تکه و شلوارهای جاگر کمرکش برای روزهای پرانرژی',
  },
  {
    id: 'accessories',
    title: 'اکسسوری استایل',
    shortTitle: 'اکسسوری',
    description: 'توت‌بگ کتان و آیتم‌های تکمیلی هماهنگ با استایل کژوال',
  },
];
