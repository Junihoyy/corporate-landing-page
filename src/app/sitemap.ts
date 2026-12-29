import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/company";

const ROUTES = ["", "/about", "/services", "/projects", "/shop", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return ROUTES.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.7,
  }));
}
