import { FlavourWheel } from "../components/FlavourWheel";
import { useApp } from "../context/AppContext";
import { PRODUCTS } from "../data";
import { EstateBag } from "../components/EstateBag";

export function ProductDetail() {
  const { activeProductId, setPlace, setCurrentPage } = useApp();
  const product = PRODUCTS.find((e) => e.id === activeProductId) || PRODUCTS[0];
  return (
    <div className="bg-[#FAF4E8] text-[#2B1810] min-h-screen pb-20 relative overflow-hidden">
      {/* Enormous typography title stretching viewport width */}
      <div className="bg-[#2B1810] text-[#F5E6C8] py-8 text-center border-b-4 border-[#D4652A] shadow-lg relative select-none">
        <h1 className="font-slab text-4xl sm:text-6xl md:text-8xl tracking-tight uppercase leading-none px-4 distressed-white-shadow">
          {product.name}
        </h1>
        <div className="absolute bottom-1 right-8 font-mono text-[10px] tracking-widest text-[#C9A227]">
          [ ORIGIN: {product.origin.toUpperCase()} ]
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-6 min-w-0">
          <EstateBag estate={product} />
        </div>
        <section className="lg:col-span-6 space-y-5 self-center">
          <p className="font-mono text-sm uppercase tracking-widest">
            {product.origin} area / Zambia
          </p>
          <h2 className="font-slab text-3xl">{product.description}</h2>
          <p className="font-serif text-lg leading-relaxed">{product.narrative}</p>
          {product.elevation && (
            <div className="bg-kraft-paper p-5 border-y border-dashed border-espresso-grind">
              <h3 className="font-oswald tracking-wider uppercase mb-3">Estate guide · 2020</h3>
              <p>Elevation: {product.elevation}</p>
              <p>Varieties include: {product.variety}</p>
              <p>Processing: {product.process}</p>
              <p>Harvest window: May to September</p>
            </div>
          )}
          <a href={product.source.url} className="underline block text-sm">
            Source: {product.source.name} ↗
          </a>
          {product.id === "mubuyu" && (
            <p className="text-sm">
              Munali Coffee lists{" "}
              <a className="underline" href="https://www.munalicoffee.com/contact/">
                16.035564° S, 28.082106° E
              </a>{" "}
              as its GPS reference. The map marks the nearby pass.
            </p>
          )}
          {product.id === "kateshi" && (
            <p className="text-sm">
              <a className="underline" href="https://taxusstreetcoffee.com/kateshi/">
                Taxus Street Coffee
              </a>{" "}
              gives 10.0149° S, 31.2494° E for its Kateshi coffee. The map marks Kasama for context.
            </p>
          )}
          <div className="flex flex-wrap gap-4 font-oswald uppercase">
            <button
              className="bg-espresso-grind text-white py-3 px-5 cursor-pointer"
              onClick={() => {
                setPlace(product.place);
                setCurrentPage("about");
              }}
            >
              Locate this area ↗
            </button>
            <button
              className="border-2 border-espresso-grind py-3 px-5 cursor-pointer"
              onClick={() => setCurrentPage("estates")}
            >
              All estates
            </button>
          </div>
        </section>
      </div>
      <FlavourWheel id={product.id} key={product.id} />
    </div>
  );
}
