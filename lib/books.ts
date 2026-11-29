import data from "@/data/books.json";
import placesData from "@/data/places.json";
export type Book = {
  slug: string;
  title: string;
  genre: string;
  series: string | null;
  order: number | null;
  tone: string;
  hook: string;
  description: string[];
  themes: string[];
  place: string;
  compass: { scope: string; tone: string; pull: string };
  excerpt: string[];
};
export type Place = {
  id: string;
  name: string;
  type: string;
  x: number;
  y: number;
  book: string;
  description: string;
  detail: string;
};
export const books: Book[] = data;
export const places: Place[] = placesData;
export const bookBySlug = (slug: string) =>
  books.find((book) => book.slug === slug);
export const cover = (book: Book) => `/images/${book.slug}.webp`;
export const readingOrder = books
  .filter((book) => book.series)
  .sort((a, b) => (a.order || 0) - (b.order || 0));
