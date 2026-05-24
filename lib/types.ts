export interface Prompt {
  id: string;
  title: string;
  content: string;
  tags: string[];
  category?: string;
  isFavorite: boolean;
  createdAt: string;
  updatedAt: string;
}