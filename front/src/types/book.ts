interface BookData {
  googleBookId: string;
  title: string;
  description?: string;
  authors: string[];
  imageLinks?: {
    smallThumbnail?: string;
    thumbnail?: string;
    small?: string;
    medium?: string;
    large?: string;
    extraLarge?: string;
  };
  categories?: string[];
  language?: string;
  pageCount?: number;
  publisher?: string;
  publishedDate?: string | null;
  isbn13?: string;
  isbn10?: string;
}

interface UserBookState {
  status?: Status;
  rating?: number;
  startedAt?: Date;
  finishedAt?: Date;
}
export interface UserBook extends UserBookState {
  userId: number;
  bookId: number;
  book: Book;
}

export interface Book extends BookData, Partial<UserBookState> {
  id: number;
}

export interface GoogleBook extends BookData {
  id: string;
}

export interface AddBookPayload {
  id: string;
  title: string;
  authors?: string[];
  thumbnail?: string;
  categories?: string[];
  status: Status;
}

export type Status = 'wishlist' | 'read';
export type LibraryAction = 'add' | 'edit' | 'rate';
