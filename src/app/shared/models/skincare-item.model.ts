export interface SkincareItem {
  id: number;
  title: string;
  completed: boolean;
  category: 'morning' | 'night';
}