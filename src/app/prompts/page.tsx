"use client";

import { useState, useMemo } from "react";
import { Search, X } from "lucide-react";
import { prompts } from "@/lib/data";
import PromptCard from "@/components/prompts/PromptCard";
import PageHero from "@/components/theme/PageHero";
import { cn } from "@/lib/utils";

const toolOptions = ["All", ...Array.from(new Set(prompts.map((p) => p.tool)))];
const styleOptions = ["All", ...Array.from(new Set(prompts.map((p) => p.style).filter(Boolean)))];

export default function PromptsPage() {
  const [search, setSearch] = useState("");
  const [selectedTool, setSelectedTool] = useState("All");
  const [selectedStyle, setSelectedStyle] = useState("All");
  const [showTrending, setShowTrending] = useState(false);

  const filtered = useMemo(() => {
    let result = [...prompts];

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.prompt.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    if (selectedTool !== "All") result = result.filter((p) => p.tool === selectedTool);
    if (selectedStyle !== "All") result = result.filter((p) => p.style === selectedStyle);
    if (showTrending) result = result.filter((p) => p.isTrending);

    return result;
  }, [search, selectedTool, selectedStyle, showTrending]);

  return (
    <div className="page-shell">
      <div className="page-inner space-y-8">
        <PageHero
          eyebrow="Prompt Library"
          title="Scrolls, Seeds, And Crafted Outputs"
          description="Curated prompts for image, chat, and multimodal tools, all rebuilt with a blocky archive aesthetic."
        />

        <div className="pixel-panel-muted relative p-4">
          <Search className="pointer-events-none absolute left-7 top-1/2 h-4 w-4 -translate-y-1/2 text-[#cfe0ae]/55" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search prompts..."
            className="pixel-input pl-10 pr-10 py-3"
            aria-label="Search prompts"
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

        <div className="grid gap-4 lg:grid-cols-3">
          <div className="pixel-panel p-4">
            <p className="font-pixel text-xs text-[#99ddcb]">Tool Filter</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {toolOptions.map((tool) => (
                <button
                  key={tool}
                  onClick={() => setSelectedTool(tool)}
                  className={cn(
                    "font-pixel border-2 px-3 py-2 text-[0.68rem]",
                    selectedTool === tool
                      ? "border-[#355427] bg-[#a0d062] text-[#13200d]"
                      : "border-[#355427] bg-[#1f2d18] text-[#edf5d8]"
                  )}
                >
                  {tool}
                </button>
              ))}
            </div>
          </div>

          <div className="pixel-panel p-4">
            <p className="font-pixel text-xs text-[#f0c26d]">Style Filter</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {styleOptions.map((style) => (
                <button
                  key={style}
                  onClick={() => setSelectedStyle(style ?? "All")}
                  className={cn(
                    "font-pixel border-2 px-3 py-2 text-[0.68rem]",
                    selectedStyle === style
                      ? "border-[#7a571f] bg-[#e2a35c] text-[#231607]"
                      : "border-[#355427] bg-[#1f2d18] text-[#edf5d8]"
                  )}
                >
                  {style}
                </button>
              ))}
            </div>
          </div>

          <div className="pixel-panel p-4">
            <p className="font-pixel text-xs text-[#b8e07a]">Special Mode</p>
            <div className="mt-3">
              <button
                onClick={() => setShowTrending(!showTrending)}
                className={cn(
                  "font-pixel border-2 px-3 py-2 text-[0.68rem]",
                  showTrending
                    ? "border-[#7a571f] bg-[#e2a35c] text-[#231607]"
                    : "border-[#355427] bg-[#1f2d18] text-[#edf5d8]"
                )}
              >
                Trending Only
              </button>
            </div>
          </div>
        </div>

        <div className="font-pixel text-xs text-[#dce7bf]/70">
          {filtered.length} prompt{filtered.length !== 1 ? "s" : ""} found
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((prompt, index) => (
              <PromptCard key={prompt.id} prompt={prompt} index={index} />
            ))}
          </div>
        ) : (
          <div className="pixel-panel p-10 text-center">
            <p className="section-title text-xl">No Prompts Found</p>
            <p className="page-copy mt-3">Try another tool, style, or keyword.</p>
          </div>
        )}
      </div>
    </div>
  );
}
