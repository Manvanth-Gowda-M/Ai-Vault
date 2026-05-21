"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Menu,
  X,
  Pickaxe,
  ChevronDown,
  Blocks,
  ScrollText,
  Flame,
  Newspaper,
  Diamond,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  {
    label: "Tools",
    href: "/tools",
    icon: Blocks,
    dropdown: [
      { label: "All Tools", href: "/tools" },
      { label: "Image Forge", href: "/tools?category=image-generation" },
      { label: "Chat Villagers", href: "/tools?category=chatbots" },
      { label: "Redstone Code", href: "/tools?category=coding-ai" },
      { label: "Motion Craft", href: "/tools?category=video-ai" },
    ],
  },
  { label: "Prompts", href: "/prompts", icon: ScrollText },
  { label: "Trending", href: "/trending", icon: Flame },
  { label: "News", href: "/news", icon: Newspaper },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-200",
        isScrolled ? "pt-2" : "pt-4"
      )}
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={cn(
            "pixel-panel-muted flex items-center justify-between px-4 py-3 sm:px-5",
            isScrolled ? "bg-[rgba(9,15,25,0.92)]" : "bg-[rgba(14,22,35,0.82)]"
          )}
        >
          <Link href="/" className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center border border-[rgba(163,205,255,0.24)] bg-[linear-gradient(180deg,#1e334c_0%,#122031_100%)] shadow-[0_12px_24px_rgba(0,0,0,0.25)]">
              <Diamond className="h-5 w-5 text-[#7fe7ff]" />
            </div>
            <div>
              <div className="font-pixel text-sm text-[#f7fbff]">AIVault</div>
              <div className="text-[11px] text-[#dce8f8]/62">Premium Craft Edition</div>
            </div>
          </Link>

          <div className="hidden items-center gap-2 md:flex">
            {navLinks.map((link) => (
              <div
                key={link.href}
                className="relative"
                onMouseEnter={() => link.dropdown && setActiveDropdown(link.label)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={link.href}
                  className={cn(
                    "font-pixel flex items-center gap-2 border-2 px-3 py-2 text-[0.68rem] transition-colors",
                    pathname === link.href || pathname.startsWith(link.href + "/")
                      ? "border-[#2f6070] bg-[#7fe7ff] text-[#08131c]"
                      : "border-[rgba(163,205,255,0.16)] bg-[rgba(13,22,35,0.88)] text-[#eef5ff] hover:border-[#7fe7ff]"
                  )}
                >
                  <link.icon className="h-4 w-4" />
                  {link.label}
                  {link.dropdown ? <ChevronDown className="h-3 w-3" /> : null}
                </Link>
                {link.dropdown ? (
                  <AnimatePresence>
                    {activeDropdown === link.label ? (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        className="pixel-panel-muted absolute left-0 top-full mt-2 min-w-56 p-2"
                      >
                        {link.dropdown.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            className="font-pixel block border-2 border-transparent px-3 py-2 text-[0.68rem] text-[#eef5ff] hover:border-[#7fe7ff] hover:bg-[rgba(19,31,45,0.88)]"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                ) : null}
              </div>
            ))}
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <Link href="/search">
              <Button variant="outline" size="icon" aria-label="Search">
                <Search className="h-4 w-4" />
              </Button>
            </Link>
            <Button variant="glow" size="sm" asChild>
              <Link href="/tools">Enter Vault</Link>
            </Button>
          </div>

          <button
            className="grid h-10 w-10 place-items-center border-2 border-[rgba(163,205,255,0.16)] bg-[rgba(13,22,35,0.88)] text-[#eef5ff] md:hidden"
            onClick={() => setIsMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {isMobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <AnimatePresence>
          {isMobileOpen ? (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="pixel-panel-muted mt-2 overflow-hidden md:hidden"
            >
              <div className="space-y-2 p-3">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileOpen(false)}
                    className={cn(
                      "font-pixel flex items-center gap-2 border-2 px-3 py-3 text-[0.68rem]",
                      pathname === link.href || pathname.startsWith(link.href + "/")
                        ? "border-[#2f6070] bg-[#7fe7ff] text-[#08131c]"
                        : "border-[rgba(163,205,255,0.16)] bg-[rgba(13,22,35,0.88)] text-[#eef5ff]"
                    )}
                  >
                    <link.icon className="h-4 w-4" />
                    {link.label}
                  </Link>
                ))}
                <Button variant="glow" className="w-full" asChild>
                  <Link href="/tools" onClick={() => setIsMobileOpen(false)}>
                    Enter Vault
                  </Link>
                </Button>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}
