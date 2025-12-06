export interface Book {
  id: string;
  judul: string;
  penulis: string;
  tahun_terbit: number;
  genre: string;
  isbn: string;
  stok: number;
  harga: number;
  created_at: Date;
  updated_at: Date;
}

export interface BookCreateInput {
  judul: string;
  penulis: string;
  tahun_terbit: number;
  genre: string;
  isbn: string;
  stok: number;
  harga: number;
}

export interface BookUpdateInput {
  judul?: string;
  penulis?: string;
  tahun_terbit?: number;
  genre?: string;
  isbn?: string;
  stok?: number;
  harga?: number;
}

export interface BookFilter {
  search?: string;
  min_tahun?: number;
  max_tahun?: number;
  genre?: string;
  min_harga?: number;
  max_harga?: number;
  min_stok?: number;
  sort_by?: 'judul' | 'tahun_terbit' | 'harga' | 'stok';
  sort_order?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}