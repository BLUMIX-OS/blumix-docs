
import { DocsProvider } from "@/components/docs-context";
import { SidebarUI } from "@/components/sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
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
              {children}
            </main>
          </SidebarProvider>
        </div>
      </>
    </DocsProvider>
  );
}