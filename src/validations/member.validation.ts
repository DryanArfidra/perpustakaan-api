import { body, query, param, ValidationChain } from 'express-validator';

export const memberCreateValidation = (): ValidationChain[] => [
  body('nama')
    .trim()
    .notEmpty().withMessage('Nama anggota wajib diisi')
    .isLength({ min: 3 }).withMessage('Nama minimal 3 karakter')
    .isLength({ max: 100 }).withMessage('Nama maksimal 100 karakter'),
  
  body('email')
    .trim()
    .notEmpty().withMessage('Email wajib diisi')
    .isEmail().withMessage('Format email tidak valid')
    .isLength({ max: 100 }).withMessage('Email maksimal 100 karakter'),
  
  body('no_telepon')
    .trim()
    .notEmpty().withMessage('Nomor telepon wajib diisi')
    .matches(/^[0-9+\-\s()]+$/).withMessage('Format nomor telepon tidak valid')
    .isLength({ min: 10, max: 15 }).withMessage('Nomor telepon 10-15 karakter'),
  
  body('alamat')
    .trim()
    .notEmpty().withMessage('Alamat wajib diisi')
    .isLength({ min: 10 }).withMessage('Alamat minimal 10 karakter')
    .isLength({ max: 255 }).withMessage('Alamat maksimal 255 karakter')
];

export const memberUpdateValidation = (): ValidationChain[] => [
  param('id')
    .notEmpty().withMessage('ID anggota wajib diisi')
    .isUUID().withMessage('Format ID tidak valid'),
  
  body('nama')
    .optional()
    .trim()
    .isLength({ min: 3 }).withMessage('Nama minimal 3 karakter')
    .isLength({ max: 100 }).withMessage('Nama maksimal 100 karakter'),
  
  body('email')
    .optional()
    .trim()
    .isEmail().withMessage('Format email tidak valid')
    .isLength({ max: 100 }).withMessage('Email maksimal 100 karakter'),
  
  body('no_telepon')
    .optional()
    .trim()
    .matches(/^[0-9+\-\s()]+$/).withMessage('Format nomor telepon tidak valid')
    .isLength({ min: 10, max: 15 }).withMessage('Nomor telepon 10-15 karakter'),
  
  body('alamat')
    .optional()
    .trim()
    .isLength({ min: 10 }).withMessage('Alamat minimal 10 karakter')
    .isLength({ max: 255 }).withMessage('Alamat maksimal 255 karakter'),
  
  body('status')
    .optional()
    .isIn(['active', 'inactive']).withMessage('Status harus active atau inactive')
];

export const memberQueryValidation = (): ValidationChain[] => [
  query('search')
    .optional()
    .trim(),
  
  query('status')
    .optional()
    .isIn(['active', 'inactive']).withMessage('Status harus active atau inactive'),
  
  query('sort_by')
    .optional()
    .isIn(['nama', 'tanggal_daftar']).withMessage('Sort by tidak valid'),
  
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

export const memberIdValidation = (): ValidationChain[] => [
  param('id')
    .notEmpty().withMessage('ID anggota wajib diisi')
    .isUUID().withMessage('Format ID tidak valid')
];