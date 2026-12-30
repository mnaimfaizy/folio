import { Book } from '../types/Book';

export type BookSortBy = 'title' | 'author' | 'publishYear' | 'popularity';
export type BookSortOrder = 'asc' | 'desc';

const primaryAuthor = (book: Book): string =>
  book.authors?.[0]?.name ?? book.author ?? '';

/**
 * Sort books on the device, for results the API returns unsorted (search).
 * Books without a publication year come last in both directions, as in the API.
 */
export const sortBooks = (
  books: Book[],
  sortBy?: BookSortBy,
  sortOrder?: BookSortOrder,
): Book[] => {
  const direction = sortOrder === 'asc' ? 1 : -1;

  return [...books].sort((a, b) => {
    switch (sortBy) {
      case 'title':
        return direction * a.title.localeCompare(b.title);
      case 'author':
        return direction * primaryAuthor(a).localeCompare(primaryAuthor(b));
      case 'publishYear':
        if (!a.publishYear || !b.publishYear) {
          return Number(!a.publishYear) - Number(!b.publishYear);
        }
        return direction * (a.publishYear - b.publishYear);
      default:
        return a.title.localeCompare(b.title);
    }
  });
};
