import Image from "next/image";
import { Link } from "@/components/link";
import { MediaKindBadge } from "@/ui/media-kind-badge";
import { mediaById } from "@/mocks/media";
import type { MegaMenuPreviewsProps } from "./types";

export function MegaMenuPreviews({ previews, onClose }: MegaMenuPreviewsProps) {
  return (
    <div className="grid grid-cols-4 gap-2 p-3">
      {previews.map((id) => {
        const item = mediaById(id);
        if (!item) return null;
        return (
          <Link
            key={id}
            href="/explore"
            onClick={onClose}
            className="group overflow-hidden rounded-xl border border-white/6 bg-white/3 p-1.5 transition-colors hover:border-white/10 hover:bg-white/6"
          >
            <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-secondary">
              <Image
                src={item.poster}
                alt={item.title}
                fill
                sizes="160px"
                className="object-cover opacity-90 transition-opacity duration-300 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/0 to-transparent opacity-70" />
              <MediaKindBadge kind={item.kind} className="absolute right-1.5 top-1.5" />
            </div>
            <p className="mt-2 truncate px-0.5 text-[0.8125rem] font-medium text-foreground">{item.title}</p>
            <p className="truncate px-0.5 pb-0.5 text-[0.6875rem] text-muted-foreground">{item.model}</p>
          </Link>
        );
      })}
    </div>
  );
}
