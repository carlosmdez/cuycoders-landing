/** Articles on each page of the blog. Also used to pair the pages in the sitemap. */
export const postsPerPage = 5;

/** The first page is /blog/; the following ones are /blog/2/, /blog/3/… */
export const blogPath = (locale: string, page = 1) =>
  `/${locale}/blog/${page > 1 ? `${page}/` : ''}`;
