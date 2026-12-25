import { LastUpdated } from "@/components/last-updated";
import { NAME } from "@/lib/data";

const alt =
  "The stepped ghats at Varanasi seen from the river, with old buildings, umbrellas, wooden boats and one rower in orange.";

// One drawing per theme and shape. A hidden lazy image is never downloaded.
function Ghats({ theme, className }: { theme: "light" | "dark"; className: string }) {
  return (
    <picture className={className}>
      <source media="(max-width: 640px)" srcSet={`/footer/ghats-tall-${theme}.svg`} width={390} height={388} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/footer/ghats-wide-${theme}.svg`}
        alt={alt}
        width={1440}
        height={474}
        loading="lazy"
        decoding="async"
        className="h-auto min-h-[250px] w-full object-cover object-bottom"
      />
    </picture>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 text-xs text-muted-foreground sm:px-6">
        <p>© {new Date().getFullYear()} {NAME}</p>
        <LastUpdated />
      </div>
      <div className="mt-4">
        <Ghats theme="light" className="block dark:hidden" />
        <Ghats theme="dark" className="hidden dark:block" />
      </div>
      <p className="mx-auto max-w-5xl px-4 pb-6 pt-3 text-sm text-muted-foreground sm:px-6">
        The ghats at Varanasi, where I&apos;m from.
      </p>
    </footer>
  );
}
