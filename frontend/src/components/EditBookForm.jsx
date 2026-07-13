import { useState } from 'react';
import { updateBook } from '../api/books';
import { RoughBox, RoughButton, RoughUnderline } from './Sketchy';

function EditBookForm({ book, onBookEdited, onCancel }) {
  const [title, setTitle] = useState(book.title);
  const [author, setAuthor] = useState(book.author);
  const [rating, setRating] = useState(book.rating ?? '');
  const [publishedYear, setPublishedYear] = useState(book.publishedYear ?? '');

  const handleSubmit = async (e) => {
    e.preventDefault();

    const updatedBook = await updateBook({
      id: book.id,
      title,
      author,
      rating: rating ? Number(rating) : null,
      publishedYear: publishedYear ? Number(publishedYear) : null,
    });

    onBookEdited(updatedBook);
    onCancel();
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="heading-wrap">
        <h2 className="section-title">Edit book</h2>
        <RoughUnderline width={150} stroke="#e8590c" seed={5} />
      </div>
      <RoughBox className="sketch-field wide" seed={41}>
        <input className="sketch-input" value={title} onChange={(e) => setTitle(e.target.value)} required />
      </RoughBox>
      <RoughBox className="sketch-field wide" seed={42}>
        <input className="sketch-input" value={author} onChange={(e) => setAuthor(e.target.value)} required />
      </RoughBox>
      <RoughBox className="sketch-field wide" seed={43}>
        <input
          className="sketch-input"
          type="number"
          min="1"
          max="5"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          placeholder="Rating (1–5)"
        />
      </RoughBox>
      <RoughBox className="sketch-field wide" seed={44}>
        <input
          className="sketch-input"
          type="number"
          value={publishedYear}
          onChange={(e) => setPublishedYear(e.target.value)}
          placeholder="Year"
        />
      </RoughBox>
      <div className="modal-actions">
        <RoughButton type="submit" fill="#1c7ed6" fillStyle="hachure" stroke="#1c7ed6" seed={51}>
          Save
        </RoughButton>
        <RoughButton type="button" onClick={onCancel} stroke="#52606d" seed={52}>
          Cancel
        </RoughButton>
      </div>
    </form>
  );
}

export default EditBookForm;
