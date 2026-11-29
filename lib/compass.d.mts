import type { Book } from "./books";
export const questions: {
  key: string;
  title: string;
  hint: string;
  options: { value: string; label: string; description: string }[];
}[];
export function recommendBooks(
  books: Book[],
  answers: Record<string, string>,
): Book[];
