import type { ReactNode, Ref } from "react";
import type { Icon as LucideIcon } from "@phosphor-icons/react";
import type { MediaItem } from "@/components/media-card/types";
import type { SiteNavFeatureSeed } from "@/components/site/types";
import type { useMegaMenu } from "./hooks";

export type OnCloseProps = {
  onClose: () => void;
};

export type Notification = {
  id: string;
  generationId: string;
  type: string;
  readAt: string | null;
  createdAt: string;
};

export type MenuFeature = {
  name: string;
  description: string;
  href: string;
  icon: LucideIcon;
};

export type SerializedMegaMenu = {
  key: string;
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  cta: string;
  features: SiteNavFeatureSeed[];
  previews: MediaItem[];
};

export type MegaMenu = {
  key: string;
  label: string;
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  cta: string;
  features: MenuFeature[];
  previews: MediaItem[];
};

export type MegaMenuCloseProps = {
  menu: MegaMenu;
  onClose: () => void;
};

export type MegaMenuPanelProps = MegaMenuCloseProps & {
  menus: MegaMenu[];
  left: number;
  width: number;
};

export type TopNavProps = {
  onOpenMenu: () => void;
  menuButtonRef?: Ref<HTMLButtonElement>;
  menus?: SerializedMegaMenu[];
  balance?: number;
  notifications?: Notification[];
  sessionSlot?: ReactNode;
};

export type MegaMenuIntroProps = MegaMenuCloseProps;

export type MegaMenuFeaturesProps = OnCloseProps & {
  features: MenuFeature[];
};

export type MegaMenuPreviewsProps = OnCloseProps & {
  previews: MediaItem[];
  features: MenuFeature[];
  /** Only the visible menu plays clips; the stacked hidden menus stay on posters. */
  active: boolean;
};

export type MegaMenuFooterProps = OnCloseProps;

export type MegaMenuControls = ReturnType<typeof useMegaMenu>;

export type NavMenuLinksProps = {
  menus: MegaMenu[];
  menu: MegaMenuControls;
};
