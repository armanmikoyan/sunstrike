import type { HeadingProps } from "@/components/page-header/types";

export type SectionHeaderProps = HeadingProps & {
  /** `display` doubles the headline size for the homepage feature sections. */
  size?: "default" | "display";
};
