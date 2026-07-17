export function useStyle() {
  const styles = {
    classes: {
      navbar: () =>
        [
          "flex",
          "items-center",
          "w-full",
          "justify-between",
          "px-4",
          "py-2",
          "dark:bg-[#131416]",
        ].join(" "),
      textLogo: () =>
        [
          "text-2xl",
          "font-bold",
          "text-slate-500",
          "dark:text-violet-500",
          "dark:hover:text-violet-600",
          "hover:text-slate-600",
          "text-shadow-sm",
        ].join(" "),
      logoutBtn: () =>
        ["bg-transparent", "text-red-400", "flex", "gap-2"].join(" "),
      loginBtn: () =>
        [
          "bg-slate-100",
          "dark:bg-violet-800",
          "dark:hover:bg-violet-900",
          "dark:text-white",
          "focus:ring-offset-2",
          "focus:ring",
          "font-semibold",
          "hover:bg-slate-200",
          "hover:ring-offset-2",
          "dark:hover:ring-offset-[#131416]",
          "hover:ring",
          "dark:hover:ring-violet-600",
          "hover:text-slate-600",
          "dark:hover:text-white",
          "rounded-md",
          "shadow-sm",
          "text-slate-500",
        ].join(" "),
    },
    styleObj: {},
  };
  return styles;
}
