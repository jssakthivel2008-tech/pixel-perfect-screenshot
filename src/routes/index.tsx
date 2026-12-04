import { createFileRoute } from "@tanstack/react-router";
import { Dashboard } from "@/components/lexiguard/dashboard";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Compliance overview | LexiGuard AI" },
      {
        name: "description",
        content:
          "Review regulatory evidence, simulated legal agents, and engineering coverage in your LexiGuard AI workspace.",
      },
      { property: "og:title", content: "Compliance overview | LexiGuard AI" },
      {
        property: "og:description",
        content: "Your evidence-backed compliance engineering workspace.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Dashboard,
});
