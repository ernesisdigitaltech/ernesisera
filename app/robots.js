export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://ernesisera.vercel.app/sitemap.xml",
  };
}