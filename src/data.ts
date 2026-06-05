import { Product, BlogPost } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'satori-blend',
    name: 'SATORI BLEND',
    price: 18.50,
    badge: "ROASTER'S PICK",
    origin: 'Yirgacheffe, Ethiopia',
    description: 'A high-intensity blend slow-roasted over certified wild plumwood. Bold black tea body with heavy orange glaze.',
    process: 'Natural Anaerobic',
    elevation: '2,100m',
    bagColor: '#D4652A', // Orange
    labelColor: '#F5E6C8', // Cream
    patternStyle: 'kraft',
    flavorNotes: ['Plumwood', 'Orange Glaze', 'Earl Grey', 'Caramel'],
    tasteProfile: {
      acid: 85,
      sweet: 70,
      fruit: 90,
      spice: 50,
      roast: 40,
      floral: 80,
      earth: 30,
      body: 60
    },
    narrative: `Tucked high in the misty microclimates of Yirgacheffe, the Satori Blend is harvested from heirloom wild coffee trees. Each cherry is hand-selected in the dead of autumn, then subjected to a 72-hour anaerobic fermentation in sealed earthen jars. We slow-roast these precious beans over seasoned local plumwood, introducing a gentle smoke that pairs perfectly with the naturally bursting bergamot and stone fruit sugars. This is coffee for the meditative rebellion.`,
    farm: 'Gedeo Highlands Collective',
    harvest: 'Oct - Dec 2025'
  },
  {
    id: 'black-majesty',
    name: 'BLACK MAJESTY',
    price: 19.00,
    badge: 'BEST SELLER',
    origin: 'Huila, Colombia',
    description: 'Forged in deep fire. A syrupy, heavy-bodied dark roast with black molasses sweetness and leather smoke accents.',
    process: 'Washed Extended',
    elevation: '1,850m',
    bagColor: '#2B1810', // Deep brown
    labelColor: '#C9A227', // Gold
    patternStyle: 'graph',
    flavorNotes: ['Molasses', 'Leather Smoke', 'Cacao Nibs', 'Black Currant'],
    tasteProfile: {
      acid: 30,
      sweet: 80,
      fruit: 40,
      spice: 85,
      roast: 90,
      floral: 20,
      earth: 75,
      body: 95
    },
    narrative: `Black Majesty is our darkest tribute to traditional coffee culture, originating from the volcanic slopes of Huila, Colombia. Growing beneath the shadow of active ridges, these Caturra beans take in mineral-rich soil that feeds a highly complex sugar density. We roast deep into the second crack, caramelising the sugars to their absolute limit without losing the dark, structural black-currant spine that anchors every shot of espresso.`,
    farm: 'Finca Las Flores',
    harvest: 'Sep - Nov 2025'
  },
  {
    id: 'golden-hour',
    name: 'GOLDEN HOUR',
    price: 21.00,
    badge: 'LIMITED RELEASE',
    origin: 'Cerrado Mineiro, Brazil',
    description: 'Sun-drenched beans displaying floral honey aromas, roasted almonds, and a clean lemon-verbena finish.',
    process: 'Pulped Natural',
    elevation: '1,150m',
    bagColor: '#F5E6C8', // Cream
    labelColor: '#D4652A', // Orange
    patternStyle: 'map',
    flavorNotes: ['Jasmine Floral', 'Roasted Almond', 'Lemon Verbena', 'Honeycomb'],
    tasteProfile: {
      acid: 65,
      sweet: 85,
      fruit: 75,
      spice: 35,
      roast: 30,
      floral: 85,
      earth: 25,
      body: 50
    },
    narrative: `Grown under the boundless sun of Brazil's Cerrado plateau, Golden Hour represents the joyful soul of light-roast brilliance. Using the 'pulped natural' technique, the coffee cherry skin is removed, but the sticky sweet mucilage is left to dry slowly on raised tables, infusing each seed with deep honey and dry-nut complexity. Sweet, sparkling, and deeply aromatherapeutic.`,
    farm: 'Fazenda Santa Maria',
    harvest: 'Jul - Sep 2025'
  },
  {
    id: 'vintage-rebel',
    name: 'VINTAGE REBEL',
    price: 17.50,
    badge: 'DIRECT TRADE',
    origin: 'Aceh, Sumatra',
    description: 'An untamed wilderness of wild forest cedar, wet loam, wet-hulled dark cacao, and spiced dark plum.',
    process: 'Giling Basah',
    elevation: '1,400m',
    bagColor: '#C9A227', // Gold
    labelColor: '#2B1810',
    patternStyle: 'newsprint',
    flavorNotes: ['Forest Cedar', 'Spiced Plum', 'Volcanic Soil', 'Dark Cacao'],
    tasteProfile: {
      acid: 40,
      sweet: 60,
      fruit: 65,
      spice: 90,
      roast: 75,
      floral: 30,
      earth: 85,
      body: 80
    },
    narrative: `Sumatra's ancient soil brings an earthiness that cannot be simulated anywhere else on earth. Grounded in the wet-hull ('Giling Basah') tradition of Aceh, Vintage Rebel undergoes partial drying on open concrete tiles surrounded by spice trees. This wild setting infuses the humid beans with notes of wild cedar, cardamom, and heavy plum.`,
    farm: 'Ketiara Women’s Co-op',
    harvest: 'Aug - Oct 2025'
  },
  {
    id: 'sacred-earth',
    name: 'SACRED EARTH',
    price: 22.00,
    badge: 'EXPERIMENTAL',
    origin: 'Chanchamayo, Peru',
    description: 'Rich volcanic minerals combined with sweet ceremonial cocoa nibs and deep sun-dried sour cherry.',
    process: 'Double Fermented',
    elevation: '1,900m',
    bagColor: '#3F4E3F', // Forest green
    labelColor: '#F5E6C8',
    patternStyle: 'parchment',
    flavorNotes: ['Cocoa Nibs', 'Sour Cherry', 'Tobacco Leaf', 'Walnut'],
    tasteProfile: {
      acid: 55,
      sweet: 75,
      fruit: 80,
      spice: 60,
      roast: 60,
      floral: 50,
      earth: 80,
      body: 75
    },
    narrative: `In Peru's moist high altitudes, our Sacred Earth coffee represents the double-fermented future of sustainable roasting. Fermented wet with wild mountain yeast starters for 90 hours, then dried under solar tunnels, the beans develop a crisp sour cherry element that elegantly offsets dense cocoa and pipe tobacco aromas.`,
    farm: 'Finca El Shaddai',
    harvest: 'May - Jul 2025'
  },
  {
    id: 'neon-barista',
    name: 'NEON BARISTA',
    price: 24.50,
    badge: 'SPECIALTY GRADE',
    origin: 'Tarrazu, Costa Rica',
    description: 'Exploding with caramelized fresh yellow peach, sweet cardamom pods, and a floral bergamot tea mist finish.',
    process: 'Honey White Lab',
    elevation: '1,750m',
    bagColor: '#D4652A',
    labelColor: '#2B1810',
    patternStyle: 'vellum',
    flavorNotes: ['Yellow Peach', 'Cardamom', 'Bergamot Tea', 'Cane Sugar'],
    tasteProfile: {
      acid: 90,
      sweet: 90,
      fruit: 95,
      spice: 45,
      roast: 25,
      floral: 90,
      earth: 15,
      body: 40
    },
    narrative: `Costa Rica's Honey White Lab process preserves the pristine citrus acids of the Catuai variety. Fermentation is halted precisely at Brix 14, yielding an intensely clean, tea-like body of fresh peaches and spice mists. Super bright and immensely lively.`,
    farm: 'Los Santos Micromill',
    harvest: 'Jan - Mar 2026'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'rebellion-in-beans',
    title: 'THE REBELLION IN THE BEANS: HOW WE CHOOSE EXTRACTION SIZES',
    excerpt: 'Let the standard grinders rot. We break down why the perfect espresso extraction isn’t uniform, but a beautifully chaotic collage of particles.',
    content: `Walk into any sterile industrial coffee laboratory and they’ll show you laser diffraction charts. They want absolute uniformity. They want every grist of bean to measure exactly 350 microns. They want to turn coffee into a corporate math equation.

    We say: let them have their spreadsheets. We want the chaos.
    
    True extraction is a collage of flavor. When you grind coffee with a vintage roller or an intentionally unaligned flat burr, you create three distinct populations of particles:
    1. The Fines: Dust-like particles that dissolve immediately, delivering that explosive syrup body and dark, bitter oil majesty.
    2. The Midtones: The perfect crystalline spheres that brew exactly on time, delivering the core peach acidity and sugar.
    3. The Boulders: Jagged chunks that extract slowly, introducing clean wood cedar notes that prevent the cup from collapsing into sour mud.
    
    When these three elements stack, they collide in your mug like sound waves at a punk concert. It is maximalist flavor. To achieve this, don’t aim for flat extractions. Push your water temperature to 96°C, grind slightly rougher, and pull your shots with an expanding pressure profile. Set the dial to beautiful disharmony.`,
    category: 'EXTRACTION MINDSET',
    date: 'MAY 18, 2026',
    paperType: 'graph',
    coffeeStain: true,
    hasAnnotation: true,
    annotationText: 'Grind size 3.5 is a lie! Push for 4.2 overlay.',
    author: 'Chief Roaster Leon',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'ethiopia-diary',
    title: 'ETHIOPIAN DIARY: 14 DAYS OF WILD YEAST HUNTING IN GEDEO',
    excerpt: 'Sleeping under raised drying beds and collecting wild elderberry yeasts to spark our anaerobic fermentation. This is direct trade.',
    content: `The air in the Gedeo zone at 2 a.m. is freezing, sharp with the sweet, wine-like smell of fermenting pulp. We are here to sleep under the raised bamboo beds because that is where the magic lives.
    
    For generations, farmers here washed their beans, dried them, and shipped them away. But the soil in these hills holds ancient yeast cultivars that thrive on wild elderberries and jasmine buds. This trip, we brought laboratory sterile flasks, but ended up using traditional clay jars smeared inside with honeycomb.
    
    We harvested wild yeasts from the forest canopy, introduced them to our Satori heirloom cherries, and let them brew under the ground for three days. When we broke the seal, the aroma was so sweet it made the workers laugh. It smelled like raw berries, wild mint, and warm cider. That yeast strain is now flying back to our roastery on the hulls of the beans. It’s not just coffee; it’s an living organic migration.`,
    category: 'ORIGIN JETS',
    date: 'APRIL 30, 2026',
    paperType: 'lined',
    coffeeStain: false,
    hasAnnotation: true,
    annotationText: 'Sample batch #47 verified: 21% brightness gain!',
    author: 'Barista Maya',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'maximalist-credo',
    title: 'THE MAXIMALIST COFFEE CREDO: AGAINST THE BEIGE DICTATORSHIP',
    excerpt: 'Reject the monochrome minimal cafes of the world. Why your coffee deserves textures, heavy ornaments, loud music, and gold wax seals.',
    content: `Look around the modern city. Every cafe has the same concrete floor, the same light birchwood stools, and the same quiet, ambient elevator jazz. The baristas wear grey linen aprons and speak in hushed, clinical whispers. They act like they are dispensing medicine, not serving fire.
    
    This is the Beige Dictatorship. It is a slow, aesthetic suffocation.
    
    Coffee is a wild, colonial, historical wanderer. It was brewed in Bedouin tents with cardamom and heated sand. It was drunk in Parisian salons by loud philosophers writing manifestos. It was roasted in back-alley London dens over open charcoal, accompanied by political pamphlets and loud debate.
    
    Coffee is maximalist. Its chemistry is hundreds of volatile esters colliding. Its color is a rich oil black. Its container should have bold stamps, gold wax seals, dirty handwritten margins, and torn paper labels. We want heavy fonts, vintage postal marks, coffee rings on the countertop, and local heavy bass rattles coming from the speakers. We want to live with passion, and we want our caffeine to feel like an event, not a transaction.`,
    category: 'MANIFESTO',
    date: 'MARCH 12, 2026',
    paperType: 'kraft',
    coffeeStain: true,
    hasAnnotation: false,
    author: 'The Founders',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'roast-curve-sin',
    title: 'RHYTHM AND DECAY: THE HIDDEN SYMPHONY OF THE ROAST CURVE',
    excerpt: 'An investigation into thermodynamic air velocity and why we purposely drop the drum temp during the initial yellowing cycle.',
    content: `Between minutes four and six in the roaster drum, a silence falls over the beans. The green moisture has evaporated, and the structural cellulose gets soft and yellow.
    
    Most operators slam the burner, speeding toward first crack like drag racers.
    
    But we let it drop. By dipping the fire exactly 15% during this yellowing stage, we extend the 'Maillard' reaction phase. The amino acids and reducing sugars hold their embrace for an extra 90 seconds. This generates that deep, syrupy body that coats your tongue like melted velvet. It’s hard work, but the results speak in the cup: less carbon bitterness, and a beautiful, slow, sweet caramel decay that lingers for minutes after your last sip.`,
    category: 'THERMODYNAMICS',
    date: 'FEBRUARY 22, 2026',
    paperType: 'vellum',
    coffeeStain: false,
    hasAnnotation: true,
    annotationText: 'Temp drop profile checked with infrared sensors.',
    author: 'Leon',
    readTime: '3 min read',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=600'
  }
];
