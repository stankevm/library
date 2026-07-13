package com.nkvchm.library.service;

import com.nkvchm.library.exception.BookNotFoundException;
import com.nkvchm.library.model.Book;
import com.nkvchm.library.repository.BookRepository;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class BookService {

	private final BookRepository bookRepository;

	public BookService(BookRepository bookRepository) {
		this.bookRepository = bookRepository;
	}

	public List<Book> findAll() {
		return bookRepository.findAll();
	}

	public Book findById(Long id) {
		return bookRepository.findById(id)
				.orElseThrow(() -> new BookNotFoundException(id));
	}

	public Book create(Book book) {
		book.setId(null);
		return bookRepository.save(book);
	}

	public Book update(Long id, Book updatedBook) {
		Book existingBook = findById(id);
		existingBook.setTitle(updatedBook.getTitle());
		existingBook.setAuthor(updatedBook.getAuthor());
		existingBook.setRating(updatedBook.getRating());
		existingBook.setPublishedYear(updatedBook.getPublishedYear());
		return bookRepository.save(existingBook);
	}

	public void delete(Long id) {
		if (!bookRepository.existsById(id)) {
			throw new BookNotFoundException(id);
		}
		bookRepository.deleteById(id);
	}
}
