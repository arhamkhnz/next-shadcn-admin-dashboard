export const screenGroups = [
  {
    name: "Dashboards",
    screens: [
      { name: "Business overview", label: "Overview", href: "/dashboard/default", icon: "default" },
      { name: "CRM", href: "/dashboard/crm", icon: "crm" },
      { name: "Finance", href: "/dashboard/finance", icon: "finance" },
      { name: "Analytics", href: "/dashboard/analytics", icon: "analytics" },
      { name: "Productivity", href: "/dashboard/productivity", icon: "productivity" },
      { name: "E-commerce", href: "/dashboard/ecommerce", icon: "ecommerce" },
      { name: "Academy", href: "/dashboard/academy", icon: "academy" },
      { name: "Logistics", href: "/dashboard/logistics", icon: "logistics" },
      { name: "Infrastructure", label: "Servers", href: "/dashboard/infrastructure", icon: "infrastructure" },
      { name: "File manager", label: "Files", href: "/dashboard/file-manager", icon: "file-manager" },
      {
        name: "Patient monitoring",
        label: "Patients",
        href: "/dashboard/patient-monitoring",
        icon: "patient-monitoring",
      },
      { name: "Crypto", href: "/dashboard/crypto", icon: "crypto" },
      { name: "Health & Fitness", href: "/dashboard/health-fitness", icon: "health-fitness" },
      { name: "Point of sale", href: "/dashboard/pos", icon: "pos" },
      { name: "HR", href: "/dashboard/hr", icon: "hr" },
    ],
  },
  {
    name: "Pages",
    screens: [
      { name: "Products", href: "/dashboard/products", icon: "products" },
      { name: "Mail", href: "/mail", icon: "mail" },
      { name: "Chat", href: "/chat", icon: "chat" },
      { name: "Calendar", href: "/dashboard/calendar", icon: "calendar" },
      { name: "Kanban board", label: "Kanban", href: "/dashboard/kanban", icon: "kanban" },
      { name: "Tasks", href: "/dashboard/tasks", icon: "tasks" },
      { name: "Invoice", href: "/dashboard/invoice", icon: "invoice" },
      { name: "Employee profile", label: "Profile", href: "/dashboard/profile", icon: "profile" },
      { name: "Users", href: "/dashboard/users", icon: "users" },
      { name: "Roles & permissions", label: "Permissions", href: "/dashboard/roles", icon: "roles" },
      { name: "Split-screen login", label: "Split login", href: "/auth/v1/login", icon: "login-split" },
      { name: "Branded login", href: "/auth/v2/login", icon: "login-branded" },
      { name: "Split-screen signup", label: "Split signup", href: "/auth/v1/register", icon: "signup-split" },
      { name: "Branded signup", href: "/auth/v2/register", icon: "signup-branded" },
    ],
  },
] as const;

export type Screen = (typeof screenGroups)[number]["screens"][number];
export type ScreenPath = Screen["href"];
export type ScreenIconName = Screen["icon"];

export const screens = screenGroups.flatMap<Screen>((group) => group.screens);
export const screenCount = screens.length;
