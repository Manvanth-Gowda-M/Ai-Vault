import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Clock, User, Tag } from "lucide-react";
import { getNewsBySlug, getLatestNews, news } from "@/lib/data";
import NewsCard from "@/components/news/NewsCard";
import { timeAgo } from "@/lib/utils";
import PageHero from "@/components/theme/PageHero";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return news.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getNewsBySlug(slug);
  if (!article) return {};
  return { title: article.title, description: article.excerpt };
}

export default async function NewsDetailPage({ params }: Props) {
  const { slug } = await params;
  const articleData = getNewsBySlug(slug);
  if (!articleData) notFound();
  const article = articleData as NonNullable<typeof articleData>;
  const latest = getLatestNews(3).filter((n) => n.slug !== slug);

  const contentParagraphs = article.content
    ? article.content.split("\n\n")
    : [
        article.excerpt,
        `This article covers developments around ${article.tags.join(", ")} and explains why they matter in the current AI cycle.`,
        `As the market matures, more teams are combining multiple AI workflows instead of adopting isolated tools.`,
        `AIVault tracks these shifts so the product catalog and prompt library stay aligned with actual usage.`,
      ];

  return (
    <div className="page-shell">
      <div className="page-inner space-y-8">
        <Link href="/news" className="font-pixel inline-flex items-center gap-2 text-[0.68rem] text-[#dce7bf]/70">
          <ArrowLeft className="h-4 w-4" />
          Back To News
        </Link>

        <PageHero
          eyebrow={article.category}
          title={article.title}
          description={article.excerpt}
          meta={
            <>
              {article.author ? <span className="pixel-tag bg-[linear-gradient(180deg,#72c6cb,#429aa0)] text-[#081d1e] border-[#25696c]"><User className="h-3 w-3" />{article.author}</span> : null}
              <span className="pixel-tag"><Clock className="h-3 w-3" />{timeAgo(article.publishedAt)}</span>
            </>
          }
        />

        <div className="pixel-panel-muted p-6">
          <div className="font-pixel text-xs text-[#dce7bf]/70">
            {new Date(article.publishedAt).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
            {article.readTime ? ` • ${article.readTime} min read` : ""}
          </div>
        </div>

        <article className="pixel-panel p-6">
          <div className="space-y-5">
            {contentParagraphs.map((para, i) => (
              <p key={i} className="page-copy leading-8">
                {para}
              </p>
            ))}
          </div>
        </article>

        <div className="pixel-panel p-6">
          <div className="flex flex-wrap items-center gap-2">
            <Tag className="h-4 w-4 text-[#dce7bf]/70" />
            {article.tags.map((tag) => (
              <Link
                key={tag}
                href={`/news?search=${encodeURIComponent(tag)}`}
                className="font-pixel border-2 border-[#355427] bg-[#1f2d18] px-3 py-2 text-[0.68rem] text-[#edf5d8]"
              >
                #{tag}
              </Link>
            ))}
          </div>
        </div>

        {latest.length > 0 ? (
          <section className="space-y-5">
            <div className="section-title text-2xl">More Articles</div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {latest.map((a, i) => (
                <NewsCard key={a.id} article={a} index={i} />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
