import { LastUpdated } from "@/components/last-updated";
import { NAME } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-border/70">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>© {new Date().getFullYear()} {NAME}</p>
        <LastUpdated />
      </div>
    </footer>
  );
}
