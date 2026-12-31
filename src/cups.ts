// A cup is one published tasting account, not a permanent score for a farm.
export const cups: Record<
  string,
  { title: string; notes: string[]; source: string; url: string }[]
> = {
  kateshi: [
    {
      title: "Washed",
      notes: ["Grapefruit", "Lime", "Blackberry"],
      source: "Taxus Street Coffee",
      url: "https://taxusstreetcoffee.com/kateshi/",
    },
    {
      title: "Extended fermentation",
      notes: ["Black cherry", "Nutmeg", "Ginger", "Lemongrass"],
      source: "JBC Coffee Roasters",
      url: "https://jbccoffeeroasters.com/new-coffee-kateshi-zambia/",
    },
    {
      title: "Tropical profile",
      notes: ["Banana", "Pineapple", "Honey", "Orange", "Kiwi", "Apple"],
      source: "JBC Coffee Roasters",
      url: "https://jbccoffeeroasters.com/new-coffee-kateshi-zambia-2/",
    },
  ],
  isanya: [
    {
      title: "Natural Gold",
      notes: ["Cocoa", "Spice", "Citrus", "Red fruit"],
      source: "Burman Coffee",
      url: "https://burmancoffee.com/product/green-coffee-beans/zambia-isanya-gold/",
    },
    {
      title: "Yellow Honey",
      notes: ["Citrus", "Floral", "Cocoa", "Spice"],
      source: "Burman Coffee",
      url: "https://burmancoffee.com/product/green-coffee-beans/zambia-isanya-honey-coffee-beans/",
    },
    {
      title: "Washed AAA",
      notes: ["Chocolate", "Cherry", "Full body"],
      source: "Happy Mug",
      url: "https://happymugcoffee.com/collections/zambia/products/zambia-washed-isanya-estate",
    },
  ],
  mubuyu: [
    {
      title: "Munali Coffee",
      notes: ["Citrus", "Bright acidity", "Firm body"],
      source: "Munali Coffee",
      url: "https://www.munalicoffee.com/",
    },
    {
      title: "AAA medium roast",
      notes: ["Chocolate", "Fruit"],
      source: "Gently Stirred",
      url: "https://gentlystirred.co.uk/products/zambia-mubuyu-farm-aaa-grade-coffee-beans-medium-roast-fantastic-flavour",
    },
  ],
  ngoli: [
    {
      title: "Washed AAA · 2022",
      notes: ["Herbs", "Cocoa", "Lemon", "Floral"],
      source: "Burman Coffee",
      url: "https://burmancoffee.com/product/green-coffee-beans/zambia-ngoli-2022/",
    },
    {
      title: "Anaerobic natural",
      notes: ["Pink lemonade", "Blueberry"],
      source: "Mundos Roasting & Co.",
      url: "https://www.mundosroastingco.com/news/new-coffees-1",
    },
  ],
  luombe: [
    {
      title: "Mafinga Hills · 2017/18",
      notes: ["Green apple", "Lime", "Pear", "Cherry"],
      source: "Covoya",
      url: "https://www.covoyacoffee.com/zambia-aaa-aa-mafinga-hills-rfa-kateshi-isanya-estates-1-1-1-1-1-1.html",
    },
    {
      title: "Three-estate blend",
      notes: ["Green apple", "Lemon", "Lime", "Grapefruit"],
      source: "Upper Valley Coffee Roasters",
      url: "https://uppervalleycoffeeroasters.com/product/zambia-2/",
    },
  ],
  nsunzu: [
    {
      title: "Washed · medium roast",
      notes: ["Dark chocolate", "Black cherry", "Sweet lime"],
      source: "Black Acres Roastery",
      url: "https://www.blackacrescoffee.com/products/nsunzu-estate",
    },
    {
      title: "Washed · light roast",
      notes: ["Red fruit", "Chocolate", "Citrus"],
      source: "Bonlife Coffee",
      url: "https://www.bonlifecoffee.com/blog/coffee-spotlight-jairo-arcila-ef2-gesha-3f967-86nmg-bdf5j-8xews-c9j5t-5nlf5-lxf6j",
    },
  ],
  "mount sunzu": [
    {
      title: "Starmaya · washed",
      notes: ["Caramel", "Cocoa", "Blackcurrant"],
      source: "Algrano",
      url: "https://algrano.com/origins/zambia",
    },
    {
      title: "Marsellesa · washed",
      notes: ["Grapefruit", "Herbs", "Molasses", "Hazelnut", "Red apple"],
      source: "Mount Sunzu via Algrano",
      url: "https://www.algrano.com/en/products/7698-zambia-marsellesa-fully-washed-e-arabica-fully-washed-may-sep-2025",
    },
  ],
};
