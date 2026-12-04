import { createFileRoute } from "@tanstack/react-router";
import { CorpusView } from "@/components/lexiguard/views";
export const Route = createFileRoute("/corpus")({
  head: () => ({
    meta: [
      { title: "Legal corpus | LexiGuard AI" },
      { name: "description", content: "Inspect exact statutory excerpts and source provenance." },
      { property: "og:title", content: "Legal corpus | LexiGuard AI" },
      {
        property: "og:description",
        content: "Inspect exact statutory excerpts and source provenance.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CorpusView,
});
