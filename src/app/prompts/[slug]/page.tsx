import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Copy, Heart, Eye, Lightbulb, Settings2 } from "lucide-react";
import { getPromptBySlug, getRelatedPrompts, prompts } from "@/lib/data";
import PromptCard from "@/components/prompts/PromptCard";
import { formatNumber } from "@/lib/utils";
import CopyButton from "@/components/prompts/CopyButton";
import PageHero from "@/components/theme/PageHero";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return prompts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const prompt = getPromptBySlug(slug);
  if (!prompt) return {};
  return {
    title: prompt.title,
    description: `${prompt.tool} prompt: ${prompt.prompt.slice(0, 120)}...`,
  };
}

export default async function PromptDetailPage({ params }: Props) {
  const { slug } = await params;
  const promptData = getPromptBySlug(slug);
  if (!promptData) notFound();
  const prompt = promptData as NonNullable<typeof promptData>;
  const related = getRelatedPrompts(prompt, 4);

  return (
    <div className="page-shell">
      <div className="page-inner space-y-8">
        <Link href="/prompts" className="font-pixel inline-flex items-center gap-2 text-[0.68rem] text-[#dce7bf]/70">
          <ArrowLeft className="h-4 w-4" />
          Back To Prompts
        </Link>

        <PageHero
          eyebrow={prompt.tool}
          title={prompt.title}
          description="Reusable prompt recipe with quick-copy support and structured settings."
          meta={
            <>
              {prompt.style ? <span className="pixel-tag bg-[linear-gradient(180deg,#72c6cb,#429aa0)] text-[#081d1e] border-[#25696c]">{prompt.style}</span> : null}
              {prompt.aspectRatio ? <span className="pixel-tag">{prompt.aspectRatio}</span> : null}
            </>
          }
        />

        <div className="grid gap-6 md:grid-cols-3">
          <div className="pixel-panel-muted p-5">
            <div className="font-pixel text-xs text-[#dce7bf]/70">Likes</div>
            <div className="mt-2 flex items-center gap-2 section-title text-xl"><Heart className="h-5 w-5 text-[#f0c26d]" />{formatNumber(prompt.likes ?? 0)}</div>
          </div>
          <div className="pixel-panel-muted p-5">
            <div className="font-pixel text-xs text-[#dce7bf]/70">Views</div>
            <div className="mt-2 flex items-center gap-2 section-title text-xl"><Eye className="h-5 w-5 text-[#99ddcb]" />{formatNumber(prompt.views ?? 0)}</div>
          </div>
          <div className="pixel-panel-muted p-5">
            <div className="font-pixel text-xs text-[#dce7bf]/70">Copies</div>
            <div className="mt-2 flex items-center gap-2 section-title text-xl"><Copy className="h-5 w-5 text-[#a8d76c]" />{formatNumber(prompt.copies ?? 0)}</div>
          </div>
        </div>

        <div className="pixel-panel p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="section-title text-xl">Prompt</h2>
            <CopyButton text={prompt.prompt} />
          </div>
          <pre className="mt-4 overflow-x-auto whitespace-pre-wrap font-mono text-sm leading-7 text-[#edf5d8]/82">{prompt.prompt}</pre>
        </div>

        {prompt.negativePrompt ? (
          <div className="pixel-panel-muted p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="section-title text-xl">Negative Prompt</h2>
              <CopyButton text={prompt.negativePrompt} label="Copy Negative" />
            </div>
            <pre className="mt-4 overflow-x-auto whitespace-pre-wrap font-mono text-sm leading-7 text-[#edf5d8]/76">{prompt.negativePrompt}</pre>
          </div>
        ) : null}

        <div className="grid gap-6 md:grid-cols-2">
          {prompt.settings ? (
            <div className="pixel-panel p-5">
              <h2 className="section-title flex items-center gap-2 text-xl"><Settings2 className="h-4 w-4 text-[#99ddcb]" />Settings</h2>
              <div className="mt-4 space-y-3 text-sm">
                {prompt.aiModel ? <div className="flex justify-between gap-4"><span className="text-[#d6e2bc]/65">Model</span><span>{prompt.aiModel}</span></div> : null}
                {prompt.settings.cfgScale !== undefined ? <div className="flex justify-between gap-4"><span className="text-[#d6e2bc]/65">CFG Scale</span><span>{prompt.settings.cfgScale}</span></div> : null}
                {prompt.settings.steps !== undefined ? <div className="flex justify-between gap-4"><span className="text-[#d6e2bc]/65">Steps</span><span>{prompt.settings.steps}</span></div> : null}
                {prompt.settings.samplingMethod ? <div className="flex justify-between gap-4"><span className="text-[#d6e2bc]/65">Sampler</span><span>{prompt.settings.samplingMethod}</span></div> : null}
                {prompt.settings.seed !== undefined ? <div className="flex justify-between gap-4"><span className="text-[#d6e2bc]/65">Seed</span><span>{prompt.settings.seed}</span></div> : null}
              </div>
            </div>
          ) : null}

          {prompt.tips?.length ? (
            <div className="pixel-panel p-5">
              <h2 className="section-title flex items-center gap-2 text-xl"><Lightbulb className="h-4 w-4 text-[#f0c26d]" />Pro Tips</h2>
              <div className="mt-4 space-y-3">
                {prompt.tips.map((tip, i) => (
                  <div key={i} className="pixel-card p-3 text-sm text-[#edf5d8]/74">{tip}</div>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        <div className="pixel-panel p-6">
          <h2 className="section-title text-xl">Tags</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {prompt.tags.map((tag) => (
              <Link
                key={tag}
                href={`/prompts?search=${encodeURIComponent(tag)}`}
                className="font-pixel border-2 border-[#355427] bg-[#1f2d18] px-3 py-2 text-[0.68rem] text-[#edf5d8]"
              >
                #{tag}
              </Link>
            ))}
          </div>
        </div>

        {related.length > 0 ? (
          <section className="space-y-5">
            <div className="section-title text-2xl">Related Prompts</div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p, i) => (
                <PromptCard key={p.id} prompt={p} index={i} />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}
