"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  MessageSquare, Image, Video, Mic, Code2, Bot, Zap,
  TrendingUp, Palette, Search, Music, Settings, GraduationCap, Box
} from "lucide-react";
import SectionHeading from "@/components/theme/SectionHeading";
import type { Category } from "@/types";

const iconMap: Record<string, React.ElementType> = {
  MessageSquare, Image, Video, Mic, Code2, Bot, Zap,
  TrendingUp, Palette, Search, Music, Settings, GraduationCap, Box
};

interface CategoryCarouselProps {
  categories: Category[];
}

export default function CategoryCarousel({ categories }: CategoryCarouselProps) {
  return (
    <section className="page-shell pt-8">
      <div className="page-inner space-y-8">
        <SectionHeading
          eyebrow="Biome Map"
          title="Choose Your Next Crafting Biome"
          description="Every category is now presented like a block-built district in the same world."
        />

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 xl:grid-cols-7">
          {categories.map((category, index) => {
            const Icon = iconMap[category.icon] || Zap;
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.24, delay: index * 0.03 }}
              >
                <Link href={`/tools?category=${category.slug}`} className="pixel-card block h-full p-4">
                  <div
                    className="grid h-12 w-12 place-items-center border-4 shadow-[0_4px_0_rgba(0,0,0,0.32)]"
                    style={{
                      background: `linear-gradient(180deg, ${category.color} 0%, ${category.color}cc 55%, #1d2a18 100%)`,
                      borderColor: "#243a20",
                    }}
                  >
                    <Icon className="h-5 w-5 text-[#0f190d]" />
                  </div>
                  <div className="mt-4">
                    <p className="font-pixel text-[0.7rem] text-[#eff5de]">{category.name}</p>
                    <p className="mt-2 text-sm text-[#d5e0ba]/68">{category.count} entries</p>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
