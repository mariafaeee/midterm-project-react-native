export interface Job {
  id: string;
  title: string;
  company: string;
  salary?: string;
  location?: string;
  description?: string;
  mainCategory?: string;
  tags?: string[];
}
