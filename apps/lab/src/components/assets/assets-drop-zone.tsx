import { CloudArrowUpIcon as UploadCloud } from "@phosphor-icons/react/ssr";
import { ASSETS_COPY } from "./constants";

export function AssetsDropZone() {
  return (
    <label className="mt-5 flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-white/11 bg-surface px-4 py-3.5 transition-colors hover:border-white/20 hover:bg-surface-hover">
      <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-white/8 bg-surface-raised text-muted-foreground">
        <UploadCloud weight="bold" className="size-4" />
      </span>
      <span className="min-w-0">
        <span className="block text-xs font-medium">{ASSETS_COPY.dropTitle}</span>
        <span className="mt-0.5 block text-xs text-muted-foreground">{ASSETS_COPY.dropHint}</span>
      </span>
      <input type="file" multiple className="hidden" />
    </label>
  );
}
