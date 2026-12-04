import { createFileRoute } from "@tanstack/react-router";
import { AnalyzerView } from "@/components/lexiguard/views";
export const Route = createFileRoute("/analyzer")({
  head: () => ({
    meta: [
      { title: "Feature analyzer | LexiGuard AI" },
      { name: "description", content: "Define product context and operating jurisdictions." },
      { property: "og:title", content: "Feature analyzer | LexiGuard AI" },
      {
        property: "og:description",
        content: "Define product context and operating jurisdictions.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AnalyzerView,
});
