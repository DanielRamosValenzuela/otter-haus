import { getYouTubeId } from "@/lib/utils/youtube";

export function PropertyVideo({ url, title }: { url?: string; title: string }) {
  const id = url ? getYouTubeId(url) : null;
  if (!id) return null;

  return (
    <div>
      <h2 className="font-display text-lg font-semibold">Video</h2>
      <div className="mt-3 aspect-video overflow-hidden rounded-card border border-cream-50/10 bg-ink-900">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?rel=0`}
          className="size-full"
          style={{ border: 0 }}
          loading="lazy"
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          title={`Video de ${title}`}
        />
      </div>
    </div>
  );
}
