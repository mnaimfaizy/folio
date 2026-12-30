import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { BookDetailsComponent } from '../../../components/books/BookDetailsComponent';
import { UserCollectionPage } from '../../../components/collection/UserCollectionPage';
import { MyLoansPage } from '../../../components/loans/MyLoansPage';
import BookService from '../../../services/bookService';

vi.mock('../../../services/bookService', () => ({
  default: {
    getBookById: vi.fn(),
    getUserCollection: vi.fn(),
    getMyLoans: vi.fn(),
  },
}));

describe('links from the book pages', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(BookService.getUserCollection).mockResolvedValue([]);
    vi.mocked(BookService.getMyLoans).mockResolvedValue([]);
    vi.mocked(BookService.getBookById).mockRejectedValue(new Error('missing'));
  });

  it('sends an empty collection to the book catalog', async () => {
    render(
      <MemoryRouter>
        <UserCollectionPage />
      </MemoryRouter>,
    );

    expect(
      await screen.findByRole('link', { name: 'Browse Books' }),
    ).toHaveAttribute('href', '/books');
    expect(screen.getByRole('link', { name: 'Search Books' })).toHaveAttribute(
      'href',
      '/books',
    );
  });

  it('sends My Loans back to the collection', async () => {
    render(
      <MemoryRouter>
        <MyLoansPage />
      </MemoryRouter>,
    );

    expect(
      await screen.findByText('You have no loan records yet.'),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Back to My Collection' }),
    ).toHaveAttribute('href', '/my-collection');
  });

  it('sends a missing book back to the book catalog', async () => {
    render(
      <MemoryRouter initialEntries={['/books/999']}>
        <Routes>
          <Route path="/books/:bookId" element={<BookDetailsComponent />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(
      await screen.findByRole('link', { name: 'Return to Books Catalog' }),
    ).toHaveAttribute('href', '/books');
  });
});
