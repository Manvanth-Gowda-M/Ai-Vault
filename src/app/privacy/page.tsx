import type { Metadata } from "next";
import PageHero from "@/components/theme/PageHero";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "AIVault Privacy Policy",
};

export default function PrivacyPage() {
  return (
    <div className="page-shell">
      <div className="page-inner space-y-8">
        <PageHero
          eyebrow="Policy Board"
          title="Privacy Policy"
          description="Last updated: May 21, 2026"
        />

        <div className="pixel-panel mx-auto max-w-4xl space-y-8 p-6">
          {[
            {
              title: "Information We Collect",
              content:
                "We collect information you provide directly to us, such as when you submit a tool, sign up for updates, or contact us.",
            },
            {
              title: "How We Use Your Information",
              content:
                "We use collected data to run AIVault, improve the product, communicate with you when appropriate, and monitor platform usage.",
            },
            {
              title: "Information Sharing",
              content:
                "We do not sell personal information. We only share it when necessary to operate the service or when required by law.",
            },
            {
              title: "Cookies",
              content:
                "We may use cookies and similar technologies for session handling, analytics, and product improvements.",
            },
            {
              title: "Data Security",
              content:
                "We apply reasonable technical and organizational safeguards to protect stored information.",
            },
            {
              title: "Contact Us",
              content: "For privacy questions, contact privacy@aivault.com.",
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
