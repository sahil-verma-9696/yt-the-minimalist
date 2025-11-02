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
        ].join(" "),
      textLogo: () =>
        ["text-2xl", "font-bold", "text-slate-600", "dark:text-slate-300"].join(
          " "
        ),
      logoutBtn: () =>
        ["bg-transparent", "text-red-400", "flex", "gap-2"].join(" "),
      loginBtn: () => [].join(" "),
    },
    styleObj: {},
  };
  return styles;
}
