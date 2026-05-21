"use client";

import { useState } from "react";
import { Check, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import PageHero from "@/components/theme/PageHero";

export default function SubmitPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    website: "",
    category: "",
    pricing: "",
    description: "",
    email: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const categories = [
    "Chatbots", "Image Generation", "Video AI", "Voice AI",
    "Coding AI", "Writing", "Research", "Productivity", "Other",
  ];

  if (submitted) {
    return (
      <div className="page-shell">
        <div className="page-inner">
          <div className="pixel-panel mx-auto max-w-2xl p-10 text-center">
            <div className="mx-auto grid h-16 w-16 place-items-center border-4 border-[#243a20] bg-[linear-gradient(180deg,#9bcf5f_0_28%,#6d9f41_28_58%,#7a4d25_58_100%)] shadow-[0_4px_0_rgba(0,0,0,0.35)]">
              <Check className="h-8 w-8 text-[#13200d]" />
            </div>
            <h2 className="section-title mt-6 text-2xl">Submission Received</h2>
            <p className="page-copy mt-4">
              Thanks. The tool is now in the review queue and should be processed within 2 to 3 business days.
            </p>
            <div className="mt-6">
              <Button variant="glow" onClick={() => setSubmitted(false)}>
                Submit Another Tool
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-shell">
      <div className="page-inner space-y-8">
        <PageHero
          eyebrow="Submission Gate"
          title="Add A New Tool To The Vault"
          description="Share a serious AI product and we will review it for placement."
        />

        <form onSubmit={handleSubmit} className="pixel-panel mx-auto max-w-3xl space-y-5 p-6">
          <div>
            <label className="mb-2 block font-pixel text-[0.68rem] text-[#dce8bf]" htmlFor="name">Tool Name</label>
            <input
              id="name"
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g. ChatGPT"
              className="pixel-input px-4 py-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-pixel text-[0.68rem] text-[#dce8bf]" htmlFor="website">Website URL</label>
            <input
              id="website"
              type="url"
              required
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
              placeholder="https://example.com"
              className="pixel-input px-4 py-3"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block font-pixel text-[0.68rem] text-[#dce8bf]" htmlFor="category">Category</label>
              <select
                id="category"
                required
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="pixel-select px-4 py-3"
              >
                <option value="" className="bg-[#182113]">Select...</option>
                {categories.map((c) => (
                  <option key={c} value={c} className="bg-[#182113]">{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block font-pixel text-[0.68rem] text-[#dce8bf]" htmlFor="pricing">Pricing</label>
              <select
                id="pricing"
                required
                value={form.pricing}
                onChange={(e) => setForm({ ...form, pricing: e.target.value })}
                className="pixel-select px-4 py-3"
              >
                <option value="" className="bg-[#182113]">Select...</option>
                {["Free", "Freemium", "Paid", "Open Source"].map((p) => (
                  <option key={p} value={p} className="bg-[#182113]">{p}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-2 block font-pixel text-[0.68rem] text-[#dce8bf]" htmlFor="description">Description</label>
            <textarea
              id="description"
              required
              rows={5}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Briefly explain what the tool does and who it helps."
              className="pixel-textarea px-4 py-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-pixel text-[0.68rem] text-[#dce8bf]" htmlFor="email">Your Email</label>
            <input
              id="email"
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
              className="pixel-input px-4 py-3"
            />
          </div>

          <Button type="submit" variant="glow" size="lg" className="w-full">
            <Send className="h-4 w-4" />
            Submit Tool
          </Button>
        </form>
      </div>
    </div>
  );
}
