import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { BLOG_POSTS } from "../data";
import { BlogPost } from "../types";
import { Pin, ArrowLeft, Coffee, Calendar, User } from "lucide-react";

export const Journal: React.FC = () => {
  const { selectedPost, setSelectedPost } = useApp();
  const [activeCategory, setActiveCategory] = useState<string>("ALL");

  const categories = ["ALL", ...new Set(BLOG_POSTS.map((post) => post.category))];

  const filteredPosts = BLOG_POSTS.filter((post) => {
    if (activeCategory === "ALL") return true;
    return post.category === activeCategory;
  });

  const featuredPost = BLOG_POSTS[0];

  return (
    <div
      className="bg-[#FAF4E8] text-[#2B1810] min-h-screen pb-20 pt-8 px-4 md:px-8 relative overflow-hidden"
      style={{
        backgroundImage:
          "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' %3E%3Crect width='16' height='16' fill='none'/%3E%3Ccircle cx='8' cy='8' r='1' fill='rgba(43,24,16,0.03)'/%3E%3C/svg%3E\")",
      }}
    >
      {/* Immersive Detail Read View */}
      {selectedPost ? (
        <div className="max-w-3xl mx-auto bg-kraft-paper border-4 border-[#2B1810] p-6 md:p-10 shadow-2xl relative rotate-[0.5deg] animate-fade-in">
          {/* Postmark stamp overlay */}
          <div className="hidden md:flex absolute top-4 right-8 w-24 h-24 border-3 border-dashed border-[#D4652A]/40 rounded-full items-center justify-center pointer-events-none rotate-12">
            <span className="text-[7px] font-mono text-[#D4652A]/60 font-bold text-center">
              ZCOFFE
            </span>
          </div>

          <button
            onClick={() => setSelectedPost(null)}
            className="flex items-center space-x-1.5 font-oswald text-xs tracking-widest font-bold border-2 border-[#2B1810] px-4 py-2 hover:bg-[#2B1810] hover:text-[#FAF4E8] transition-colors bg-white rounded-sm mb-8"
          >
            <ArrowLeft size={14} />
            <span>RETURN TO BULLETIN BOARD</span>
          </button>

          <article className="space-y-6">
            <div className="space-y-2 border-b-2 border-dashed border-[#2B1810]/30 pb-4">
              <span className="bg-[#D4652A] text-white text-[10px] font-mono font-bold px-3 py-1 uppercase rounded-sm inline-block">
                {selectedPost.category}
              </span>
              <h1 className="font-slab text-2xl sm:text-4xl text-[#2B1810] leading-tight">
                {selectedPost.title}
              </h1>
              <div className="flex items-center space-x-4 font-mono text-[11px] text-[#2B1810]/60">
                <span className="flex items-center space-x-1">
                  <User size={12} />
                  <span>{selectedPost.author}</span>
                </span>
                <span>•</span>
                <span className="flex items-center space-x-1">
                  <Calendar size={12} />
                  <span>{selectedPost.date}</span>
                </span>
              </div>
            </div>

            {/* Main Picture block */}
            <div className="border border-[#2B1810]/30 p-2 bg-white rounded">
              <img
                src={selectedPost.image}
                alt="Coffee journal illustration"
                referrerPolicy="no-referrer"
                className="w-full h-64 object-cover filter brightness-95 contrast-125 saturate-50"
              />
            </div>

            <div className="font-serif text-sm leading-relaxed text-[#2B1815] space-y-4 whitespace-pre-line">
              {selectedPost.content}
            </div>
            <a className="credit underline block text-sm" href={selectedPost.source.url}>
              Source: {selectedPost.source.name} ↗
            </a>
          </article>
        </div>
      ) : (
        /* Standard Board layout */
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center relative py-6 border-b-4 border-[#2B1810]">
            <span className="font-marker text-[#D4652A] text-xl block rotate-[-1deg]">
              THE LOCAL POST:
            </span>
            <h1 className="font-slab text-4xl sm:text-6xl tracking-tight text-[#2B1810] leading-none distressed-white-shadow uppercase">
              ZAMBIAN COFFEE JOURNAL
            </h1>
            <p className="font-serif text-sm italic text-[#2B1810]/70 mt-2 max-w-xl mx-auto">
              Stories from the field, with links to the records behind them.
            </p>
          </div>

          {/* Stitch-bordered Category Patches */}
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((cat) => {
              const isSel = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 font-oswald text-xs tracking-widest uppercase font-bold relative border-2 border-dashed ${
                    isSel
                      ? "bg-[#2B1810] text-[#F5E6C8] border-[#2B1810] scale-105"
                      : "bg-white text-[#2B1810] border-[#2B1810]/40 hover:border-[#2B1810] hover:bg-[#FAF4E8]"
                  } transition-all duration-150 rotate-[-1deg]`}
                  style={{
                    // Creates an authentic stitched visual border outline
                    outline: "1.5px dashed rgba(43,24,16,0.35)",
                    outlineOffset: "-4px",
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* BOARD PINNED POSTS GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {filteredPosts.map((post, i) => {
              // Texture mapper
              const cellTex =
                post.paperType === "kraft"
                  ? "bg-kraft-paper"
                  : post.paperType === "graph"
                    ? "bg-graph-paper"
                    : post.paperType === "lined"
                      ? "bg-lined-paper"
                      : "bg-vellum-paper";

              // Alternate rotation degrees slightly simulating physical board layers
              const rotDeg = (i % 2 === 0 ? -1.5 : 1.5) + (i % 3 === 0 ? 0.5 : -0.5);

              return (
                <div
                  key={post.id}
                  role="button"
                  tabIndex={0}
                  aria-label={post.title}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      event.currentTarget.click();
                    }
                  }}
                  onClick={() => {
                    setSelectedPost(post);
                    window.scrollTo(0, 0);
                  }}
                  className={`${cellTex} ${post.coffeeStain ? "bg-coffee-rings" : ""} border-2 border-[#2B1810] p-6 pb-10 shadow-lg relative cursor-pointer select-none md:hover:scale-103 duration-300 transform`}
                  style={{
                    transform: `rotate(${rotDeg}deg)`,
                  }}
                >
                  {/* Decorative Steel Push Pin Vector on upper cards */}
                  <div className="absolute top-[-10px] left-1/2 -translate-x-1/2 text-red-700 animate-perpetual-2 pointer-events-none z-10 w-6 h-6 flex items-center justify-center">
                    <Pin size={24} className="fill-red-800 text-slate-400 rotate-12" />
                  </div>

                  {/* Stitched Fabric patch label Category */}
                  <span
                    className="bg-[#D4652A] text-white px-3 py-1 border border-dashed border-white font-mono text-[9px] tracking-widest font-black uppercase inline-block rotate-[-2deg]"
                    style={{
                      outline: "1px dashed #2B1810",
                      outlineOffset: "-2px",
                    }}
                  >
                    {post.category}
                  </span>

                  {/* Annotations handwritings if matching */}
                  {post.hasAnnotation && post.annotationText && (
                    <div className="absolute bottom-2.5 right-4 pointer-events-none text-red-700 font-marker text-[11px] rotate-[-5deg] z-10 bg-amber-200/90 border border-amber-300 px-2 py-0.5 shadow-sm max-w-[120px]">
                      ☆ {post.annotationText}
                    </div>
                  )}

                  <div className="space-y-4 mt-6">
                    <h2 className="font-slab text-xl sm:text-2xl leading-none text-[#2B1810] border-b border-[#2B1810]/15 pb-2">
                      {post.title}
                    </h2>

                    <p className="font-serif text-xs text-[#2B1810]/85 italic line-clamp-3 leading-relaxed">
                      "{post.excerpt}"
                    </p>

                    <div className="flex justify-between items-baseline font-mono text-[10px] text-[#2B1810]/50 pt-2 border-t border-dashed border-[#2B1810]/30">
                      <span>{post.date}</span>
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
