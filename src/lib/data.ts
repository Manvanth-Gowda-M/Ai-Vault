import toolsData from "../../data/tools/tools.json";
import promptsData from "../../data/prompts/prompts.json";
import newsData from "../../data/news/news.json";
import categoriesData from "../../data/categories/categories.json";
import type { AITool, AIPrompt, NewsArticle, Category } from "@/types";

export const tools: AITool[] = toolsData as AITool[];
export const prompts: AIPrompt[] = promptsData as AIPrompt[];
export const news: NewsArticle[] = newsData as NewsArticle[];
export const categories: Category[] = categoriesData as Category[];

export function getToolBySlug(slug: string): AITool | undefined {
  return tools.find((t) => t.slug === slug);
}

export function getPromptBySlug(slug: string): AIPrompt | undefined {
  return prompts.find((p) => p.slug === slug);
}

export function getNewsBySlug(slug: string): NewsArticle | undefined {
  return news.find((n) => n.slug === slug);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function getToolsByCategory(category: string): AITool[] {
  return tools.filter((t) =>
    t.categories.some((c) => c.toLowerCase() === category.toLowerCase())
  );
}

export function getTrendingTools(limit = 6): AITool[] {
  return tools.filter((t) => t.isTrending).slice(0, limit);
}

export function getFeaturedTools(limit = 6): AITool[] {
  return tools.filter((t) => t.isFeatured).slice(0, limit);
}

export function getNewTools(limit = 6): AITool[] {
  return tools.filter((t) => t.isNew).slice(0, limit);
}

export function getTrendingPrompts(limit = 8): AIPrompt[] {
  return prompts.filter((p) => p.isTrending).slice(0, limit);
}

export function getFeaturedPrompts(limit = 8): AIPrompt[] {
  return prompts.filter((p) => p.isFeatured).slice(0, limit);
}

export function getFeaturedNews(limit = 4): NewsArticle[] {
  return news.filter((n) => n.isFeatured).slice(0, limit);
}

export function getLatestNews(limit = 6): NewsArticle[] {
  return [...news]
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    )
    .slice(0, limit);
}

export function getRelatedTools(tool: AITool, limit = 4): AITool[] {
  return tools
    .filter(
      (t) =>
        t.id !== tool.id &&
        t.categories.some((c) => tool.categories.includes(c))
    )
    .slice(0, limit);
}

export function getRelatedPrompts(prompt: AIPrompt, limit = 6): AIPrompt[] {
  return prompts
    .filter(
      (p) =>
        p.id !== prompt.id &&
        (p.tool === prompt.tool ||
          p.tags.some((tag) => prompt.tags.includes(tag)))
    )
    .slice(0, limit);
}
