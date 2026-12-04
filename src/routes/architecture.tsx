import { createFileRoute } from "@tanstack/react-router";
import { ArchitectureView } from "@/components/lexiguard/views";
export const Route = createFileRoute("/architecture")({
  head: () => ({
    meta: [
      { title: "Architecture generator | LexiGuard AI" },
      { name: "description", content: "Review evidence-linked technical control drafts." },
      { property: "og:title", content: "Architecture generator | LexiGuard AI" },
      { property: "og:description", content: "Review evidence-linked technical control drafts." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ArchitectureView,
});
