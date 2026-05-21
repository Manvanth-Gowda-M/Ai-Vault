"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import ToolCard from "@/components/tools/ToolCard";
import SectionHeading from "@/components/theme/SectionHeading";
import type { AITool } from "@/types";

interface FeaturedToolsProps {
  tools: AITool[];
  title?: string;
  subtitle?: string;
  showViewAll?: boolean;
}

export default function FeaturedTools({
  tools,
  title = "Featured Tool Blocks",
  subtitle = "Hand-picked resources that deserve premium placement in the vault.",
  showViewAll = true,
}: FeaturedToolsProps) {
  return (
    <section className="page-shell pt-8">
      <div className="page-inner space-y-8">
        <SectionHeading
          eyebrow="Curated Chest"
          title={title}
          description={subtitle}
          action={
            showViewAll ? (
              <Button variant="outline" asChild className="hidden sm:inline-flex">
                <Link href="/tools">
                  View All
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            ) : null
          }
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((tool, index) => (
            <ToolCard key={tool.id} tool={tool} index={index} variant="featured" />
          ))}
        </div>
      </div>
    </section>
  );
}
