export interface Member {
  id: string;
  nama: string;
  email: string;
  no_telepon: string;
  alamat: string;
  status: 'active' | 'inactive';
  tanggal_daftar: Date;
  created_at: Date;
  updated_at: Date;
}

export interface MemberCreateInput {
  nama: string;
  email: string;
  no_telepon: string;
  alamat: string;
}

export interface MemberUpdateInput {
  nama?: string;
  email?: string;
  no_telepon?: string;
  alamat?: string;
  status?: 'active' | 'inactive';
}

export interface MemberFilter {
  search?: string;
  status?: 'active' | 'inactive';
  sort_by?: 'nama' | 'tanggal_daftar';
  sort_order?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}