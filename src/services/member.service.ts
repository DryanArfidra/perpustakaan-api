import { MemberModel } from '../models/member.model';
import { MemberFilter, MemberCreateInput, MemberUpdateInput } from '../types/member';

export class MemberService {
  private memberModel: MemberModel;

  constructor() {
    this.memberModel = MemberModel.getInstance();
  }

  async getAllMembers(filters: MemberFilter) {
    const result = this.memberModel.findAll(filters);
    
    const meta = {
      total: result.total,
      page: filters.page || 1,
      limit: filters.limit || 10,
      sort_by: filters.sort_by,
      sort_order: filters.sort_order,
      search_result: {
        query: filters.search,
        count: result.members.length
      }
    };

    return {
      members: result.members,
      meta
    };
  }

  async getMemberById(id: string) {
    const member = this.memberModel.findById(id);
    
    if (!member) {
      throw new Error('Member not found');
    }

    return member;
  }

  async createMember(data: MemberCreateInput) {
    // Cek email duplikat
    const allMembers = this.memberModel.findAll({});
    const emailExists = allMembers.members.some(member => 
      member.email.toLowerCase() === data.email.toLowerCase()
    );
    
    if (emailExists) {
      throw new Error('Email already registered');
    }

    return this.memberModel.create(data);
  }

  async updateMember(id: string, data: MemberUpdateInput) {
    // Cek member ada
    const existingMember = this.memberModel.findById(id);
    if (!existingMember) {
      throw new Error('Member not found');
    }

    // Jika update email, cek duplikat
    if (data.email && data.email.toLowerCase() !== existingMember.email.toLowerCase()) {
      const allMembers = this.memberModel.findAll({});
      const emailExists = allMembers.members.some(member => 
        member.email.toLowerCase() === data.email!.toLowerCase() && 
        member.id !== id
      );
      
      if (emailExists) {
        throw new Error('Email already registered');
      }
    }

    const updatedMember = this.memberModel.update(id, data);
    if (!updatedMember) {
      throw new Error('Failed to update member');
    }

    return updatedMember;
  }

  async deleteMember(id: string) {
    const memberExists = this.memberModel.findById(id);
    if (!memberExists) {
      throw new Error('Member not found');
    }

    const success = this.memberModel.delete(id);
    if (!success) {
      throw new Error('Failed to delete member');
    }

    return { message: 'Member deleted successfully' };
  }
}