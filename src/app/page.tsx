import HeroSection from "@/components/home/HeroSection";
import CategoryCarousel from "@/components/home/CategoryCarousel";
import FeaturedTools from "@/components/home/FeaturedTools";
import TrendingSection from "@/components/home/TrendingSection";
import NewsSection from "@/components/home/NewsSection";
import {
  getFeaturedTools,
  getTrendingTools,
  getTrendingPrompts,
  getLatestNews,
  categories,
} from "@/lib/data";

export default function Home() {
  const featuredTools = getFeaturedTools(6);
  const trendingTools = getTrendingTools(6);
  const trendingPrompts = getTrendingPrompts(4);
  const latestNews = getLatestNews(3);

  return (
    <div className="flex flex-col">
      <HeroSection />
      <CategoryCarousel categories={categories} />
      <FeaturedTools tools={featuredTools} />
      <TrendingSection tools={trendingTools} prompts={trendingPrompts} />
      <NewsSection articles={latestNews} />
    </div>
  );
}
