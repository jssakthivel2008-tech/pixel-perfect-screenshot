import { createFileRoute } from "@tanstack/react-router";
import { ConflictsView } from "@/components/lexiguard/views";
export const Route = createFileRoute("/conflicts")({
  head: () => ({
    meta: [
      { title: "Conflict matrix | LexiGuard AI" },
      {
        name: "description",
        content: "Compare statutory evidence and counterfactual incompatibilities.",
      },
      { property: "og:title", content: "Conflict matrix | LexiGuard AI" },
      {
        property: "og:description",
        content: "Compare statutory evidence and counterfactual incompatibilities.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ConflictsView,
});
