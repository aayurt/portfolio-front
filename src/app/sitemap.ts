import type { MetadataRoute } from "next";

import { baseURL, routes as routesConfig } from "@/resources";
import { getPosts, getProjects } from "@/utils/payload";

export const dynamic = "force-dynamic";

/**
 * Sitemap is built from the same Payload content the pages render.
 * The previous MDX-based sitemap listed template and retired slugs that no
 * longer resolve, which sent crawlers to 404s.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, projects] = await Promise.all([getPosts(), getProjects()]);
  const now = new Date();

  const activeRoutes = Object.keys(routesConfig).filter(
    (route) => routesConfig[route as keyof typeof routesConfig] && route !== "/analytics",
  );

  const routeEntries: MetadataRoute.Sitemap = activeRoutes.map((route) => ({
    url: route === "/" ? baseURL : `${baseURL}${route}`,
    lastModified: now,
  }));

  const projectEntries: MetadataRoute.Sitemap = projects
    .filter((project) => Boolean(project.slug))
    .map((project) => ({
      url: `${baseURL}/work/${project.slug}`,
      lastModified: new Date(project.updatedAt || project.createdAt || now),
    }));

  const postEntries: MetadataRoute.Sitemap = posts
    .filter((post) => Boolean(post.slug) && post._status !== "draft")
    .map((post) => ({
      url: `${baseURL}/blog/${post.slug}`,
      lastModified: new Date(post.updatedAt || post.publishedAt || now),
    }));

  return [...routeEntries, ...projectEntries, ...postEntries];
}
