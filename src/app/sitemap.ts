import type { MetadataRoute } from "next";
import { EVENTS } from "@/data/events";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/events/`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/team/`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const eventRoutes: MetadataRoute.Sitemap = EVENTS.map((event) => ({
    url: `${SITE_URL}/events/${event.slug}/`,
    changeFrequency: "monthly",
    priority: event.status === "upcoming" ? 0.85 : 0.6,
  }));

  return [...baseRoutes, ...eventRoutes];
}
