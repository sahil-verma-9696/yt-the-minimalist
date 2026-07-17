export function useStyle() {
  const styles = {
    classes: {
      pageLinks: ["flex", "flex-col", "gap-2"].join(" "),
      pageLink: [
        "dark:hover:bg-violet-600",
        "dark:hover:text-white",
        "flex",
        "gap-2",
        "hover:bg-slate-200",
        "px-2 py-1",
        "rounded-md",
      ].join(" "),
      sidebar: [
        "flex",
        "flex-col",
        "text-slate-600 dark:text-slate-300",
        "w-fit",
        "h-screen",
        "px-4 py-2",
        "gap-2",
        "shrink-0",
      ].join(" "),
      sidebarHeader: ["flex", "items-center", "gap-2"].join(" "),
      subscriptionList: ["flex", "flex-col", "gap-2"].join(" "),
      subscriptionListHeading: [
        "text-lg",
        "font-semibold",
        "dark:text-violet-500",
        "dark:hover:text-violet-600",
        "select-none",
      ].join(" "),
      subscriptionListItem: ["flex", "items-center", "gap-2"].join(" "),
    },
    styleObj: {},
  };
  return styles;
}
