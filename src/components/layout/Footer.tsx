import Link from "next/link";
import { Blocks, Diamond, ScrollText, Newspaper, Flame } from "lucide-react";

const footerLinks = [
  { label: "Tool District", href: "/tools", icon: Blocks },
  { label: "Prompt Library", href: "/prompts", icon: ScrollText },
  { label: "Trending Mine", href: "/trending", icon: Flame },
  { label: "News Beacon", href: "/news", icon: Newspaper },
];

export default function Footer() {
  return (
    <footer className="mt-16">
      <div className="dirt-divider" />
      <div className="bg-[linear-gradient(180deg,#0b1320_0%,#09111b_100%)] px-4 py-10 sm:px-6 lg:px-8">
        <div className="page-inner">
          <div className="pixel-panel-muted grid gap-8 px-6 py-8 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center border border-[rgba(163,205,255,0.24)] bg-[linear-gradient(180deg,#1e334c_0%,#122031_100%)] shadow-[0_12px_24px_rgba(0,0,0,0.25)]">
                  <Diamond className="h-5 w-5 text-[#7fe7ff]" />
                </div>
                <div>
                  <div className="font-pixel text-sm text-[#f7fbff]">AIVault</div>
                  <div className="text-sm text-[#d8e7f8]/72">
                    A premium Minecraft-inspired AI discovery world.
                  </div>
                </div>
              </div>
              <p className="page-copy mt-5 max-w-xl text-sm">
                The product now leans into polished materials instead of novelty: obsidian shells,
                glass depth, ore accents, and stronger editorial layout across the full experience.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="pixel-card flex items-center gap-3 px-4 py-3"
                >
                  <link.icon className="h-4 w-4 text-[#7fe7ff]" />
                  <span className="font-pixel text-[0.68rem] text-[#eef5ff]">{link.label}</span>
                </Link>
              ))}
            </div>
          </div>
          <div className="mt-5 flex flex-col gap-2 text-xs text-[#d8e7f8]/52 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 AIVault. All rights reserved.</p>
            <p>Built for builders, curators, and serious AI operators.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
