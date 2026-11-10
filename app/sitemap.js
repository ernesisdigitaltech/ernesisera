import { articles } from "@/lib/articles";

export default function sitemap() {
  const baseUrl = "https://ernesisera.vercel.app";

  const articleUrls = articles.map((article) => ({
    url: \`\${baseUrl}/insights/\${article.slug}\`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const routes = ["", "/services", "/insights", "/projects", "/start-project"].map((route) => ({
    url: \`\${baseUrl}\${route}\`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.9,
  }));

  return [...routes, ...articleUrls];
}