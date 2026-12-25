import { JOB_TITLE, NAME } from "@/lib/data";

// Shared link-preview image. Pages that set their own `openGraph` replace the
// root one entirely, so each of them has to list this again.
export const ogImage = {
  url: "/og.png",
  width: 1200,
  height: 630,
  alt: `${NAME}, ${JOB_TITLE} portfolio`,
};
