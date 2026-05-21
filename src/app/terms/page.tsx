import type { Metadata } from "next";
import PageHero from "@/components/theme/PageHero";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "AIVault Terms of Service",
};

export default function TermsPage() {
  return (
    <div className="page-shell">
      <div className="page-inner space-y-8">
        <PageHero
          eyebrow="Policy Board"
          title="Terms Of Service"
          description="Last updated: May 21, 2026"
        />

        <div className="pixel-panel mx-auto max-w-4xl space-y-8 p-6">
          {[
            {
              title: "Acceptance of Terms",
              content:
                "By using AIVault, you agree to these terms. If you do not agree, do not use the service.",
            },
            {
              title: "Use of the Platform",
              content:
                "AIVault is provided for discovering AI tools and prompts. You agree to use it lawfully and responsibly.",
            },
            {
              title: "Submitted Content",
              content:
                "When you submit a tool or prompt, you grant AIVault permission to display and distribute that content on the platform.",
            },
            {
              title: "Intellectual Property",
              content:
                "The AIVault platform, its design, and code remain the property of AIVault unless otherwise stated.",
            },
            {
              title: "Disclaimer of Warranties",
              content:
                "The platform is provided as is, without warranties of uninterrupted availability or fitness for a specific purpose.",
            },
            {
              title: "Limitation of Liability",
              content:
                "AIVault is not liable for indirect, incidental, or consequential damages resulting from use of the platform.",
            },
            {
              title: "Changes to Terms",
              content:
                "We may update these terms over time. Continued use after updates means you accept the revised version.",
            },
            {
              title: "Contact",
              content: "For legal questions, contact legal@aivault.com.",
            },
          ].map((section) => (
            <div key={section.title}>
              <h2 className="section-title text-xl">{section.title}</h2>
              <p className="page-copy mt-3 leading-7">{section.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
