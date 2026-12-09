"use client";

import { Link } from "@/components/link";
import {
  StackIcon as Layers3,
  PaperclipIcon as Paperclip,
  PlusIcon as Plus,
  UploadSimpleIcon as Upload,
} from "@phosphor-icons/react/ssr";
import { Button } from "@/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/ui/dropdown-menu";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/ui/tooltip";
import { COMPOSER_COPY } from "./constants";
import type { ComposerProps } from "./types";

export function ComposerAttachMenu({ composer: { fileInputRef, mode, setAttachment } }: ComposerProps) {
  return (
    <>
      <input
        ref={fileInputRef}
        type="file"
        accept={mode === "audio" ? "audio/*" : "image/*,video/*"}
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) setAttachment(file.name);
        }}
      />
      <DropdownMenu>
        <Tooltip>
          <TooltipTrigger asChild>
            <DropdownMenuTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon-lg"
                className="text-muted-foreground hover:bg-surface-hover hover:text-foreground"
                aria-label={COMPOSER_COPY.attach.ariaLabel}
              >
                <Paperclip weight="bold" className="size-3.75" />
              </Button>
            </DropdownMenuTrigger>
          </TooltipTrigger>
          <TooltipContent>{COMPOSER_COPY.attach.addReference}</TooltipContent>
        </Tooltip>
        <DropdownMenuContent align="start" className="w-56 p-1">
          <DropdownMenuLabel>{COMPOSER_COPY.attach.menuLabel}</DropdownMenuLabel>
          <DropdownMenuItem onSelect={() => fileInputRef.current?.click()}>
            <Upload weight="bold" className="text-muted-foreground" />
            {COMPOSER_COPY.attach.upload}
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={() => setAttachment(COMPOSER_COPY.attach.pastedName)}>
            <Plus weight="bold" className="text-muted-foreground" />
            {COMPOSER_COPY.attach.paste}
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/assets">
              <Layers3 weight="bold" className="text-muted-foreground" />
              {COMPOSER_COPY.attach.fromLibrary}
            </Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}
