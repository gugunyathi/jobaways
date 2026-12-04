import { createFileRoute } from "@tanstack/react-router";

import { JobawaysDeck } from "@/features/pitch-deck/JobawaysDeck";
import { jobawaysSlides } from "@/features/pitch-deck/jobaways-model";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>) => {
    const rawSlide = search["slide"];
    const parsedSlide = typeof rawSlide === "number" ? rawSlide : typeof rawSlide === "string" ? Number.parseInt(rawSlide, 10) : 0;
    const slide = Number.isFinite(parsedSlide) ? Math.max(0, Math.min(parsedSlide, jobawaysSlides.length - 1)) : 0;
    const rawPrint = search["print"];

    return {
      slide,
      print: rawPrint === "1" || rawPrint === "true" || rawPrint === true,
    };
  },
  head: () => ({
    meta: [
      { title: "Jobaways | Day Labour, Ready for Pickup" },
      { name: "description", content: "An investor and partner pitch for Jobaways: a day-labour marketplace anchored by a solar-ready waiting station." },
      { property: "og:title", content: "Jobaways | Day Labour, Ready for Pickup" },
      { property: "og:description", content: "A mall-side meeting point for day workers, employers, safe waiting and everyday services." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap" },
    ],
  }),
  component: Index,
});

function Index() {
  const { slide, print } = Route.useSearch();
  return <JobawaysDeck activeIndex={slide} printMode={print} />;
}
