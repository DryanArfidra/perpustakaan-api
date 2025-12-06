import { v4 as uuidv4 } from 'uuid';
import { Book, BookCreateInput, BookUpdateInput, BookFilter } from '../types/book';

export class BookModel {
  private books: Book[] = [];
  private static instance: BookModel;

  private constructor() {
    // Data dummy untuk development
    this.seedData();
  }

  static getInstance(): BookModel {
    if (!BookModel.instance) {
      BookModel.instance = new BookModel();
    }
    return BookModel.instance;
  }

  private seedData(): void {
    this.books = [
      {
        id: uuidv4(),
        judul: 'Bumi Manusia',
        penulis: 'Pramoedya Ananta Toer',
        tahun_terbit: 1980,
        genre: 'Fiksi Sejarah',
        isbn: '9789794331234',
        stok: 10,
        harga: 85000,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        judul: 'Laskar Pelangi',
        penulis: 'Andrea Hirata',
        tahun_terbit: 2005,
        genre: 'Fiksi',
        isbn: '9789793062792',
        stok: 15,
        harga: 75000,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        judul: 'Negeri 5 Menara',
        penulis: 'Ahmad Fuadi',
        tahun_terbit: 2009,
        genre: 'Fiksi',
        isbn: '9789792242334',
        stok: 8,
        harga: 65000,
        created_at: new Date(),
        updated_at: new Date()
      }
    ];
  }

  findAll(filters: BookFilter): { books: Book[]; total: number } {
    let filteredBooks = [...this.books];

    // Search
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filteredBooks = filteredBooks.filter(book =>
        book.judul.toLowerCase().includes(searchLower) ||
        book.penulis.toLowerCase().includes(searchLower) ||
        book.genre.toLowerCase().includes(searchLower)
      );
    }

    // Filter tahun terbit
    if (filters.min_tahun) {
      filteredBooks = filteredBooks.filter(book => book.tahun_terbit >= filters.min_tahun!);
    }
    if (filters.max_tahun) {
      filteredBooks = filteredBooks.filter(book => book.tahun_terbit <= filters.max_tahun!);
    }

    // Filter genre
    if (filters.genre) {
      filteredBooks = filteredBooks.filter(book => 
        book.genre.toLowerCase() === filters.genre!.toLowerCase()
      );
    }

    // Filter harga
    if (filters.min_harga) {
      filteredBooks = filteredBooks.filter(book => book.harga >= filters.min_harga!);
    }
    if (filters.max_harga) {
      filteredBooks = filteredBooks.filter(book => book.harga <= filters.max_harga!);
    }

    // Filter stok
    if (filters.min_stok) {
      filteredBooks = filteredBooks.filter(book => book.stok >= filters.min_stok!);
    }

    // Sorting
    if (filters.sort_by) {
      filteredBooks.sort((a, b) => {
        const order = filters.sort_order === 'desc' ? -1 : 1;
        if (filters.sort_by === 'judul') {
          return a.judul.localeCompare(b.judul) * order;
        } else if (filters.sort_by === 'tahun_terbit') {
          return (a.tahun_terbit - b.tahun_terbit) * order;
        } else if (filters.sort_by === 'harga') {
          return (a.harga - b.harga) * order;
        } else if (filters.sort_by === 'stok') {
          return (a.stok - b.stok) * order;
        }
        return 0;
      });
    }

    // Pagination
    const page = filters.page || 1;
    const limit = filters.limit || 10;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;

    const total = filteredBooks.length;
    const paginatedBooks = filteredBooks.slice(startIndex, endIndex);

    return {
      books: paginatedBooks,
      total
    };
  }

  findById(id: string): Book | null {
    return this.books.find(book => book.id === id) || null;
  }

  create(data: BookCreateInput): Book {
    const newBook: Book = {
      id: uuidv4(),
      ...data,
      created_at: new Date(),
      updated_at: new Date()
    };
    
    this.books.push(newBook);
    return newBook;
  }

  update(id: string, data: BookUpdateInput): Book | null {
    const index = this.books.findIndex(book => book.id === id);
    
    if (index === -1) return null;
    
    const updatedBook = {
      ...this.books[index],
      ...data,
      updated_at: new Date()
    };
    
    this.books[index] = updatedBook;
    return updatedBook;
  }

  delete(id: string): boolean {
    const index = this.books.findIndex(book => book.id === id);
    
    if (index === -1) return false;
    
    this.books.splice(index, 1);
    return true;
  }
}