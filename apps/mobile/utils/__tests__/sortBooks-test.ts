import { Book } from '../../types/Book';
import { sortBooks } from '../sortBooks';

const books: Book[] = [
  { id: 1, title: '1984', author: 'George Orwell', publishYear: 1949 },
  { id: 2, title: 'Beowulf', author: 'Unknown' },
  {
    id: 3,
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    publishYear: 1925,
  },
  {
    id: 4,
    title: 'To Kill a Mockingbird',
    authors: [{ id: 1, name: 'Harper Lee' }],
    publishYear: 1960,
  },
];

const ids = (sorted: Book[]) => sorted.map((book) => book.id);

describe('sortBooks', () => {
  it('sorts by year, newest first, with undated books last', () => {
    expect(ids(sortBooks(books, 'publishYear', 'desc'))).toEqual([4, 1, 3, 2]);
  });

  it('sorts by year, oldest first, with undated books last', () => {
    expect(ids(sortBooks(books, 'publishYear', 'asc'))).toEqual([3, 1, 4, 2]);
  });

  it('sorts by title in both directions', () => {
    expect(ids(sortBooks(books, 'title', 'asc'))).toEqual([1, 2, 3, 4]);
    expect(ids(sortBooks(books, 'title', 'desc'))).toEqual([4, 3, 2, 1]);
  });

  it('sorts by the first listed author, or the legacy author field', () => {
    expect(ids(sortBooks(books, 'author', 'asc'))).toEqual([3, 1, 4, 2]);
  });

  it('sorts by title when no sort is chosen, and leaves the input alone', () => {
    const input = [books[3], books[0]];
    expect(ids(sortBooks(input))).toEqual([1, 4]);
    expect(ids(input)).toEqual([4, 1]);
  });
});
