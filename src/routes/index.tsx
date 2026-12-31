import { createFileRoute } from "@tanstack/react-router";
import App from "@/App";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ZCOFFE | Zambian coffee origins" },
      {
        name: "description",
        content:
          "Explore Zambia’s coffee estates, history and growing regions through an interactive map and field notes.",
      },
      { property: "og:title", content: "ZCOFFE | Zambian coffee origins" },
      {
        property: "og:description",
        content:
          "Explore Zambia’s coffee estates, history and growing regions through an interactive map and field notes.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return <App />;
}
