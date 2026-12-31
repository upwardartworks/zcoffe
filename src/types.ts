export type Page = "home" | "estates" | "detail" | "about" | "journal";
export interface Reference {
  name: string;
  url: string;
}
export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  paperType: "graph" | "lined" | "kraft" | "vellum";
  coffeeStain: boolean;
  hasAnnotation: boolean;
  annotationText?: string;
  author: string;
  readTime: string;
  image: string;
  source: Reference;
}
