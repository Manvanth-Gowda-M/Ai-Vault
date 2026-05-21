"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import NewsCard from "@/components/news/NewsCard";
import SectionHeading from "@/components/theme/SectionHeading";
import type { NewsArticle } from "@/types";

interface NewsSectionProps {
  articles: NewsArticle[];
}

export default function NewsSection({ articles }: NewsSectionProps) {
  return (
    <section className="page-shell pt-8">
      <div className="page-inner space-y-8">
        <SectionHeading
          eyebrow="Beacon Feed"
          title="Signals From The AI Skyline"
          description="Recent launches, analysis, and platform moves, styled like a proper in-world bulletin board."
          action={
            <Button variant="outline" asChild className="hidden sm:inline-flex">
              <Link href="/news">
                All Articles
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          }
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article, index) => (
            <NewsCard key={article.id} article={article} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
