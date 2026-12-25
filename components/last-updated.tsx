const lastUpdated = process.env.NEXT_PUBLIC_LAST_UPDATED;

// Fixed to UTC so the server-rendered text and the browser always agree.
function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function LastUpdated() {
  if (!lastUpdated) return null;

  return (
    <p className="text-xs text-muted-foreground">
      Updated <time dateTime={lastUpdated}>{formatDate(lastUpdated)}</time>
    </p>
  );
}
