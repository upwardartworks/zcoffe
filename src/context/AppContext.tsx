import React, { createContext, useContext, useState } from "react";
import { PRODUCTS } from "../data";
import type { BlogPost, Page } from "../types";
interface AppState {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  activeProductId: string;
  setActiveProductId: (id: string) => void;
  selectedPost: BlogPost | null;
  setSelectedPost: (post: BlogPost | null) => void;
  place: number;
  setPlace: (n: number) => void;
  wipeTrigger: boolean;
  handleTileMidpoint: () => void;
  handleTileComplete: () => void;
}
const Context = createContext<AppState | null>(null);
export function AppProvider({ children }: { children: React.ReactNode }) {
  const [currentPage, show] = useState<Page>("home");
  const [target, pending] = useState<Page | null>(null);
  const [wipeTrigger, flip] = useState(false);
  const [place, setPlace] = useState(0);
  const [activeProductId, setActiveProductId] = useState(PRODUCTS[0].id);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const open = (page: Page) => {
    show(page);
    setSelectedPost(null);
    window.scrollTo(0, 0);
  };
  function setCurrentPage(page: Page) {
    if (page === currentPage || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      open(page);
      return;
    }
    pending(page);
    flip((v) => !v);
  }
  return (
    <Context.Provider
      value={{
        currentPage,
        setCurrentPage,
        place,
        setPlace,
        activeProductId,
        setActiveProductId,
        selectedPost,
        setSelectedPost,
        wipeTrigger,
        handleTileMidpoint: () => {
          if (target) open(target);
        },
        handleTileComplete: () => pending(null),
      }}
    >
      {children}
    </Context.Provider>
  );
}
export function useApp() {
  const c = useContext(Context);
  if (!c) throw Error("Missing AppProvider");
  return c;
}
