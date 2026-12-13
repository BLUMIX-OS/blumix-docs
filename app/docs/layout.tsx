
import { DocsProvider } from "@/components/docs-context";
import { SidebarUI } from "@/components/sidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { getAllFiles } from "@/lib/utils";

export default async function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const files = await getAllFiles();

  return (
    <DocsProvider>
      <>
        <div
          aria-hidden="true"
          className="
        pointer-events-none fixed
        top-16 bottom-0 left-0
        w-[max(0.75rem,calc((100vw-80rem)/2+1.5rem))]
        bg-sidebar
      "
        />

        <div className="mx-auto w-full max-w-7xl px-3 sm:px-6 relative">
          <SidebarProvider>
            <SidebarUI initialFiles={files} />

            <main className="min-w-0 flex-1">
              <div className="sticky top-16 z-20 flex h-10 items-center gap-2 bg-background/95">
                <SidebarTrigger
                  aria-label="Open or close the sidebar"
                  title="Open or close the sidebar"
                  className="size-7 text-muted-foreground hover:bg-transparent hover:text-foreground md:hidden"
                />
                <span className="text-sm text-muted-foreground">
                  Documents
                </span>
              </div>
              {children}
            </main>
          </SidebarProvider>
        </div>
      </>
    </DocsProvider>
  );
}