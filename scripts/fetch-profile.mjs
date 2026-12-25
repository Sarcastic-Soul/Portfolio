// Gets the latest profile data before a build. Never fails the build: on any
// problem the committed lib/profile.json stays.
import { mkdir, writeFile } from "node:fs/promises";

const API = "https://api.github.com/repos/Sarcastic-Soul/profile/contents";
const root = new URL("../", import.meta.url);
const token = process.env.PROFILE_TOKEN?.trim();

async function download(file) {
  const res = await fetch(`${API}/${file}?ref=dist`, {
    headers: {
      Accept: "application/vnd.github.raw+json",
      Authorization: `Bearer ${token}`,
      "User-Agent": "portfolio-build",
    },
    signal: AbortSignal.timeout(15000),
  });
  if (!res.ok) throw new Error(`${file}: HTTP ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

const isObject = (v) => v !== null && typeof v === "object" && !Array.isArray(v);

function isProfile(p) {
  return (
    isObject(p) &&
    ["name", "first_name", "last_name", "email", "headline", "location", "resume_link"].every(
      (k) => typeof p[k] === "string" && p[k],
    ) &&
    ["links", "skills", "education"].every((k) => isObject(p[k])) &&
    ["experience", "projects", "wins", "achievements", "certifications"].every(
      (k) => Array.isArray(p[k]) && p[k].length > 0,
    ) &&
    // Lists the page loops over: a missing one would break the build.
    p.experience.every((e) => Array.isArray(e.bullets) && Array.isArray(e.tech)) &&
    p.projects.every((x) => Array.isArray(x.highlights) && Array.isArray(x.technologies) && isObject(x.preview)) &&
    p.achievements.every((a) => Array.isArray(a.links)) &&
    Object.values(p.skills).every(Array.isArray)
  );
}

async function update(file, target, isValid) {
  try {
    const body = await download(file);
    if (!isValid(body)) throw new Error(`${file}: unexpected content`);
    await writeFile(new URL(target, root), body);
    console.log(`profile: updated ${target}`);
  } catch (error) {
    // Only the message: it never holds the request headers.
    const reason = String(error.message).replaceAll(token, "***").split("\n")[0];
    console.log(`profile: kept the committed copy, ${target} not updated (${reason})`);
  }
}

if (!token) {
  console.log("profile: PROFILE_TOKEN not set, using the committed copy");
} else {
  await mkdir(new URL("public/", root), { recursive: true });
  await update("public.json", "lib/profile.json", (body) => isProfile(JSON.parse(body.toString("utf8"))));
  await update("resume.pdf", "public/resume.pdf", (body) => body.subarray(0, 4).toString() === "%PDF");
}
