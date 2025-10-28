export interface Book {
  id: number;
  title: string;
  description?: string;
  year?: number;
  authorId: number; 
  isbn?: string;
}
