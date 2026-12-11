const YOUTUBE_HOSTS = new Set(["youtube.com", "www.youtube.com", "m.youtube.com", "music.youtube.com"]);
const VIDEO_ID = /^[\w-]{11}$/;

/** Extracts the video id from watch / youtu.be / shorts / live / embed links. Null if not YouTube. */
export function getYouTubeId(raw: string): string | null {
  let url: URL;
  try {
    url = new URL(raw.trim());
  } catch {
    return null;
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") return null;

  let id: string | null = null;
  if (url.hostname === "youtu.be") {
    id = url.pathname.slice(1).split("/")[0];
  } else if (YOUTUBE_HOSTS.has(url.hostname)) {
    const [, kind, value] = url.pathname.split("/");
    id = kind === "watch" ? url.searchParams.get("v") : ["shorts", "live", "embed", "v"].includes(kind) ? value : null;
  }
  return id && VIDEO_ID.test(id) ? id : null;
}
