import type { MetadataRoute } from "next";
import { getAllDocuments } from "@/lib/utils";

const siteUrl = "https://docs.blumix.dpdns.org";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/docs", "/news", "/versions", "/contributors"].map(
    (path) => ({
      url: `${siteUrl}${path}`,
    }),
  );
  const docs = getAllDocuments().map((document) => ({
    url: `${siteUrl}/docs/${document.slug.map(encodeURIComponent).join("/")}`,
  }));

  return [...pages, ...docs];
}
