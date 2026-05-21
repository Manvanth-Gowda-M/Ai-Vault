"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, Eye, Copy, TrendingUp } from "lucide-react";
import { formatNumber } from "@/lib/utils";
import type { AIPrompt } from "@/types";

interface PromptCardProps {
  prompt: AIPrompt;
  index?: number;
}

export default function PromptCard({ prompt, index = 0 }: PromptCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, delay: index * 0.04 }}
      className="group h-full"
    >
      <Link href={`/prompts/${prompt.slug}`} className="block h-full">
        <div className="pixel-card flex h-full flex-col overflow-hidden">
          <div className="border-b border-[rgba(163,205,255,0.14)] bg-[linear-gradient(180deg,#1b2c40_0%,#0f1826_100%)] p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="font-pixel text-[0.68rem] text-[#7fe7ff]">{prompt.tool}</div>
                <h3 className="section-title mt-2 text-base line-clamp-2">{prompt.title}</h3>
              </div>
              {prompt.isTrending ? (
                <span className="pixel-tag border-[rgba(255,212,122,0.3)] bg-[linear-gradient(180deg,rgba(57,38,16,0.94),rgba(23,16,9,0.98))] text-[#ffd47a]">
                  <TrendingUp className="h-3 w-3" />
                  Hot
                </span>
              ) : null}
            </div>
          </div>

          <div className="flex-1 p-4">
            <div className="pixel-panel-muted min-h-32 p-3">
              <p className="line-clamp-4 font-mono text-xs leading-6 text-[#eef5ff]/72">{prompt.prompt}</p>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {prompt.tags.slice(0, 3).map((tag) => (
                <span key={tag} className="border border-[rgba(163,205,255,0.14)] bg-[rgba(15,24,36,0.82)] px-2 py-1 text-[0.68rem] text-[#dceaf9]">
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-auto flex items-center justify-between gap-3 border-t border-[rgba(163,205,255,0.12)] px-4 py-3 text-[#d8e7f8]/64">
            <div className="flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1"><Heart className="h-3.5 w-3.5" />{formatNumber(prompt.likes || 0)}</span>
              <span className="flex items-center gap-1"><Eye className="h-3.5 w-3.5" />{formatNumber(prompt.views || 0)}</span>
            </div>
            <span className="flex items-center gap-1 text-xs"><Copy className="h-3.5 w-3.5" />{formatNumber(prompt.copies || 0)}</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
