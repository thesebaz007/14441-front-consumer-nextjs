export const NAV = [
  { href: "/", label: "Overview", icon: "layout" },
  { href: "/teams", label: "Teams y miembros", icon: "users" },
  { href: "/pulls", label: "Pull requests", icon: "pr" },
  { href: "/branches", label: "Ramas stale", icon: "branch" },
  { href: "/docs", label: "Documentación", icon: "book" },
  { href: "/ops", label: "Operaciones", icon: "zap" },
  { href: "/status", label: "Estado del portal", icon: "activity" },
] as const;

export type NavIcon = (typeof NAV)[number]["icon"];
