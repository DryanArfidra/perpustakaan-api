import { BookModel } from '../models/book.model';
import { BookFilter, BookCreateInput, BookUpdateInput } from '../types/book';

export class BookService {
  private bookModel: BookModel;

  constructor() {
    this.bookModel = BookModel.getInstance();
  }

  async getAllBooks(filters: BookFilter) {
    const result = this.bookModel.findAll(filters);
    
    const meta = {
      total: result.total,
      page: filters.page || 1,
      limit: filters.limit || 10,
      sort_by: filters.sort_by,
      sort_order: filters.sort_order,
      search_result: {
        query: filters.search,
        count: result.books.length
      }
    };

    return {
      books: result.books,
      meta
    };
  }

  async getBookById(id: string) {
    const book = this.bookModel.findById(id);
    
    if (!book) {
      throw new Error('Book not found');
    }

    return book;
  }

  async createBook(data: BookCreateInput) {
    // Cek ISBN duplikat
    const allBooks = this.bookModel.findAll({});
    const isbnExists = allBooks.books.some(book => book.isbn === data.isbn);
    
    if (isbnExists) {
      throw new Error('ISBN already exists');
    }

    return this.bookModel.create(data);
  }

  async updateBook(id: string, data: BookUpdateInput) {
    // Cek buku ada
    const existingBook = this.bookModel.findById(id);
    if (!existingBook) {
      throw new Error('Book not found');
    }

    // Jika update ISBN, cek duplikat
    if (data.isbn && data.isbn !== existingBook.isbn) {
      const allBooks = this.bookModel.findAll({});
      const isbnExists = allBooks.books.some(book => 
        book.isbn === data.isbn && book.id !== id
      );
      
      if (isbnExists) {
        throw new Error('ISBN already exists');
      }
    }

    const updatedBook = this.bookModel.update(id, data);
    if (!updatedBook) {
      throw new Error('Failed to update book');
    }

    return updatedBook;
  }

  async deleteBook(id: string) {
    const bookExists = this.bookModel.findById(id);
    if (!bookExists) {
      throw new Error('Book not found');
    }

    const success = this.bookModel.delete(id);
    if (!success) {
      throw new Error('Failed to delete book');
    }

    return { message: 'Book deleted successfully' };
  }
}