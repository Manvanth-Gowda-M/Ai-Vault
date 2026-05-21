import type { Metadata } from "next";
import Link from "next/link";
import { Target, Users, Zap, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import PageHero from "@/components/theme/PageHero";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about AIVault - the ultimate AI discovery platform.",
};

const values = [
  {
    icon: Target,
    title: "Curated Quality",
    description: "Every tool and prompt is reviewed so the vault stays useful, not noisy.",
  },
  {
    icon: Users,
    title: "Community First",
    description: "The product is built for people actively shipping with AI, not for placeholder traffic.",
  },
  {
    icon: Zap,
    title: "Always Current",
    description: "We keep tracking launches and shifts so the board stays relevant.",
  },
];

export default function AboutPage() {
  return (
    <div className="page-shell">
      <div className="page-inner space-y-8">
        <PageHero
          eyebrow="About The Realm"
          title="AIVault Is Your AI Survival Base"
          description="The mission is simple: reduce noise, surface the right tools fast, and make discovery feel intentional."
        />

        <div className="pixel-panel p-6">
          <h2 className="section-title text-2xl">Our Mission</h2>
          <p className="page-copy mt-4">
            The AI landscape shifts too fast for generic directories. AIVault exists to curate the
            useful layer: tools worth trying, prompts worth reusing, and news worth paying
            attention to.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {values.map((value) => (
            <div key={value.title} className="pixel-card p-5">
              <div className="grid h-12 w-12 place-items-center border-4 border-[#243a20] bg-[linear-gradient(180deg,#9bcf5f_0_28%,#6d9f41_28_58%,#7a4d25_58_100%)] shadow-[0_4px_0_rgba(0,0,0,0.35)]">
                <value.icon className="h-5 w-5 text-[#13200d]" />
              </div>
              <h3 className="section-title mt-4 text-lg">{value.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#d6e2bc]/74">{value.description}</p>
            </div>
          ))}
        </div>

        <div className="pixel-panel-muted grid gap-4 p-6 sm:grid-cols-4">
          {[
            { value: "500+", label: "AI Tools" },
            { value: "10K+", label: "Prompts" },
            { value: "2M+", label: "Monthly Users" },
            { value: "50+", label: "Categories" },
          ].map((stat) => (
            <div key={stat.label} className="pixel-card p-4 text-center">
              <div className="font-pixel text-lg text-[#b9ea71]">{stat.value}</div>
              <div className="mt-2 text-sm text-[#d6e2bc]/72">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="pixel-panel p-6 text-center">
          <h2 className="section-title text-2xl">Have A Tool To Share?</h2>
          <p className="page-copy mt-4">Submit it to the vault and get it in front of the right audience.</p>
          <div className="mt-6">
            <Button variant="glow" size="lg" asChild>
              <Link href="/submit">
                Submit A Tool
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
