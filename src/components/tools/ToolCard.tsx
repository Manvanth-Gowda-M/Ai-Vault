"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Star, TrendingUp, Eye } from "lucide-react";
import { formatNumber, getPricingColor, cn } from "@/lib/utils";
import type { AITool } from "@/types";

interface ToolCardProps {
  tool: AITool;
  index?: number;
  variant?: "default" | "compact" | "featured";
}

export default function ToolCard({ tool, index = 0, variant = "default" }: ToolCardProps) {
  const pricingColor = getPricingColor(tool.pricing);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, delay: index * 0.04 }}
      className="group h-full"
    >
      <Link href={`/tools/${tool.slug}`} className="block h-full">
        <div className={cn("pixel-card flex h-full flex-col p-5", variant === "featured" && "border-[#496d34]")}>
          <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(127,231,255,0.75),transparent)]" />
          <div className="flex items-start justify-between gap-3">
            <div className="grid h-14 w-14 place-items-center border border-[rgba(163,205,255,0.22)] bg-[linear-gradient(180deg,#20344a_0%,#101a28_100%)] text-lg font-bold text-[#7fe7ff] shadow-[0_12px_24px_rgba(0,0,0,0.22)]">
              {tool.name.charAt(0)}
            </div>
            <div className="flex flex-wrap justify-end gap-2">
              {tool.isNew ? <span className="pixel-tag">New</span> : null}
              {tool.isTrending ? (
                <span className="pixel-tag border-[rgba(255,212,122,0.3)] bg-[linear-gradient(180deg,rgba(57,38,16,0.94),rgba(23,16,9,0.98))] text-[#ffd47a]">
                  <TrendingUp className="h-3 w-3" />
                  Hot
                </span>
              ) : null}
            </div>
          </div>

          <div className="mt-4 flex-1">
            <p className="font-pixel text-[0.68rem] text-[#7fe7ff]">{tool.category}</p>
            <h3 className="mt-2 section-title text-lg">{tool.name}</h3>
            <p className="mt-3 text-sm leading-6 text-[#d8e7f8]/70 line-clamp-3">{tool.description}</p>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {tool.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="border border-[rgba(163,205,255,0.14)] bg-[rgba(15,24,36,0.82)] px-2 py-1 text-[0.68rem] text-[#dceaf9]"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between gap-3 border-t border-[rgba(163,205,255,0.12)] pt-4 text-sm">
            <div className="flex flex-wrap items-center gap-3">
              <span className={cn("border px-2 py-1 text-[0.68rem] font-semibold", pricingColor)}>{tool.pricing}</span>
              {tool.rating ? (
                <span className="flex items-center gap-1 text-[#ffd47a]">
                  <Star className="h-4 w-4 fill-current" />
                  {tool.rating}
                </span>
              ) : null}
            </div>
            {tool.views ? (
              <span className="flex items-center gap-1 text-[#d8e7f8]/58">
                <Eye className="h-4 w-4" />
                {formatNumber(tool.views)}
              </span>
            ) : null}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
