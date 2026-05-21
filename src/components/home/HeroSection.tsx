"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Search, Sparkles, ArrowRight, ScrollText, Blocks, Diamond, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

const suggestions = [
  "image generation",
  "coding ai",
  "video ai",
  "chatbots",
  "prompt engineering",
  "voice ai",
];

const stats = [
  { value: "500+", label: "Curated Tools" },
  { value: "10K+", label: "Prompt Recipes" },
  { value: "50+", label: "Discovery Biomes" },
  { value: "24/7", label: "Realtime Signals" },
];

export default function HeroSection() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query)}`);
    }
  };

  return (
    <section className="page-shell pb-0">
      <div className="page-inner">
        <div className="pixel-panel relative overflow-hidden px-6 py-10 sm:px-10 sm:py-14">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(127,231,255,0.8),transparent)]" />
          <div className="pointer-events-none absolute right-[-10%] top-[-10%] h-72 w-72 border border-[rgba(127,231,255,0.1)] bg-[radial-gradient(circle,rgba(127,231,255,0.18),transparent_62%)]" />
          <div className="grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="pixel-tag mb-5 w-fit"
              >
                <Sparkles className="h-3.5 w-3.5" />
                Crafted For Premium AI Discovery
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 }}
                className="page-title max-w-4xl"
              >
                A Luxurious Minecraft-Inspired AI Vault
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="page-copy mt-5 max-w-2xl text-base sm:text-lg"
              >
                Not a meme skin. A polished world built from obsidian, diamond, glass, and sky:
                premium cards, cleaner depth, stronger hierarchy, and a more serious Minecraft
                atmosphere across the full product.
              </motion.p>

              <motion.form
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.22 }}
                onSubmit={handleSearch}
                className="pixel-panel-muted mt-8 flex flex-col gap-3 p-3 sm:flex-row sm:items-center"
              >
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#cfe0ae]/55" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search the vault..."
                    className="pixel-input pl-10 pr-4 py-3"
                    aria-label="Search AI tools and prompts"
                  />
                </div>
                <Button type="submit" variant="glow" size="lg">
                  Search Realm
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </motion.form>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.28 }}
                className="mt-4 flex flex-wrap gap-2"
              >
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => {
                      setQuery(suggestion);
                      router.push(`/search?q=${encodeURIComponent(suggestion)}`);
                    }}
                    className="font-pixel border border-[rgba(163,205,255,0.16)] bg-[rgba(13,22,35,0.78)] px-3 py-2 text-[0.68rem] text-[#eef5ff] hover:border-[#7fe7ff]"
                  >
                    {suggestion}
                  </button>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.34 }}
                className="mt-8 flex flex-wrap gap-3"
              >
                <Button variant="glow" size="lg" asChild>
                  <a href="/tools">
                    <Blocks className="h-4 w-4" />
                    Explore Tools
                  </a>
                </Button>
                <Button variant="glass" size="lg" asChild>
                  <a href="/prompts">
                    <ScrollText className="h-4 w-4" />
                    Browse Prompts
                  </a>
                </Button>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="pixel-panel-muted pixel-stars p-5"
            >
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <div className="font-pixel text-xs text-[#7fe7ff]">Vault Status</div>
                  <div className="mt-1 text-sm text-[#d8e7f8]/72">Premium discovery dashboard</div>
                </div>
                <div className="pixel-tag border-[rgba(93,242,180,0.28)] bg-[linear-gradient(180deg,rgba(11,34,31,0.94),rgba(7,18,18,0.98))] text-[#aaf8dd]">
                  <Shield className="h-3 w-3" />
                  Curated
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {stats.map((stat, index) => (
                  <div key={stat.label} className="pixel-card px-4 py-5">
                    <div className="flex items-center justify-between">
                      <div className="font-pixel text-lg text-[#f7fbff]">{stat.value}</div>
                      <Diamond className="h-4 w-4 text-[#7fe7ff]" />
                    </div>
                    <div className="mt-2 text-sm text-[#d8e7f8]/68">{stat.label}</div>
                    <div className="mt-3 h-2 bg-[#142232]">
                      <div
                        className="h-full bg-gradient-to-r from-[#47b8ff] via-[#7fe7ff] to-[#5df2b4]"
                        style={{ width: `${70 + index * 8}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
