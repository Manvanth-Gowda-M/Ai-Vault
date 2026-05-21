"use client";

import { useState, useMemo } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { tools, categories } from "@/lib/data";
import ToolCard from "@/components/tools/ToolCard";
import PageHero from "@/components/theme/PageHero";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const pricingOptions = ["All", "Free", "Freemium", "Paid", "Open Source"];
const sortOptions = [
  { label: "Most Popular", value: "popular" },
  { label: "Highest Rated", value: "rating" },
  { label: "Newest", value: "newest" },
  { label: "Most Views", value: "views" },
];

export default function ToolsPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedPricing, setSelectedPricing] = useState("All");
  const [sortBy, setSortBy] = useState("popular");
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let result = [...tools];

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    }

    if (selectedCategory !== "All") {
      result = result.filter((t) => t.categories.some((c) => c === selectedCategory));
    }

    if (selectedPricing !== "All") {
      result = result.filter((t) => t.pricing === selectedPricing);
    }

    result.sort((a, b) => {
      if (sortBy === "popular") return (b.upvotes ?? 0) - (a.upvotes ?? 0);
      if (sortBy === "rating") return (b.rating ?? 0) - (a.rating ?? 0);
      if (sortBy === "newest") return new Date(b.launchedAt ?? 0).getTime() - new Date(a.launchedAt ?? 0).getTime();
      if (sortBy === "views") return (b.views ?? 0) - (a.views ?? 0);
      return 0;
    });

    return result;
  }, [search, selectedCategory, selectedPricing, sortBy]);

  const allCategories = ["All", ...categories.map((c) => c.name)];

  return (
    <div className="page-shell">
      <div className="page-inner space-y-8">
        <PageHero
          eyebrow="Tool District"
          title="Break Every Useful AI Block"
          description={`${tools.length}+ AI tools stacked into one searchable vault with Minecraft-style filters, chips, and cards.`}
        />

        <div className="pixel-panel-muted grid gap-4 p-4 lg:grid-cols-[1fr_auto]">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#cfe0ae]/55" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tools..."
              className="pixel-input pl-10 pr-10 py-3"
              aria-label="Search tools"
            />
            {search ? (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#d9e4bf]/65"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            ) : null}
          </div>

          <div className="grid gap-3 sm:grid-cols-[190px_auto]">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="pixel-select px-3 py-3 text-sm"
              aria-label="Sort tools"
            >
              {sortOptions.map((o) => (
                <option key={o.value} value={o.value} className="bg-[#182113]">
                  {o.label}
                </option>
              ))}
            </select>

            <Button
              variant="outline"
              size="default"
              onClick={() => setShowFilters(!showFilters)}
              className={cn(showFilters && "border-[#9ac957]")}
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </Button>
          </div>
        </div>

        {showFilters ? (
          <div className="pixel-panel p-4">
            <p className="font-pixel text-xs text-[#a8d76c]">Pricing Filter</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {pricingOptions.map((p) => (
                <button
                  key={p}
                  onClick={() => setSelectedPricing(p)}
                  className={cn(
                    "font-pixel border-2 px-3 py-2 text-[0.68rem]",
                    selectedPricing === p
                      ? "border-[#355427] bg-[#a0d062] text-[#13200d]"
                      : "border-[#355427] bg-[#1f2d18] text-[#edf5d8]"
                  )}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        ) : null}

        <div className="pixel-panel-muted p-4">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {allCategories.map((cat) => (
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

        <div className="font-pixel text-xs text-[#dce7bf]/70">
          {filtered.length} tool{filtered.length !== 1 ? "s" : ""} found
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((tool, index) => (
              <ToolCard key={tool.id} tool={tool} index={index} />
            ))}
          </div>
        ) : (
          <div className="pixel-panel p-10 text-center">
            <p className="section-title text-xl">No Tools Found</p>
            <p className="page-copy mt-3">Try a different biome, tag, or search term.</p>
          </div>
        )}
      </div>
    </div>
  );
}
