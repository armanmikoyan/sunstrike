import { Link } from "@/components/link";
import { MediaStill } from "@/components/media-still";
import { MediaKindBadge } from "@/ui/media-kind-badge";
import type { MegaMenuPreviewsProps } from "./types";

export function MegaMenuPreviews({ previews, onClose }: MegaMenuPreviewsProps) {
  if (previews.length === 0) return null;

  return (
    <div className="grid grid-cols-4 gap-2 p-3">
      {previews.map((item, index) => (
        <Link
          key={`${item.id}-${index}`}
          href="/explore"
          onClick={onClose}
          className="group overflow-hidden rounded-xl border border-white/6 bg-surface-raised p-1.5 transition-colors hover:border-white/10 hover:bg-surface-hover"
        >
          <div className="relative aspect-[16/10] overflow-hidden rounded-lg">
            <MediaStill
              item={item}
              alt={item.title}
              sizes="160px"
              className="opacity-90 transition-opacity duration-300 group-hover:opacity-100"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/0 to-transparent opacity-70" />
            <MediaKindBadge kind={item.kind} className="absolute right-1.5 top-1.5" />
          </div>
          <p className="mt-2 truncate px-0.5 text-[0.8125rem] font-medium text-foreground">{item.title}</p>
          <p className="truncate px-0.5 pb-0.5 text-xs text-muted-foreground">{item.model}</p>
        </Link>
      ))}
    </div>
  );
}
