import { createFileRoute } from "@tanstack/react-router";
import App from "@/App";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Grind — The Maximalist Collage" },
      { name: "description", content: "Grind Coffee Co. — a maximalist collage of beans, brews, and stories." },
      { property: "og:title", content: "Grind — The Maximalist Collage" },
      { property: "og:description", content: "Grind Coffee Co. — a maximalist collage of beans, brews, and stories." },
    ],
  }),
  component: Index,
});

function Index() {
  return <App />;
}
