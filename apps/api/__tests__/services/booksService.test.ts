import { findBooks } from '../../repositories/booksRepository';
import { getAllBooksService } from '../../services/booksService';

jest.mock('../../repositories/booksRepository');

const mockFindBooks = findBooks as jest.MockedFunction<typeof findBooks>;

describe('getAllBooksService sorting', () => {
  beforeEach(() => {
    mockFindBooks.mockReset().mockResolvedValue([]);
  });

  it.each([
    ['publishYear', 'desc', 'ORDER BY publishYear DESC NULLS LAST'],
    ['publishYear', 'asc', 'ORDER BY publishYear ASC NULLS LAST'],
    ['publishyear', 'desc', 'ORDER BY publishYear DESC NULLS LAST'],
    ['title', 'desc', 'ORDER BY title DESC'],
    ['author', 'asc', 'ORDER BY author ASC'],
  ])('sorts by %s %s', async (sortBy, sortOrder, expected) => {
    await getAllBooksService({ sortBy, sortOrder });

    expect(mockFindBooks.mock.calls[0][0].trim().endsWith(expected)).toBe(true);
  });

  it('falls back to title for a sort key it does not know', async () => {
    await getAllBooksService({ sortBy: 'id; DROP TABLE books' });

    expect(mockFindBooks.mock.calls[0][0]).toContain('ORDER BY title ASC');
    expect(mockFindBooks.mock.calls[0][0]).not.toContain('DROP');
  });
});
