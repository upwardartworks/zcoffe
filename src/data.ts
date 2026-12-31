import { sources, stops } from "./zambia";
import type { BlogPost } from "./types";

// Estate information is historical. Do not present the 2020 dataset as live inventory.
export const PRODUCTS = [
  {
    name: "Kateshi",
    place: 0,
    elevation: "1,300 m",
    bagColor: "#b04522",
    process: "Washed, natural, anaerobic natural and honey",
    description: "A mill that connected growers across northern Zambia.",
    narrative:
      "The wet mill at Kateshi once processed coffee from across the region. The estate’s role went beyond growing its own cherries: the producer also records parchment arriving here from Isanya for dry milling.",
    variety: "Cat 129, F6 and Castillo",
  },
  {
    name: "Isanya",
    place: 1,
    elevation: "1,630 m",
    bagColor: "#254b41",
    process: "Washed, natural and honey",
    description: "Coffee and maize shared the land here in 1980.",
    narrative:
      "Between Lake Chila and Mount Nsunzu, Isanya began planting coffee alongside maize in 1980. In the estate guide, its wet mill handles the coffee on site before the parchment travels south to Kateshi.",
    variety: "Cat 129 and Java",
  },
  {
    name: "Mubuyu",
    place: 4,
    elevation: "",
    bagColor: "#a3392c",
    process: "",
    description: "A family farm at the foot of Munali Pass.",
    narrative:
      "The Lublinkhof family began growing wheat, soya and other crops here in 1971. Coffee was a later addition. Munali Coffee’s account of the farm also describes irrigation dams, a flour mill, a school and a clinic.",
    variety: "",
  },
  {
    name: "Ngoli",
    place: 0,
    elevation: "1,400 m",
    bagColor: "#855512",
    process: "Washed, natural and honey",
    description: "Spring water serves the trees and the washing station.",
    narrative:
      "Ngoli and Kateshi feature together in research on the development of coffee near Kasama. At Ngoli, the estate guide describes spring water used for irrigation and for washing after harvest. It identifies Cat 129, also called Nyika, as the main variety.",
    variety: "Cat 129, F6 and Castillo",
  },
  {
    name: "Luombe",
    place: 0,
    elevation: "1,350–1,450 m",
    bagColor: "#365566",
    process: "Washed, natural and honey",
    description: "Sandy loam and forest frame this northern estate.",
    narrative:
      "The farm’s account describes how nearby hills channel groundwater towards the estate. The soil combines sand and clay, holding moisture while still allowing water to move through it. The producer’s regional map places Luombe west of Ngoli.",
    variety: "Cat 129 and Java",
  },
  {
    name: "Nsunzu",
    place: 1,
    elevation: "1,400–1,650 m",
    bagColor: "#794547",
    process: "Washed, natural, honey and anaerobic",
    description: "At the foot of Mount Nsunzu, a study in fermentation.",
    narrative:
      "The 2020 guide describes a trial using ripe cherries selected for their sugar content. The team compared fermentation times before drying the coffee. This was a trial on this estate, not a recipe for all Zambian coffee.",
    variety: "Cat 129",
  },
  {
    name: "Mount Sunzu",
    place: 1,
    elevation: "",
    bagColor: "#553b63",
    process: "Washed",
    description: "Two coffee varieties from a farm in Mbala.",
    narrative:
      "Mount Sunzu Coffee grows Starmaya and Marsellesa. The farm describes handling the coffee from picking through milling and grading in Mbala. Its producer profile is distinct from the Nsunzu Estate entry in the 2020 Northern Coffee Corporation guide.",
    variety: "Starmaya and Marsellesa",
  },
].map((e, index) => ({
  ...e,
  id: e.name.toLowerCase(),
  origin: stops[e.place].name,
  badge: "Nº 0" + (index + 1),
  labelColor: "#f7e6c7",
  source:
    e.name === "Mubuyu"
      ? sources.south
      : e.name === "Mount Sunzu"
        ? {
            name: "Mount Sunzu Coffee on Algrano",
            url: "https://www.algrano.com/en/seller-profiles/17067-mount-sunzu-coffee?tab=about",
          }
        : sources.estates,
}));

const articles = [
  {
    title: "One seed, two very different outcomes",
    category: "EARLY HISTORY",
    date: "Before 1914",
    excerpt: "Why the early plantings at Chilanga and Mbala belong in the same story.",
    content:
      "One of the earliest accounts of organised coffee cultivation in Zambia begins south of Lusaka. The British South Africa Company planted coffee at Chilanga before the First World War. The trees struggled and were eventually uprooted in 1923.\n\nSeed from the same early effort also reached Mbala. There, an eight-hectare planting produced a promising crop. Other farmers in the area took notice. By 1933, the sector report records more than 150 hectares planted.\n\nThis is why the dates attached to northern estates tell only part of the story. Growing coffee in Zambia predates the later estate programmes.",
    source: sources.history,
  },
  {
    title: "Sixteen hectares at Nakonde",
    category: "GROWERS",
    date: "1958–1960",
    excerpt: "Before the estate expansion, smallholders were organising in the northeast.",
    content:
      "At Nakonde in 1958, small-scale growers formed the Ikumi coffee cooperative. Two years later, a sector history records 80 small-scale growers with 16 hectares planted in total.\n\nThe experience at Nakonde and Mbala helped inform a government decision in 1968 to develop larger estates at Ngoli and Kateshi. Small farms and estate agriculture are connected chapters in the same history.",
    source: sources.history,
  },
  {
    title: "From Isanya to Kateshi",
    category: "PROCESSING",
    date: "2020 estate records",
    excerpt: "Two mills perform different jobs on a single coffee’s journey.",
    content:
      "Not every stage of processing takes place where a coffee grows. At Isanya, the producer describes an on-site wet mill. The dried beans, still enclosed in a protective layer called parchment, then travel to the dry mill at Kateshi.\n\nThe estate guide lists washed, natural and honey processes at Isanya. These describe ways of handling the fruit after picking. Honey processing refers to the sticky fruit layer left on the seed during drying, not added honey.",
    source: sources.estates,
  },
  {
    title: "At the foot of Munali Pass",
    category: "FARM STORIES",
    date: "From 1971",
    excerpt: "Mubuyu’s story begins with wheat and soya, not coffee.",
    content:
      "Travelling south from Lusaka, the road climbs through Munali Pass. Near its foot, Willem and Meta Lublinkhof started farming in 1971. Wheat and soya came before coffee.\n\nThe family’s story places coffee within a much wider farm. Their account includes a flour mill and several irrigation dams, as well as a school, a clinic and a football team. It is a southern counterpart to the coffee estates around Kasama and Mbala.",
    source: sources.south,
  },
];
const photos = [
  "1511920170033-f8396924c348",
  "1447933601403-0c6688de566e",
  "1501339847302-ac426a4a7cbb",
  "1514432324607-a09d9b4aefdd",
];
export const BLOG_POSTS: BlogPost[] = articles.map((entry, i) => ({
  ...entry,
  id: String(i),
  paperType: i % 2 ? "kraft" : "graph",
  coffeeStain: false,
  hasAnnotation: false,
  author: "ZCOFFE field notes",
  readTime: "1 min read",
  image: "https://images.unsplash.com/photo-" + photos[i] + "?auto=format&fit=crop&q=80&w=800",
}));
