import { useEffect, useState } from 'react';
import BookList from './components/BookList';
import BookForm from './components/BookForm';
import EditBookForm from './components/EditBookForm';
import Modal from './components/Modal';
import { getBooks } from './api/books';
import './App.css';

function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingBook, setEditingBook] = useState(null);

  useEffect(() => {
    getBooks()
      .then(setBooks)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const handleBookDeleted = (deletedBook) => {
    setBooks(books.filter((book) => book.id !== deletedBook.id));
  };

  const handleBookCreated = (newBook) => {
    setBooks([...books, newBook]);
  };

  const handleBookEdited = (editedBook) => {
    setBooks(books.map((book) => book.id === editedBook.id ? editedBook : book));
    setEditingBook(null);
  };

  const handleEditBook = (book) => {
    setEditingBook(book);
  };

  return (
    <div className="app">
      <BookForm onBookCreated={handleBookCreated} />
      {editingBook && (
        <Modal onClose={() => setEditingBook(null)}>
          <EditBookForm
            book={editingBook}
            onBookEdited={handleBookEdited}
            onCancel={() => setEditingBook(null)}
          />
        </Modal>
      )}
      <BookList books={books} loading={loading} error={error} onBookDeleted={handleBookDeleted} onEditBook={handleEditBook} />
    </div>
  );
}

export default App;
