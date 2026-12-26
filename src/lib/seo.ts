export const SITE = "https://www.harshjeen.com";
export const EMAIL = "hey.prarthan@gmail.com";

/** The title, description, share text and canonical address of one page. */
export const seo = (path: string, title: string, description: string) => ({
  meta: [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: SITE + path },
  ],
  links: [{ rel: "canonical", href: SITE + path }],
});
