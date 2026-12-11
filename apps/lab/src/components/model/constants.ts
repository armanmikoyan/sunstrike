/* One box per context: the mark is the model's anchor, and the logo keeps
   padding inside it so a bigger box reads as breathing room, not a bigger
   glyph. */
export const MODEL_MARK_SIZES = {
  sm: "size-7 rounded-md",
  md: "size-8 rounded-md",
  lg: "size-10 rounded-lg",
};

export const MODEL_MARK_LOGO_CLASSES = {
  sm: undefined,
  md: "size-4.5 rounded-md text-[0.625rem]",
  lg: "size-5 rounded-lg text-[0.6875rem]",
};

export const MODEL_LOGO_CLASSES = "size-4 shrink-0 rounded-sm object-contain";

export const MODEL_LOGO_FALLBACK_CLASSES =
  "flex size-4 shrink-0 items-center justify-center rounded-sm bg-surface-inset text-[0.5625rem] font-medium uppercase text-muted-foreground";

export const MODEL_LOGO_GLYPH_CLASSES = "size-2.5";
