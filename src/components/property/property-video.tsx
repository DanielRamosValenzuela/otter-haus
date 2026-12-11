import Image from "next/image";
import { getYouTubeId } from "@/lib/utils/youtube";
import { YoutubeFacade } from "./youtube-facade";

export function PropertyVideo({ url, title }: { url?: string; title: string }) {
  const id = url ? getYouTubeId(url) : null;
  if (!id) return null;

  return (
    <div>
      <h2 className="font-display text-lg font-semibold">Video de la propiedad</h2>
      <div className="mt-3 aspect-video overflow-hidden rounded-card border border-cream-50/10 bg-ink-900">
        <YoutubeFacade id={id} title={`Video de ${title}`}>
          <Image
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </YoutubeFacade>
      </div>
    </div>
  );
}
