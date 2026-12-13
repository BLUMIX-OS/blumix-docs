"use client";

import { usePathname } from "next/navigation";
import { Gamepad2, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";
import Image from 'next/image';
const links = [
  { href: "/docs", label: "Docs" },
  { href: "/news", label: "News" },
  { href: "/versions", label: "Versions" },
  { href: "/contributors", label: "Contributors" },
];

const githubUrl = "https://github.com/BLUMIX-OS/blumix";

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="currentColor"
      className={className}
    >
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
    </svg>
  );
}

export function Navbar() {
  const pathname = usePathname();

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50  bg-zinc-950/95 text-zinc-100 backdrop-blur-md border-b border-zinc-800/40">
      <nav
        aria-label="Main navigation"
        className="relative mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-3 sm:px-6"
      >
        <a
          href="/"
          aria-label="BlumixOS home"
          className="group flex shrink-0 items-center gap-2 sm:gap-2.5"
        >
          <span className="grid size-8 shrink-0 place-items-center overflow-hidden sm:size-9">
            <Image
              src="https://avatars.githubusercontent.com/u/367861675?s=200&v=4"
              alt="BLUMIX OS"
              width={36}
              height={36}
              className="size-full object-cover"
            />
          </span>
          <span className="flex flex-col gap-1">
            <span className="font-pixel text-[9px] leading-none text-white sm:text-[11px]">
              BLUMIX
              <span className="text-primary [text-shadow:0_0_10px_var(--primary)]">
                OS
              </span>
            </span>
            <span className="hidden font-mono text-[8px] uppercase leading-none tracking-[0.32em] text-zinc-500 sm:block">
              SNES // MINIX
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-1.5 sm:flex sm:gap-3">
          <ul className="flex flex-none items-center gap-0 overflow-hidden rounded-md border border-white/10 bg-white/[0.04] shadow-[inset_0_1px_0_rgb(255_255_255_/_0.04)]">
            {links.map((link) => {
              const active = isActive(link.href);

              return (
                <li key={link.href} className="relative">
                  <a
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative flex h-8 items-center rounded-none border-r border-white/10 px-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-400 transition-all last:border-r-0 hover:bg-white/[0.07] hover:text-white focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-inset focus-visible:outline-none sm:px-3 sm:text-[11px]",
                      active &&
                        "bg-primary/15 text-primary shadow-[inset_0_-2px_0_0_var(--primary)] [text-shadow:0_0_12px_var(--primary)] hover:bg-primary/20 hover:text-primary",
                    )}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <span
            aria-hidden="true"
            className="hidden h-5 w-px bg-white/10 sm:block"
          />

          <a
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="BLUMIX on GitHub (opens in a new tab)"
            title="View BLUMIX on GitHub"
            className="group inline-flex h-8 items-center gap-2 rounded-md border border-white/10 bg-white/[0.03] px-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-400 transition-all hover:border-primary/50 hover:bg-primary/10 hover:text-primary hover:shadow-[0_0_18px_-6px_var(--primary)] focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:outline-none sm:px-2.5 sm:text-[11px]"
          >
            <GitHubIcon className="size-3.5 transition-transform duration-300 group-hover:-rotate-6" />
            <span className="hidden lg:inline">GitHub</span>
          </a>

          <ThemeToggle className="rounded-md border border-white/10 bg-white/[0.03] text-zinc-400 hover:border-primary/50 hover:bg-primary/10 hover:text-primary focus-visible:ring-primary/60" />
        </div>

        <div className="flex items-center gap-1 sm:hidden">
          <ThemeToggle className="rounded-md border border-white/10 bg-white/[0.03] text-zinc-400 hover:border-primary/50 hover:bg-primary/10 hover:text-primary focus-visible:ring-primary/60" />
          <Sheet>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Open navigation menu"
                  className="rounded-md border border-white/10 bg-white/[0.03] text-zinc-300 hover:border-primary/50 hover:bg-primary/10 hover:text-primary focus-visible:ring-primary/60"
                />
              }
            >
              <Menu aria-hidden="true" />
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetHeader>
                <SheetTitle className="font-pixel text-[10px] uppercase leading-relaxed">
                  Blumix<span className="text-primary">OS</span>
                </SheetTitle>
              </SheetHeader>
              <nav
                aria-label="Mobile navigation"
                className="flex flex-col gap-1 px-4 pb-6"
              >
                {links.map((link) => {
                  const active = isActive(link.href);

                  return (
                    <SheetClose
                      key={link.href}
                      render={
                        <a
                          href={link.href}
                          aria-current={active ? "page" : undefined}
                          className={cn(
                            "rounded-md border border-transparent px-3 py-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-inset focus-visible:outline-none",
                            active &&
                              "border-primary/30 bg-primary/10 text-primary",
                          )}
                        />
                      }
                    >
                      {link.label}
                    </SheetClose>
                  );
                })}
                <div className="my-2 h-px bg-border" />
                <SheetClose
                  render={
                    <a
                      href={githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 rounded-md border border-transparent px-3 py-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-inset focus-visible:outline-none"
                    />
                  }
                >
                  <GitHubIcon className="size-4" />
                  GitHub
                </SheetClose>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
