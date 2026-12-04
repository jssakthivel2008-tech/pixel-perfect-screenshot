import { createFileRoute } from "@tanstack/react-router";
import { ReportsView } from "@/components/lexiguard/views";
export const Route = createFileRoute("/reports")({
  head: () => ({
    meta: [
      { title: "Compliance reports | LexiGuard AI" },
      { name: "description", content: "Download source-linked compliance engineering drafts." },
      { property: "og:title", content: "Compliance reports | LexiGuard AI" },
      {
        property: "og:description",
        content: "Download source-linked compliance engineering drafts.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ReportsView,
});
