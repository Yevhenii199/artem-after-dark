import { collectPosts } from './post-parser';

const files = import.meta.glob<string>('../content/posts/*.md', { query: '?raw', import: 'default', eager: true });
export const posts = collectPosts(files);