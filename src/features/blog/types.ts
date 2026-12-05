export interface Post {
  title: string;
  slug: string;
  date: string;
  excerpt: string;
  tags: string[];
  published: boolean;
  content: string;
}

export type PostSummary = Omit<Post, 'content'>;
