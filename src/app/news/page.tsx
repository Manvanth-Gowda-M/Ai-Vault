"use client";

import { useState, useMemo } from "react";
import { Search, X } from "lucide-react";
import { news } from "@/lib/data";
import NewsCard from "@/components/news/NewsCard";
import PageHero from "@/components/theme/PageHero";
import { cn } from "@/lib/utils";

const categoryOptions = ["All", ...Array.from(new Set(news.map((n) => n.category)))];

export default function NewsPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filtered = useMemo(() => {
    let result = [...news].sort(
      (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (n) =>
          n.title.toLowerCase().includes(q) ||
          n.excerpt.toLowerCase().includes(q) ||
          n.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    if (selectedCategory !== "All") result = result.filter((n) => n.category === selectedCategory);
    return result;
  }, [search, selectedCategory]);

  const featured = news.find((n) => n.isFeatured);

  return (
    <div className="page-shell">
      <div className="page-inner space-y-8">
        <PageHero
          eyebrow="Beacon Feed"
          title="Watch The Latest AI Signals"
          description="Platform launches, comparisons, and analysis presented like a notice board inside the vault."
        />

        {featured ? (
          <a href={`/news/${featured.slug}`} className="block">
            <div className="pixel-panel grid gap-4 p-6 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <div className="pixel-tag mb-4 w-fit">Featured Story</div>
                <h2 className="section-title text-2xl sm:text-3xl">{featured.title}</h2>
                <p className="page-copy mt-4 max-w-2xl">{featured.excerpt}</p>
              </div>
              <div className="pixel-panel-muted flex flex-col justify-center p-5">
                <div className="font-pixel text-xs text-[#99ddcb]">{featured.category}</div>
                <div className="mt-3 text-sm text-[#d6e2bc]/72">{featured.author}</div>
                <div className="mt-2 text-sm text-[#d6e2bc]/72">
                  {new Date(featured.publishedAt).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </div>
              </div>
            </div>
          </a>
        ) : null}

        <div className="pixel-panel-muted relative p-4">
          <Search className="pointer-events-none absolute left-7 top-1/2 h-4 w-4 -translate-y-1/2 text-[#cfe0ae]/55" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search articles..."
            className="pixel-input pl-10 pr-10 py-3"
            aria-label="Search news"
          />
          {search ? (
            <button
              onClick={() => setSearch("")}
              className="absolute right-7 top-1/2 -translate-y-1/2 text-[#d9e4bf]/65"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          ) : null}
        </div>

        <div className="pixel-panel-muted p-4">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categoryOptions.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "font-pixel whitespace-nowrap border-2 px-3 py-2 text-[0.68rem]",
                  selectedCategory === cat
                    ? "border-[#355427] bg-[#a0d062] text-[#13200d]"
                    : "border-[#355427] bg-[#1f2d18] text-[#edf5d8]"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((article, index) => (
              <NewsCard key={article.id} article={article} index={index} />
            ))}
          </div>
        ) : (
          <div className="pixel-panel p-10 text-center">
            <p className="section-title text-xl">No Articles Found</p>
            <p className="page-copy mt-3">Try another keyword or category.</p>
          </div>
        )}
      </div>
    </div>
  );
}
