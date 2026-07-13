import { useMemo, useState } from 'react';
import { deleteBook } from '../api/books';
import Modal from './Modal';
import { RoughBox, RoughButton, RoughUnderline, RoughBullet } from './Sketchy';

function BookList({ books, loading, error, onBookDeleted, onEditBook }) {
  const [query, setQuery] = useState('');
  const [confirming, setConfirming] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return books;
    return books.filter((book) =>
      [book.title, book.author, book.rating, book.publishedYear].some(
        (value) => value != null && String(value).toLowerCase().includes(q)
      )
    );
  }, [books, query]);

  if (loading) return <p className="state-msg">Loading…</p>;
  if (error) return <p className="state-msg error">Error: {error}</p>;

  const confirmDelete = async () => {
    await deleteBook(confirming);
    onBookDeleted(confirming);
    setConfirming(null);
  };

  return (
    <section>
      <div className="heading-wrap">
        <h1 className="app-title">Library</h1>
        <RoughUnderline width={220} stroke="#e8590c" seed={9} />
      </div>

      <RoughBox className="sketch-field search-field" seed={71} stroke="#52606d">
        <input
          className="sketch-input"
          placeholder="Search to find the book you want!"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </RoughBox>

      {filtered.length === 0 ? (
        <p className="state-msg">
          {books.length === 0 ? 'No books yet.' : `No books match “${query}”.`}
        </p>
      ) : (
        <ul className="book-list">
          {filtered.map((book) => (
            <RoughBox as="li" className="book-item" key={book.id} seed={book.id * 7 + 3}>
              <RoughBullet seed={book.id + 2} />
              <span className="book-meta">
                <span className="book-line">
                  <span className="book-title">{book.title}</span>{' '}
                  <span className="book-author">— {book.author}</span>
                </span>
                <span className="book-actions">
                  <RoughButton
                    className="tiny"
                    onClick={() => setConfirming(book)}
                    stroke="#e8590c"
                    fill="#e8590c"
                    fillStyle="cross-hatch"
                    seed={book.id * 3 + 1}
                  >
                    Delete
                  </RoughButton>
                  <RoughButton
                    className="tiny"
                    onClick={() => onEditBook(book)}
                    stroke="#1c7ed6"
                    seed={book.id * 3 + 2}
                  >
                    Edit
                  </RoughButton>
                </span>
              </span>
              <span className="book-stats">
                <span className="book-tag">
                  {book.rating != null ? `★ ${book.rating}/5` : 'unrated'}
                </span>
                {book.publishedYear != null && (
                  <span className="book-tag">{book.publishedYear}</span>
                )}
              </span>
            </RoughBox>
          ))}
        </ul>
      )}

      {confirming && (
        <Modal onClose={() => setConfirming(null)}>
          <div className="heading-wrap">
            <h2 className="section-title">Delete book?</h2>
            <RoughUnderline width={160} stroke="#e8590c" seed={6} />
          </div>
          <p className="confirm-text">
            Are you sure you want to delete {confirming.title}?
          </p>
          <div className="modal-actions">
            <RoughButton
              onClick={confirmDelete}
              fill="#e8590c"
              fillStyle="cross-hatch"
              stroke="#e8590c"
              seed={53}
            >
              Delete
            </RoughButton>
            <RoughButton onClick={() => setConfirming(null)} stroke="#52606d" seed={54}>
              Cancel
            </RoughButton>
          </div>
        </Modal>
      )}
    </section>
  );
}

export default BookList;
