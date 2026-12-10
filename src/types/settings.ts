/** Global UI settings store: whether the mobile layout is active, and its updater. */
export type Settings = {
  isMobile: boolean;
  updateIsMobile: (isMobile: boolean) => void;
};
