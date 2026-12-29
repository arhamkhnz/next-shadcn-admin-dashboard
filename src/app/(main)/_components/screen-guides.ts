import type { screenGroups } from "@/app/(external)/_components/screens/screen-groups";

type ScreenPath = (typeof screenGroups)[number]["screens"][number]["href"];

type Guide = {
  title: string;
  description: string;
  sampleData?: string;
};

export const screenGuides: Record<string, Guide | undefined> = {
  "/dashboard/default": {
    title: "Business overview",
    description: "Track revenue, review signups, and find overdue payments.",
    sampleData: "_components/data.json",
  },
  "/dashboard/crm": {
    title: "CRM dashboard",
    description: "Track your sales pipeline, spot deals at risk, and review upcoming meetings.",
    sampleData: "_components/opportunities-table/data.json",
  },
  "/dashboard/finance": {
    title: "Personal finances",
    description: "Compare income and spending, then check which bills are due next.",
  },
  "/dashboard/analytics": {
    title: "Web analytics",
    description: "See where visitors come from and which pages they spend time on.",
  },
  "/dashboard/productivity": {
    title: "Productivity",
    description: "Check off today’s tasks and track progress toward your weekly goals.",
  },
  "/dashboard/ecommerce": {
    title: "E-commerce",
    description: "Check sales, review stock levels, and spot orders that need attention.",
    sampleData: "_components/recent-orders-table/data.json",
  },
  "/dashboard/academy": {
    title: "Academy",
    description: "Check your teaching schedule and see how many assignments are overdue.",
  },
  "/dashboard/logistics": {
    title: "Shipment tracking",
    description: "Follow shipments on the map and spot delays or customs holds.",
    sampleData: "_components/shipment-data.ts",
  },
  "/dashboard/infrastructure": {
    title: "Infrastructure",
    description: "Compare uptime and resource usage across staging and production.",
    sampleData: "_components/infrastructure-data.ts",
  },
  "/dashboard/file-manager": {
    title: "File manager",
    description: "Browse files in a grid or list and see who owns each one.",
    sampleData: "_components/data.ts",
  },
  "/dashboard/patient-monitoring": {
    title: "Patient monitoring",
    description: "Explore simulated vital signs, ECG waveforms, and patient alerts.",
    sampleData: "_components/data.ts",
  },
  "/dashboard/crypto": {
    title: "Crypto portfolio",
    description: "Track your holdings and compare monthly gains and losses.",
    sampleData: "_components/data.ts",
  },
  "/dashboard/health-fitness": {
    title: "Health & Fitness",
    description: "Review your daily activity, nutrition, heart rate, and sleep in one place.",
    sampleData: "_components/heart-data.ts",
  },
  "/dashboard/pos": {
    title: "Point of sale",
    description: "Build an order, apply a discount, and try a simulated checkout.",
    sampleData: "_components/data.ts",
  },
  "/dashboard/hr": {
    title: "HR dashboard",
    description: "Review attendance, overtime, and hiring progress.",
    sampleData: "_components/data.ts",
  },
  "/dashboard/products": {
    title: "Product catalog",
    description: "Find products by name or SKU and check prices and stock levels.",
    sampleData: "_components/data.ts",
  },
  "/mail": {
    title: "Email inbox",
    description: "Find pinned emails and read messages without leaving your inbox.",
    sampleData: "_components/data.tsx",
  },
  "/chat": {
    title: "Support chat",
    description: "Read customer conversations and draft replies or internal notes.",
    sampleData: "_components/data.ts",
  },
  "/dashboard/calendar": {
    title: "Event calendar",
    description: "See meetings and deadlines by day, week, or month.",
    sampleData: "_components/events-data.ts",
  },
  "/dashboard/kanban": {
    title: "Kanban board",
    description: "Drag tasks between columns as they move from idea to release.",
    sampleData: "_components/data.ts",
  },
  "/dashboard/tasks": {
    title: "Task manager",
    description: "Filter tasks by status and priority to decide what to tackle next.",
    sampleData: "_components/data.ts",
  },
  "/dashboard/invoice": {
    title: "Invoice generator",
    description: "Add line items, preview the total, and print a client invoice.",
    sampleData: "_components/data.ts",
  },
  "/dashboard/profile": {
    title: "Employee profile",
    description: "Review an employee’s job details, documents, and upcoming time off.",
    sampleData: "_components/profile-data.ts",
  },
  "/dashboard/users": {
    title: "User directory",
    description: "Find teammates, check their roles, and see pending invitations.",
    sampleData: "_components/data.tsx",
  },
  "/dashboard/roles": {
    title: "Roles and permissions",
    description: "Compare permissions and see which roles need review.",
    sampleData: "_components/roles-table/data.ts",
  },
  "/auth/v1/login": {
    title: "Split-screen login",
    description: "Preview a login form with a welcome panel on larger screens.",
  },
  "/auth/v1/register": {
    title: "Split-screen signup",
    description: "See how the signup form switches to a single column on mobile.",
  },
  "/auth/v2/login": {
    title: "Branded login",
    description: "Preview a login form alongside your logo, tagline, and support details.",
  },
  "/auth/v2/register": {
    title: "Branded signup",
    description: "Introduce your product and offer setup tips beside the signup form.",
  },
} satisfies Record<ScreenPath, Guide>;
