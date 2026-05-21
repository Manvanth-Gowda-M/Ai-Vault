"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import ToolCard from "@/components/tools/ToolCard";
import PromptCard from "@/components/prompts/PromptCard";
import SectionHeading from "@/components/theme/SectionHeading";
import type { AITool, AIPrompt } from "@/types";

interface TrendingSectionProps {
  tools: AITool[];
  prompts: AIPrompt[];
}

export default function TrendingSection({ tools, prompts }: TrendingSectionProps) {
  return (
    <section className="page-shell pt-8">
      <div className="page-inner space-y-8">
        <SectionHeading
          eyebrow="Hot Mine"
          title="What Players Are Farming This Week"
          description="Top tools and prompt scrolls climbing fastest across the vault."
          action={
            <Button variant="outline" asChild className="hidden sm:inline-flex">
              <Link href="/trending">
                Full Trend Board
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          }
        />

        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-5">
            <div className="font-pixel text-xs text-[#f0c26d]">Trending Tools</div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {tools.slice(0, 6).map((tool, index) => (
                <ToolCard key={tool.id} tool={tool} index={index} />
              ))}
            </div>
          </div>

          <div className="space-y-5">
            <div className="font-pixel text-xs text-[#9ee1cc]">Trending Prompts</div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {prompts.slice(0, 4).map((prompt, index) => (
                <PromptCard key={prompt.id} prompt={prompt} index={index} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
