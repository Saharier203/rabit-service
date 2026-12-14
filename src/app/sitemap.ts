import type { MetadataRoute } from "next";
import { DEMO_TEAM_MEMBERS, SERVICES } from "@/config/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://rabbit-services.vercel.app";

  const staticRoutes = [
    "",
    "/about",
    "/services",
    "/solutions",
    "/team",
    "/contact",
    "/booking",
    "/track-booking",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  const serviceRoutes = SERVICES.map((s) => ({
    url: `${baseUrl}/services/${s.slug}`,
    lastModified: new Date(),
  }));

  const teamRoutes = DEMO_TEAM_MEMBERS.map((m) => ({
    url: `${baseUrl}/team/${m.id}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...serviceRoutes, ...teamRoutes];
}
