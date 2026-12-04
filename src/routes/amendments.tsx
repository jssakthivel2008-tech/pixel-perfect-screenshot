import { createFileRoute } from "@tanstack/react-router";
import { AmendmentsView } from "@/components/lexiguard/views";
export const Route = createFileRoute("/amendments")({
  head: () => ({
    meta: [
      { title: "Amendment simulator | LexiGuard AI" },
      {
        name: "description",
        content: "Test counterfactual rules without weakening real legal safeguards.",
      },
      { property: "og:title", content: "Amendment simulator | LexiGuard AI" },
      {
        property: "og:description",
        content: "Test counterfactual rules without weakening real legal safeguards.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AmendmentsView,
});
