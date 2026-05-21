import Fuse from "fuse.js";
import { tools, prompts, news, categories } from "./data";
import type { AITool, AIPrompt, NewsArticle, Category } from "@/types";

const toolsFuse = new Fuse(tools, {
  keys: ["name", "description", "tags", "category", "categories"],
  threshold: 0.3,
  includeScore: true,
});

const promptsFuse = new Fuse(prompts, {
  keys: ["title", "prompt", "tags", "tool", "style"],
  threshold: 0.3,
  includeScore: true,
});

const newsFuse = new Fuse(news, {
  keys: ["title", "excerpt", "tags", "category"],
  threshold: 0.3,
  includeScore: true,
});

const categoriesFuse = new Fuse(categories, {
  keys: ["name", "description"],
  threshold: 0.3,
  includeScore: true,
});

export interface SearchResults {
  tools: AITool[];
  prompts: AIPrompt[];
  news: NewsArticle[];
  categories: Category[];
  total: number;
}

export function searchAll(query: string): SearchResults {
  if (!query.trim()) {
    return { tools: [], prompts: [], news: [], categories: [], total: 0 };
  }

  const toolResults = toolsFuse.search(query).map((r) => r.item);
  const promptResults = promptsFuse.search(query).map((r) => r.item);
  const newsResults = newsFuse.search(query).map((r) => r.item);
  const categoryResults = categoriesFuse.search(query).map((r) => r.item);

  return {
    tools: toolResults,
    prompts: promptResults,
    news: newsResults,
    categories: categoryResults,
    total:
      toolResults.length +
      promptResults.length +
      newsResults.length +
      categoryResults.length,
  };
}

export function searchTools(query: string): AITool[] {
  if (!query.trim()) return tools;
  return toolsFuse.search(query).map((r) => r.item);
}

export function searchPrompts(query: string): AIPrompt[] {
  if (!query.trim()) return prompts;
  return promptsFuse.search(query).map((r) => r.item);
}
