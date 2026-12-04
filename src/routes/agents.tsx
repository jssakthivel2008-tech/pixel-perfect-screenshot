import { createFileRoute } from "@tanstack/react-router";
import { AgentsView } from "@/components/lexiguard/views";
export const Route = createFileRoute("/agents")({
  head: () => ({
    meta: [
      { title: "Multi-agent analysis | LexiGuard AI" },
      { name: "description", content: "Run transparent simulated compliance agents." },
      { property: "og:title", content: "Multi-agent analysis | LexiGuard AI" },
      { property: "og:description", content: "Run transparent simulated compliance agents." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AgentsView,
});
