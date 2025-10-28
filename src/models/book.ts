export interface Book {
  id: number;
  title: string;
  description?: string;
  year?: number;
  authorId: number; // required relationship
  isbn?: string;
}
