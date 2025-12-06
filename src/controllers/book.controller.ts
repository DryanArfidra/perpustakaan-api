import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { BookService } from '../services/book.service';
import { BookFilter } from '../types/book';
import { successResponse, errorResponse } from '../utils/responses';
import { asyncHandler } from '../utils/middleware';

export class BookController {
  private bookService: BookService;

  constructor() {
    this.bookService = new BookService();
  }

  getAllBooks = asyncHandler(async (req: Request, res: Response) => {
    // Validasi error
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const errorArray = errors.array().map(err => ({
        field: err.type === 'field' ? err.path : 'unknown',
        message: err.msg
      }));
      return errorResponse(res, 'Validasi gagal', errorArray);
    }

    // Parse query parameters
    const filters: BookFilter = {
      search: req.query.search as string,
      min_tahun: req.query.min_tahun ? parseInt(req.query.min_tahun as string) : undefined,
      max_tahun: req.query.max_tahun ? parseInt(req.query.max_tahun as string) : undefined,
      genre: req.query.genre as string,
      min_harga: req.query.min_harga ? parseFloat(req.query.min_harga as string) : undefined,
      max_harga: req.query.max_harga ? parseFloat(req.query.max_harga as string) : undefined,
      min_stok: req.query.min_stok ? parseInt(req.query.min_stok as string) : undefined,
      sort_by: req.query.sort_by as BookFilter['sort_by'],
      sort_order: req.query.sort_order as 'asc' | 'desc',
      page: req.query.page ? parseInt(req.query.page as string) : undefined,
      limit: req.query.limit ? parseInt(req.query.limit as string) : undefined,
    };

    const result = await this.bookService.getAllBooks(filters);
    
    return successResponse(
      res,
      'Daftar buku berhasil diambil',
      result.books,
      result.meta
    );
  });

  getBookById = asyncHandler(async (req: Request, res: Response) => {
    // Validasi error
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const errorArray = errors.array().map(err => ({
        field: err.type === 'field' ? err.path : 'unknown',
        message: err.msg
      }));
      return errorResponse(res, 'Validasi gagal', errorArray);
    }

    const { id } = req.params;
    const book = await this.bookService.getBookById(id);
    
    return successResponse(
      res,
      'Buku berhasil ditemukan',
      book
    );
  });

  createBook = asyncHandler(async (req: Request, res: Response) => {
    // Validasi error
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const errorArray = errors.array().map(err => ({
        field: err.type === 'field' ? err.path : 'unknown',
        message: err.msg
      }));
      return errorResponse(res, 'Validasi gagal', errorArray);
    }

    const newBook = await this.bookService.createBook(req.body);
    
    return successResponse(
      res,
      'Buku berhasil ditambahkan',
      newBook,
      undefined,
      201
    );
  });

  updateBook = asyncHandler(async (req: Request, res: Response) => {
    // Validasi error
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const errorArray = errors.array().map(err => ({
        field: err.type === 'field' ? err.path : 'unknown',
        message: err.msg
      }));
      return errorResponse(res, 'Validasi gagal', errorArray);
    }

    const { id } = req.params;
    const updatedBook = await this.bookService.updateBook(id, req.body);
    
    return successResponse(
      res,
      'Buku berhasil diperbarui',
      updatedBook
    );
  });

  deleteBook = asyncHandler(async (req: Request, res: Response) => {
    // Validasi error
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const errorArray = errors.array().map(err => ({
        field: err.type === 'field' ? err.path : 'unknown',
        message: err.msg
      }));
      return errorResponse(res, 'Validasi gagal', errorArray);
    }

    const { id } = req.params;
    const result = await this.bookService.deleteBook(id);
    
    return successResponse(
      res,
      'Buku berhasil dihapus',
      result
    );
  });
}