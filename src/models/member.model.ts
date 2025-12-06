import { v4 as uuidv4 } from 'uuid';
import { Member, MemberCreateInput, MemberUpdateInput, MemberFilter } from '../types/member';

export class MemberModel {
  private members: Member[] = [];
  private static instance: MemberModel;

  private constructor() {
    this.seedData();
  }

  static getInstance(): MemberModel {
    if (!MemberModel.instance) {
      MemberModel.instance = new MemberModel();
    }
    return MemberModel.instance;
  }

  private seedData(): void {
    this.members = [
      {
        id: uuidv4(),
        nama: 'Budi Santoso',
        email: 'budi@example.com',
        no_telepon: '081234567890',
        alamat: 'Jl. Merdeka No. 123, Jakarta',
        status: 'active',
        tanggal_daftar: new Date('2023-01-15'),
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        nama: 'Siti Aminah',
        email: 'siti@example.com',
        no_telepon: '082345678901',
        alamat: 'Jl. Sudirman No. 456, Bandung',
        status: 'active',
        tanggal_daftar: new Date('2023-02-20'),
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: uuidv4(),
        nama: 'Ahmad Fauzi',
        email: 'ahmad@example.com',
        no_telepon: '083456789012',
        alamat: 'Jl. Gatot Subroto No. 789, Surabaya',
        status: 'inactive',
        tanggal_daftar: new Date('2022-12-10'),
        created_at: new Date(),
        updated_at: new Date()
      }
    ];
  }

  findAll(filters: MemberFilter): { members: Member[]; total: number } {
    let filteredMembers = [...this.members];

    // Search
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filteredMembers = filteredMembers.filter(member =>
        member.nama.toLowerCase().includes(searchLower) ||
        member.email.toLowerCase().includes(searchLower) ||
        member.alamat.toLowerCase().includes(searchLower)
      );
    }

    // Filter status
    if (filters.status) {
      filteredMembers = filteredMembers.filter(member => member.status === filters.status);
    }

    // Sorting
    if (filters.sort_by) {
      filteredMembers.sort((a, b) => {
        const order = filters.sort_order === 'desc' ? -1 : 1;
        if (filters.sort_by === 'nama') {
          return a.nama.localeCompare(b.nama) * order;
        } else if (filters.sort_by === 'tanggal_daftar') {
          return (new Date(a.tanggal_daftar).getTime() - new Date(b.tanggal_daftar).getTime()) * order;
        }
        return 0;
      });
    }

    // Pagination
    const page = filters.page || 1;
    const limit = filters.limit || 10;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;

    const total = filteredMembers.length;
    const paginatedMembers = filteredMembers.slice(startIndex, endIndex);

    return {
      members: paginatedMembers,
      total
    };
  }

  findById(id: string): Member | null {
    return this.members.find(member => member.id === id) || null;
  }

  create(data: MemberCreateInput): Member {
    const newMember: Member = {
      id: uuidv4(),
      ...data,
      status: 'active',
      tanggal_daftar: new Date(),
      created_at: new Date(),
      updated_at: new Date()
    };
    
    this.members.push(newMember);
    return newMember;
  }

  update(id: string, data: MemberUpdateInput): Member | null {
    const index = this.members.findIndex(member => member.id === id);
    
    if (index === -1) return null;
    
    const updatedMember = {
      ...this.members[index],
      ...data,
      updated_at: new Date()
    };
    
    this.members[index] = updatedMember;
    return updatedMember;
  }

  delete(id: string): boolean {
    const index = this.members.findIndex(member => member.id === id);
    
    if (index === -1) return false;
    
    this.members.splice(index, 1);
    return true;
  }
}