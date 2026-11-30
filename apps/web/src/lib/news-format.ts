import type { Category } from '@ai-news/shared';

const dateFormatter = new Intl.DateTimeFormat('bn-BD', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  timeZone: 'Asia/Dhaka',
});
export const banglaNumber = new Intl.NumberFormat('bn-BD');

export function formatNewsDate(value: string) {
  return dateFormatter.format(new Date(value));
}

export function newsHref(category?: Category, page = 1) {
  const params = new URLSearchParams();
  if (category) params.set('category', category);
  if (page > 1) params.set('page', String(page));
  const query = params.toString();
  return query ? '/?' + query : '/';
}
