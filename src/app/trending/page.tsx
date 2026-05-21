import { Metadata } from "next";
import { getTrendingTools, getTrendingPrompts, getLatestNews } from "@/lib/data";
import ToolCard from "@/components/tools/ToolCard";
import PromptCard from "@/components/prompts/PromptCard";
import NewsCard from "@/components/news/NewsCard";
import PageHero from "@/components/theme/PageHero";

export const metadata: Metadata = {
  title: "Trending",
  description: "The hottest AI tools and prompts trending right now.",
};

export default function TrendingPage() {
  const trendingTools = getTrendingTools(12);
  const trendingPrompts = getTrendingPrompts(8);
  const latestNews = getLatestNews(3);

  return (
    <div className="page-shell">
      <div className="page-inner space-y-10">
        <PageHero
          eyebrow="Hot Mine"
          title="What The Realm Is Farming Right Now"
          description="Top-performing tools, prompts, and news hits on the board this week."
        />

        <section className="space-y-5">
          <div className="font-pixel text-xs text-[#f0c26d]">Trending Tools</div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {trendingTools.map((tool, index) => (
              <ToolCard key={tool.id} tool={tool} index={index} />
            ))}
          </div>
        </section>

        <section className="space-y-5">
          <div className="font-pixel text-xs text-[#99ddcb]">Trending Prompts</div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {trendingPrompts.map((prompt, index) => (
              <PromptCard key={prompt.id} prompt={prompt} index={index} />
            ))}
          </div>
        </section>

        <section className="space-y-5">
          <div className="font-pixel text-xs text-[#a8d76c]">Latest News</div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {latestNews.map((article, index) => (
              <NewsCard key={article.id} article={article} index={index} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
