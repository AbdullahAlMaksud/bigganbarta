export const categories = {
  technology: 'প্রযুক্তি',
  world: 'আন্তর্জাতিক',
  business: 'অর্থনীতি',
  science: 'বিজ্ঞান',
  sports: 'খেলাধুলা',
} as const;

export const categoryKeys = ['technology', 'world', 'business', 'science', 'sports'] as const;
export type Category = (typeof categoryKeys)[number];
