import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { MemberService } from '../services/member.service';
import { MemberFilter } from '../types/member';
import { successResponse, errorResponse } from '../utils/responses';
import { asyncHandler } from '../utils/middleware';

export class MemberController {
  private memberService: MemberService;

  constructor() {
    this.memberService = new MemberService();
  }

  getAllMembers = asyncHandler(async (req: Request, res: Response) => {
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
    const filters: MemberFilter = {
      search: req.query.search as string,
      status: req.query.status as 'active' | 'inactive',
      sort_by: req.query.sort_by as MemberFilter['sort_by'],
      sort_order: req.query.sort_order as 'asc' | 'desc',
      page: req.query.page ? parseInt(req.query.page as string) : undefined,
      limit: req.query.limit ? parseInt(req.query.limit as string) : undefined,
    };

    const result = await this.memberService.getAllMembers(filters);
    
    return successResponse(
      res,
      'Daftar anggota berhasil diambil',
      result.members,
      result.meta
    );
  });

  getMemberById = asyncHandler(async (req: Request, res: Response) => {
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
    const member = await this.memberService.getMemberById(id);
    
    return successResponse(
      res,
      'Anggota berhasil ditemukan',
      member
    );
  });

  createMember = asyncHandler(async (req: Request, res: Response) => {
    // Validasi error
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const errorArray = errors.array().map(err => ({
        field: err.type === 'field' ? err.path : 'unknown',
        message: err.msg
      }));
      return errorResponse(res, 'Validasi gagal', errorArray);
    }

    const newMember = await this.memberService.createMember(req.body);
    
    return successResponse(
      res,
      'Anggota berhasil ditambahkan',
      newMember,
      undefined,
      201
    );
  });

  updateMember = asyncHandler(async (req: Request, res: Response) => {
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
    const updatedMember = await this.memberService.updateMember(id, req.body);
    
    return successResponse(
      res,
      'Anggota berhasil diperbarui',
      updatedMember
    );
  });

  deleteMember = asyncHandler(async (req: Request, res: Response) => {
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
    const result = await this.memberService.deleteMember(id);
    
    return successResponse(
      res,
      'Anggota berhasil dihapus',
      result
    );
  });
}