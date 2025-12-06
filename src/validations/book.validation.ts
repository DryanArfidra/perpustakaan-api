import { body, query, param, ValidationChain } from 'express-validator';

export const bookCreateValidation = (): ValidationChain[] => [
  body('judul')
    .trim()
    .notEmpty().withMessage('Judul buku wajib diisi')
    .isLength({ min: 3 }).withMessage('Judul minimal 3 karakter')
    .isLength({ max: 200 }).withMessage('Judul maksimal 200 karakter'),
  
  body('penulis')
    .trim()
    .notEmpty().withMessage('Penulis wajib diisi')
    .isLength({ min: 3 }).withMessage('Penulis minimal 3 karakter')
    .isLength({ max: 100 }).withMessage('Penulis maksimal 100 karakter'),
  
  body('tahun_terbit')
    .isInt({ min: 1000, max: new Date().getFullYear() })
    .withMessage(`Tahun terbit harus antara 1000 dan ${new Date().getFullYear()}`),
  
  body('genre')
    .trim()
    .notEmpty().withMessage('Genre wajib diisi')
    .isLength({ max: 50 }).withMessage('Genre maksimal 50 karakter'),
  
  body('isbn')
    .trim()
    .notEmpty().withMessage('ISBN wajib diisi')
    .matches(/^(?=(?:\D*\d){10}(?:(?:\D*\d){3})?$)[\d-]+$/).withMessage('Format ISBN tidak valid'),
  
  body('stok')
    .isInt({ min: 0 }).withMessage('Stok tidak boleh negatif'),
  
  body('harga')
    .isFloat({ min: 0 }).withMessage('Harga tidak boleh negatif')
];

export const bookUpdateValidation = (): ValidationChain[] => [
  param('id')
    .notEmpty().withMessage('ID buku wajib diisi')
    .isUUID().withMessage('Format ID tidak valid'),
  
  body('judul')
    .optional()
    .trim()
    .isLength({ min: 3 }).withMessage('Judul minimal 3 karakter')
    .isLength({ max: 200 }).withMessage('Judul maksimal 200 karakter'),
  
  body('penulis')
    .optional()
    .trim()
    .isLength({ min: 3 }).withMessage('Penulis minimal 3 karakter')
    .isLength({ max: 100 }).withMessage('Penulis maksimal 100 karakter'),
  
  body('tahun_terbit')
    .optional()
    .isInt({ min: 1000, max: new Date().getFullYear() })
    .withMessage(`Tahun terbit harus antara 1000 dan ${new Date().getFullYear()}`),
  
  body('genre')
    .optional()
    .trim()
    .isLength({ max: 50 }).withMessage('Genre maksimal 50 karakter'),
  
  body('isbn')
    .optional()
    .trim()
    .matches(/^(?=(?:\D*\d){10}(?:(?:\D*\d){3})?$)[\d-]+$/).withMessage('Format ISBN tidak valid'),
  
  body('stok')
    .optional()
    .isInt({ min: 0 }).withMessage('Stok tidak boleh negatif'),
  
  body('harga')
    .optional()
    .isFloat({ min: 0 }).withMessage('Harga tidak boleh negatif')
];

export const bookQueryValidation = (): ValidationChain[] => [
  query('search')
    .optional()
    .trim(),
  
  query('min_tahun')
    .optional()
    .isInt({ min: 1000 }).withMessage('Minimal tahun harus angka'),
  
  query('max_tahun')
    .optional()
    .isInt({ min: 1000 }).withMessage('Maksimal tahun harus angka'),
  
  query('genre')
    .optional()
    .trim(),
  
  query('min_harga')
    .optional()
    .isFloat({ min: 0 }).withMessage('Minimal harga tidak boleh negatif'),
  
  query('max_harga')
    .optional()
    .isFloat({ min: 0 }).withMessage('Maksimal harga tidak boleh negatif'),
  
  query('min_stok')
    .optional()
    .isInt({ min: 0 }).withMessage('Minimal stok tidak boleh negatif'),
  
  query('sort_by')
    .optional()
    .isIn(['judul', 'tahun_terbit', 'harga', 'stok']).withMessage('Sort by tidak valid'),
  
  query('sort_order')
    .optional()
    .isIn(['asc', 'desc']).withMessage('Sort order harus asc atau desc'),
  
  query('page')
    .optional()
    .isInt({ min: 1 }).withMessage('Page harus angka positif'),
  
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 }).withMessage('Limit harus antara 1 dan 100')
];

export const bookIdValidation = (): ValidationChain[] => [
  param('id')
    .notEmpty().withMessage('ID buku wajib diisi')
    .isUUID().withMessage('Format ID tidak valid')
];