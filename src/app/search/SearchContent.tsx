"use client";

import { useState, useEffect, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Search, X, Zap, ScrollText, Newspaper, Grid3X3 } from "lucide-react";
import { searchAll } from "@/lib/search";
import ToolCard from "@/components/tools/ToolCard";
import PromptCard from "@/components/prompts/PromptCard";
import NewsCard from "@/components/news/NewsCard";
import PageHero from "@/components/theme/PageHero";
import { cn } from "@/lib/utils";
import type { SearchResults } from "@/lib/search";

type Tab = "all" | "tools" | "prompts" | "news";

export default function SearchContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialQuery = searchParams.get("q") ?? "";

  const [query, setQuery] = useState(initialQuery);
  const [activeTab, setActiveTab] = useState<Tab>("all");

  const results: SearchResults = useMemo(() => searchAll(query), [query]);

  useEffect(() => {
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    router.replace(`/search${query ? `?${params.toString()}` : ""}`, { scroll: false });
  }, [query, router]);

  const tabs: { id: Tab; label: string; icon: React.ElementType; count: number }[] = [
    { id: "all", label: "All", icon: Grid3X3, count: results.total },
    { id: "tools", label: "Tools", icon: Zap, count: results.tools.length },
    { id: "prompts", label: "Prompts", icon: ScrollText, count: results.prompts.length },
    { id: "news", label: "News", icon: Newspaper, count: results.news.length },
  ];

  return (
    <div className="page-shell">
      <div className="page-inner space-y-8">
        <PageHero
          eyebrow="Search Realm"
          title="Dig Through Every Corner Of The Vault"
          description="Unified cross-search for tools, prompts, and news."
        />

        <div className="pixel-panel-muted relative p-4">
          <Search className="pointer-events-none absolute left-7 top-1/2 h-4 w-4 -translate-y-1/2 text-[#cfe0ae]/55" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search AI tools, prompts, news..."
            className="pixel-input pl-10 pr-10 py-3"
            autoFocus
            aria-label="Search"
          />
          {query ? (
            <button
              onClick={() => setQuery("")}
              className="absolute right-7 top-1/2 -translate-y-1/2 text-[#d9e4bf]/65"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          ) : null}
        </div>

        {query ? (
          <div className="font-pixel text-xs text-[#dce7bf]/70">
            {results.total > 0 ? `${results.total} results for "${query}"` : `No results for "${query}"`}
          </div>
        ) : null}

        {query && results.total > 0 ? (
          <div className="pixel-panel-muted flex flex-wrap gap-2 p-3">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "font-pixel flex items-center gap-2 border-2 px-3 py-2 text-[0.68rem]",
                  activeTab === tab.id
                    ? "border-[#355427] bg-[#a0d062] text-[#13200d]"
                    : "border-[#355427] bg-[#1f2d18] text-[#edf5d8]"
                )}
              >
                <tab.icon className="h-4 w-4" />
                {tab.label}
                <span>{tab.count}</span>
              </button>
            ))}
          </div>
        ) : null}

        {!query ? (
          <div className="pixel-panel p-10 text-center">
            <p className="section-title text-xl">Start Searching</p>
            <p className="page-copy mt-3">Look across tool blocks, prompt scrolls, and news signals.</p>
          </div>
        ) : null}

        {query && results.total === 0 ? (
          <div className="pixel-panel p-10 text-center">
            <p className="section-title text-xl">No Results Found</p>
            <p className="page-copy mt-3">Try another keyword or shorter phrase.</p>
          </div>
        ) : null}

        {query && results.total > 0 ? (
          <div className="space-y-10">
            {(activeTab === "all" || activeTab === "tools") && results.tools.length > 0 ? (
              <section className="space-y-5">
                {activeTab === "all" ? <div className="font-pixel text-xs text-[#a8d76c]">Tools</div> : null}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {results.tools.map((tool, i) => (
                    <ToolCard key={tool.id} tool={tool} index={i} />
                  ))}
                </div>
              </section>
            ) : null}

            {(activeTab === "all" || activeTab === "prompts") && results.prompts.length > 0 ? (
              <section className="space-y-5">
                {activeTab === "all" ? <div className="font-pixel text-xs text-[#99ddcb]">Prompts</div> : null}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {results.prompts.map((prompt, i) => (
                    <PromptCard key={prompt.id} prompt={prompt} index={i} />
                  ))}
                </div>
              </section>
            ) : null}

            {(activeTab === "all" || activeTab === "news") && results.news.length > 0 ? (
              <section className="space-y-5">
                {activeTab === "all" ? <div className="font-pixel text-xs text-[#f0c26d]">News</div> : null}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {results.news.map((article, i) => (
                    <NewsCard key={article.id} article={article} index={i} />
                  ))}
                </div>
              </section>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );
}
