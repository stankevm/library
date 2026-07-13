import { useState } from 'react';
import { createBook } from '../api/books';
import { RoughBox, RoughButton, RoughUnderline } from './Sketchy';

function BookForm({ onBookCreated }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [rating, setRating] = useState('');
  const [publishedYear, setPublishedYear] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newBook = await createBook({
      title,
      author,
      rating: rating ? Number(rating) : null,
      publishedYear: publishedYear ? Number(publishedYear) : null,
    });

    setTitle('');
    setAuthor('');
    setRating('');
    setPublishedYear('');

    onBookCreated(newBook);
  };

  return (
    <RoughBox as="section" className="card" seed={11} stroke="#1c7ed6">
      <div className="heading-wrap">
        <h2 className="section-title">Add a book</h2>
        <RoughUnderline width={140} stroke="#1c7ed6" seed={4} />
      </div>
      <form className="book-form" onSubmit={handleSubmit}>
        <RoughBox className="sketch-field" seed={21}>
          <input
            className="sketch-input"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </RoughBox>
        <RoughBox className="sketch-field" seed={22}>
          <input
            className="sketch-input"
            placeholder="Author"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            required
          />
        </RoughBox>
        <RoughBox className="sketch-field" seed={23}>
          <input
            className="sketch-input"
            placeholder="Rating (1–5)"
            type="number"
            min="1"
            max="5"
            value={rating}
            onChange={(e) => setRating(e.target.value)}
          />
        </RoughBox>
        <RoughBox className="sketch-field" seed={24}>
          <input
            className="sketch-input"
            placeholder="Year"
            type="number"
            value={publishedYear}
            onChange={(e) => setPublishedYear(e.target.value)}
          />
        </RoughBox>
        <RoughButton type="submit" fill="#1c7ed6" fillStyle="hachure" stroke="#1c7ed6" seed={31}>
          Add
        </RoughButton>
      </form>
    </RoughBox>
  );
}

export default BookForm;
