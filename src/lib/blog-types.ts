/** Shape consumed by the public blog UI (mirrors the old static data file). */
export interface PublicBlogArticle {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  author: string;
  authorRole: string;
  date: string;
  readTime: string;
  image: string;
  featured: boolean;
  contentHtml: string;
  seoTitle: string;
  seoDescription: string;
  canonicalUrl: string | null;
  ogImage: string | null;
  imageAlt: string;
}
