export type DestinationCategory = "Alam" | "Kuliner" | "Sejarah";

export type DestinationStatus = "Aktif" | "Draft" | "Tutup Sementara";

export type ArticleStatus = "Published" | "Draft";

export type ManagerRole = "Super Admin" | "Pengelola Lokasi";

export type ManagerStatus = "Aktif" | "Nonaktif";

export interface Destination {
  id: string;
  name: string;
  category: DestinationCategory;
  district: string;
  address: string;
  description: string;
  openingHours: string;
  ticketPrice: string;
  images: string[];
  latitude: number;
  longitude: number;
  managerId: string;
  managerName: string;
  status: DestinationStatus;
  updatedAt: string;
}

export interface Article {
  id: string;
  title: string;
  author: string;
  tags: string[];
  publishedAt: string;
  status: ArticleStatus;
  coverImage: string;
  content: string;
  relatedDestinationIds: string[];
}

export interface Manager {
  id: string;
  name: string;
  email: string;
  role: ManagerRole;
  managedDestinationIds: string[];
  status: ManagerStatus;
  joinedAt: string;
}
