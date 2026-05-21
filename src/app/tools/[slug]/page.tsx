import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, Star, Eye, TrendingUp, Check, Calendar, ArrowLeft } from "lucide-react";
import { getToolBySlug, getRelatedTools, tools } from "@/lib/data";
import { Button } from "@/components/ui/button";
import ToolCard from "@/components/tools/ToolCard";
import PageHero from "@/components/theme/PageHero";
import { getPricingColor, formatNumber, cn } from "@/lib/utils";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return tools.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) return {};
  return { title: tool.name, description: tool.description };
}

export default async function ToolDetailPage({ params }: Props) {
  const { slug } = await params;
  const toolData = getToolBySlug(slug);
  if (!toolData) notFound();
  const tool = toolData as NonNullable<typeof toolData>;
  const related = getRelatedTools(tool, 4);
  const pricingColor = getPricingColor(tool.pricing);

  return (
    <div className="page-shell">
      <div className="page-inner space-y-8">
        <Link href="/tools" className="font-pixel inline-flex items-center gap-2 text-[0.68rem] text-[#dce7bf]/70">
          <ArrowLeft className="h-4 w-4" />
          Back To Tools
        </Link>

        <PageHero
          eyebrow={tool.category}
          title={tool.name}
          description={tool.description}
          meta={
            <>
              <span className={cn("border px-2 py-1 text-[0.68rem] font-semibold", pricingColor)}>{tool.pricing}</span>
              {tool.rating ? <span className="pixel-tag bg-[linear-gradient(180deg,#f6c86a,#d08a36)] text-[#2a1808] border-[#78491e]"><Star className="h-3 w-3 fill-current" />{tool.rating}</span> : null}
              {tool.isTrending ? <span className="pixel-tag bg-[linear-gradient(180deg,#f6c86a,#d08a36)] text-[#2a1808] border-[#78491e]"><TrendingUp className="h-3 w-3" />Trending</span> : null}
            </>
          }
          actions={
            <Button variant="glow" size="lg" asChild>
              <a href={tool.website} target="_blank" rel="noopener noreferrer">
                Visit Website
                <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
          }
        />

        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            {tool.longDescription ? (
              <div className="pixel-panel p-6">
                <h2 className="section-title text-xl">About This Tool</h2>
                <p className="page-copy mt-4 leading-7">{tool.longDescription}</p>
              </div>
            ) : null}

            {tool.features?.length ? (
              <div className="pixel-panel p-6">
                <h2 className="section-title text-xl">Key Features</h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {tool.features.map((feature) => (
                    <div key={feature} className="pixel-card flex items-center gap-3 p-3">
                      <div className="grid h-8 w-8 place-items-center border-2 border-[#355427] bg-[#9ac957] text-[#13200d]">
                        <Check className="h-4 w-4" />
                      </div>
                      <span className="text-sm text-[#edf5d8]">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="pixel-panel p-6">
              <h2 className="section-title text-xl">Tags</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {tool.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/tools?search=${encodeURIComponent(tag)}`}
                    className="font-pixel border-2 border-[#355427] bg-[#1f2d18] px-3 py-2 text-[0.68rem] text-[#edf5d8]"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="pixel-panel-muted p-6">
              <h3 className="section-title text-lg">Details</h3>
              <div className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between gap-4"><span className="text-[#d6e2bc]/65">Category</span><span>{tool.category}</span></div>
                {tool.aiModel ? <div className="flex justify-between gap-4"><span className="text-[#d6e2bc]/65">AI Model</span><span>{tool.aiModel}</span></div> : null}
                <div className="flex justify-between gap-4"><span className="text-[#d6e2bc]/65">Pricing</span><span>{tool.pricing}</span></div>
                {tool.upvotes ? <div className="flex justify-between gap-4"><span className="text-[#d6e2bc]/65">Upvotes</span><span>{formatNumber(tool.upvotes)}</span></div> : null}
                {tool.views ? <div className="flex justify-between gap-4"><span className="text-[#d6e2bc]/65">Views</span><span className="flex items-center gap-1"><Eye className="h-4 w-4" />{formatNumber(tool.views)}</span></div> : null}
                {tool.launchedAt ? <div className="flex justify-between gap-4"><span className="text-[#d6e2bc]/65">Launched</span><span className="flex items-center gap-1"><Calendar className="h-4 w-4" />{new Date(tool.launchedAt).getFullYear()}</span></div> : null}
              </div>
            </div>

            <div className="pixel-panel-muted p-6">
              <h3 className="section-title text-lg">Categories</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {tool.categories.map((cat) => (
                  <Link
                    key={cat}
                    href={`/tools?category=${encodeURIComponent(cat)}`}
                    className="font-pixel border-2 border-[#355427] bg-[#a0d062] px-3 py-2 text-[0.68rem] text-[#13200d]"
                  >
                    {cat}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {related.length > 0 ? (
          <section className="space-y-5">
            <div className="section-title text-2xl">Related Tools</div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((t, i) => (
                <ToolCard key={t.id} tool={t} index={i} />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
