import Image from "next/image";
import { ArrowRight, Radio, Server, Terminal } from "lucide-react";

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

export default function Home() {
  return (
    <main className="relative isolate min-h-[calc(100vh-4rem)] overflow-hidden py-10 sm:py-14 lg:py-20">
      

      <section className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,.85fr)] lg:gap-16">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-amber-400 sm:text-xs">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-amber-400 opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-amber-400" />
            </span>
            Project in development
          </div>

          <h1 className="font-pixel text-4xl leading-[1.18] text-foreground sm:text-5xl lg:text-[64px]">
            BLUMIX
            <span className="block text-primary [text-shadow:0_0_24px_color-mix(in_oklab,var(--primary)_55%,transparent)]">
              OS
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
            A MINIX-based operating system designed to turn the SNES into a
            terminal connected to the power of a server.
          </p>

          <p className="mt-4 max-w-2xl leading-7 text-muted-foreground">
            BLUMIX is an ecosystem connecting the console, intermediary
            hardware, and server. An ESP32 bridges the SNES and the operating
            system, creating a modern architecture for retro gaming experiences.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="/docs"
              className="inline-flex h-11 items-center gap-2 rounded-md bg-primary px-4 font-mono text-xs font-bold uppercase tracking-[0.16em] text-primary-foreground shadow-[0_0_28px_-8px_var(--primary)] transition-transform hover:-translate-y-0.5"
            >
              Explore docs
              <ArrowRight aria-hidden="true" className="size-4" />
            </a>
            <a
              href="https://github.com/BLUMIX-OS/blumix"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-md border border-border bg-card/60 px-4 font-mono text-xs font-bold uppercase tracking-[0.16em] text-foreground transition-colors hover:border-primary/50 hover:text-primary"
            >
              <GitHubIcon className="size-4" />
              View on GitHub
            </a>
          </div>

          <div className="mt-10 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-border/80 bg-card/50 p-4">
              <Terminal aria-hidden="true" className="mb-3 size-5 text-primary" />
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-foreground">
                Core
              </p>
              <p className="mt-1 text-sm text-muted-foreground">MINIX-based</p>
            </div>
            <div className="rounded-lg border border-border/80 bg-card/50 p-4">
              <Radio aria-hidden="true" className="mb-3 size-5 text-primary" />
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-foreground">
                Bridge
              </p>
              <p className="mt-1 text-sm text-muted-foreground">ESP32</p>
            </div>
            <div className="rounded-lg border border-border/80 bg-card/50 p-4">
              <Server aria-hidden="true" className="mb-3 size-5 text-primary" />
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-foreground">
                Backend
              </p>
              <p className="mt-1 text-sm text-muted-foreground">BLUMIX server</p>
            </div>
          </div>
        </div>

        <div className="relative mx-auto flex w-full max-w-[460px] items-center justify-center lg:justify-end">
          <div
            aria-hidden="true"
            className="absolute aspect-square w-[92%] rounded-full border border-primary/20 shadow-[0_0_70px_-20px_var(--primary)]"
          />
          <div
            aria-hidden="true"
            className="absolute aspect-square w-[78%] rotate-6 rounded-[32%] border border-dashed border-primary/25"
          />
          <Image
            src="https://avatars.githubusercontent.com/u/367861675?s=800&v=4"
            alt="BLUMIX OS mascot sitting on an SNES console"
            width={420}
            height={420}
            priority
            className="relative z-10 size-[min(88vw,420px)] object-contain drop-shadow-[0_28px_38px_rgb(0_0_0/0.55)]"
          />
        </div>
      </section>

      <section className="mt-14 flex flex-col gap-5 border-t border-border/70 pt-7 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
            Created by
          </p>
          <p className="mt-2 text-sm font-medium text-foreground">
            Luis Otavio{" "}
            <a
              href="https://github.com/LuisOtavio13"
              target="_blank"
              rel="noreferrer"
              className="text-primary hover:underline"
            >
              @LuisOtavio13
            </a>
            <span className="mx-2 text-border">/</span>
            Bruno RNS{" "}
            <a
              href="https://github.com/BrunoRNS"
              target="_blank"
              rel="noreferrer"
              className="text-primary hover:underline"
            >
              @BrunoRNS
            </a>
          </p>
        </div>
        <a
          href="/contributors"
          className="text-sm font-medium text-muted-foreground underline-offset-4 hover:text-primary hover:underline"
        >
          Meet the contributors
        </a>
      </section>
    </main>
  );
}