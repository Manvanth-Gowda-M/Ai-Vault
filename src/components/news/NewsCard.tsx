"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Clock, ArrowRight } from "lucide-react";
import { timeAgo } from "@/lib/utils";
import type { NewsArticle } from "@/types";

interface NewsCardProps {
  article: NewsArticle;
  index?: number;
  variant?: "default" | "featured";
}

const categoryColors: Record<string, string> = {
  News: "border-[rgba(127,231,255,0.28)] bg-[rgba(14,41,60,0.92)] text-[#9ceeff]",
  Guide: "border-[rgba(93,242,180,0.28)] bg-[rgba(11,40,31,0.92)] text-[#aaf8dd]",
  Roundup: "border-[rgba(177,162,255,0.28)] bg-[rgba(29,23,55,0.92)] text-[#d5cbff]",
  Analysis: "border-[rgba(255,212,122,0.28)] bg-[rgba(53,35,16,0.92)] text-[#ffe1a0]",
  Comparison: "border-[rgba(127,231,255,0.28)] bg-[rgba(11,36,45,0.92)] text-[#b8f2ff]",
  Tutorial: "border-[rgba(255,166,214,0.28)] bg-[rgba(54,22,46,0.92)] text-[#ffd3ec]",
};

export default function NewsCard({ article, index = 0 }: NewsCardProps) {
  const categoryColor = categoryColors[article.category] || "border-[#355427] bg-[#9ac957] text-[#13200d]";

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, delay: index * 0.04 }}
      className="group h-full"
    >
      <Link href={`/news/${article.slug}`} className="block h-full">
        <div className="pixel-card flex h-full flex-col overflow-hidden">
          <div className="border-b border-[rgba(163,205,255,0.14)] bg-[linear-gradient(180deg,#1a2a3c_0%,#0f1826_100%)] p-4">
            <span className={`font-pixel inline-flex border-2 px-2.5 py-1 text-[0.68rem] ${categoryColor}`}>
              {article.category}
            </span>
            <h3 className="section-title mt-4 text-lg leading-7 line-clamp-2">{article.title}</h3>
          </div>

          <div className="flex-1 p-4">
            <p className="line-clamp-3 text-sm leading-6 text-[#d8e7f8]/70">{article.excerpt}</p>
          </div>

          <div className="mt-auto flex items-center justify-between gap-3 border-t border-[rgba(163,205,255,0.12)] px-4 py-3 text-xs text-[#d8e7f8]/64">
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {timeAgo(article.publishedAt)}
            </span>
            <span className="flex items-center gap-1">
              Read
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
