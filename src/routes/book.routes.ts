import { Router } from 'express';
import { BookController } from '../controllers/book.controller';
import { 
  bookCreateValidation, 
  bookUpdateValidation, 
  bookQueryValidation, 
  bookIdValidation 
} from '../validations/book.validation';

export class BookRoutes {
  public router: Router;
  private bookController: BookController;

  constructor() {
    this.router = Router();
    this.bookController = new BookController();
    this.initializeRoutes();
  }

  private initializeRoutes(): void {
    // GET all books with filters
    this.router.get(
      '/',
      bookQueryValidation(),
      this.bookController.getAllBooks
    );

    // GET book by ID
    this.router.get(
      '/:id',
      bookIdValidation(),
      this.bookController.getBookById
    );

    // POST create new book
    this.router.post(
      '/',
      bookCreateValidation(),
      this.bookController.createBook
    );

    // PUT update book
    this.router.put(
      '/:id',
      bookUpdateValidation(),
      this.bookController.updateBook
    );

    // DELETE book
    this.router.delete(
      '/:id',
      bookIdValidation(),
      this.bookController.deleteBook
    );
  }

  public getRouter(): Router {
    return this.router;
  }
}