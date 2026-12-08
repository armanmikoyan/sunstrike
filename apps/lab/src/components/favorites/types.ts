export type FavoriteButtonProps = {
  assetId: string;
  favorite: boolean;
  className?: string;
  /** Notified on the optimistic change and again if the server rejects it. */
  onChange?: (favorite: boolean) => void;
};
