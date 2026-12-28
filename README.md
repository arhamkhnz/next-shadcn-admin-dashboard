# Studio Admin

A free, open-source admin dashboard template built with Next.js, TypeScript, Tailwind CSS, and shadcn/ui. Start with one screen or use them all.

[**Live demo ↗**](https://studio-admin.arhamkhnz.com/dashboard/default) · [Website](https://studio-admin.arhamkhnz.com) · [Screens](#screens) · [Editions](#editions) · [Getting started](#getting-started) · [FAQ](https://studio-admin.arhamkhnz.com/#faq) · [Sponsor](https://github.com/sponsors/arhamkhnz)

<a href="https://studio-admin.arhamkhnz.com/dashboard/default">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./media/default/default-dark.webp">
    <img src="./media/default/default-light.webp" alt="Studio Admin dashboard showing revenue, customer activity, and layout preferences">
  </picture>
</a>

Most admin templates I came across, free or paid, felt cluttered, outdated, or too rigid. I wanted something clean and minimal, with the flexibility to change themes, fonts, and layouts without touching the code. So I built Studio Admin.

## Features

- 28 ready-to-use screens across four editions
- Responsive layouts with light, dark, and system modes
- 4 theme presets, 19 fonts, and 3 sidebar styles
- Interactive charts, filterable tables, and forms
- Global search, adjustable content width, and a collapsible sidebar
- Sample data included, with no database or API keys required
- Free for personal and commercial use under the [MIT License](./LICENSE)

## Editions

All four editions include the same screens. Choose the one that fits your team's tech stack and project requirements.

| Framework | UI library | Repository |
| --- | --- | --- |
| Next.js | Radix UI | **Current repository** |
| Next.js | Base UI | [View on GitHub ↗](https://github.com/arhamkhnz/next-shadcn-admin-dashboard-baseui) |
| Next.js | React Aria | [View on GitHub ↗](https://github.com/arhamkhnz/next-shadcn-admin-dashboard-aria) |
| TanStack Start | Base UI | [View on GitHub ↗](https://github.com/arhamkhnz/tanstack-shadcn-admin-dashboard) |

## Screens

Open a screen in the demo, then select **Code & editions** to view its source and sample data where available.

### Dashboards

| Screen | What's included |
| --- | --- |
| [Overview ↗](https://studio-admin.arhamkhnz.com/dashboard/default) | Revenue, customer growth, and overdue payments |
| [CRM ↗](https://studio-admin.arhamkhnz.com/dashboard/crm) | Sales pipeline, deals at risk, and upcoming meetings |
| [Finance ↗](https://studio-admin.arhamkhnz.com/dashboard/finance) | Income, spending, and upcoming bills |
| [Analytics ↗](https://studio-admin.arhamkhnz.com/dashboard/analytics) | Traffic sources, popular pages, and simulated visitor activity |
| [Productivity ↗](https://studio-admin.arhamkhnz.com/dashboard/productivity) | Daily tasks and progress toward weekly goals |
| [E-commerce ↗](https://studio-admin.arhamkhnz.com/dashboard/ecommerce) | Sales, inventory, and orders awaiting payment or fulfillment |
| [Academy ↗](https://studio-admin.arhamkhnz.com/dashboard/academy) | Teaching schedules and overdue assignments |
| [Logistics ↗](https://studio-admin.arhamkhnz.com/dashboard/logistics) | Shipment map, delivery delays, and customs holds |
| [Infrastructure ↗](https://studio-admin.arhamkhnz.com/dashboard/infrastructure) | Uptime and resource usage across staging and production |
| [File manager ↗](https://studio-admin.arhamkhnz.com/dashboard/file-manager) | Grid and list views, file details, and ownership |
| [Patient monitoring ↗](https://studio-admin.arhamkhnz.com/dashboard/patient-monitoring) | Simulated vital signs, ECG waveforms, and alerts |
| [Crypto ↗](https://studio-admin.arhamkhnz.com/dashboard/crypto) | Portfolio holdings, price trends, and monthly gains and losses |
| [Point of sale ↗](https://studio-admin.arhamkhnz.com/dashboard/pos) | Orders, discounts, and simulated checkout |
| [HR ↗](https://studio-admin.arhamkhnz.com/dashboard/hr) | Attendance, overtime, and hiring progress |

### Apps & pages

| Screen | What's included |
| --- | --- |
| [Products ↗](https://studio-admin.arhamkhnz.com/dashboard/products) | Product catalog, pricing, and stock levels |
| [Mail ↗](https://studio-admin.arhamkhnz.com/mail) | Inbox, pinned messages, and attachments |
| [Chat ↗](https://studio-admin.arhamkhnz.com/chat) | Customer conversations, replies, and internal notes |
| [Calendar ↗](https://studio-admin.arhamkhnz.com/dashboard/calendar) | Daily, weekly, and monthly event views |
| [Kanban ↗](https://studio-admin.arhamkhnz.com/dashboard/kanban) | Drag-and-drop task board |
| [Tasks ↗](https://studio-admin.arhamkhnz.com/dashboard/tasks) | Task lists with status and priority filters |
| [Invoice ↗](https://studio-admin.arhamkhnz.com/dashboard/invoice) | Invoice creation, live preview, and printing |
| [Profile ↗](https://studio-admin.arhamkhnz.com/dashboard/profile) | Employee details, documents, and upcoming time off |
| [Users ↗](https://studio-admin.arhamkhnz.com/dashboard/users) | Team members, roles, and pending invitations |
| [Roles & permissions ↗](https://studio-admin.arhamkhnz.com/dashboard/roles) | Role owners, access levels, and review status |

### Authentication

| Layout | Login | Register |
| --- | --- | --- |
| Split screen | [Preview login ↗](https://studio-admin.arhamkhnz.com/auth/v1/login) | [Preview signup ↗](https://studio-admin.arhamkhnz.com/auth/v1/register) |
| Branded | [Preview login ↗](https://studio-admin.arhamkhnz.com/auth/v2/login) | [Preview signup ↗](https://studio-admin.arhamkhnz.com/auth/v2/register) |

> [!NOTE]
> The demo uses sample data. The login and signup forms validate input without creating accounts or starting sessions. For production, connect your own backend and authentication provider, and enforce permissions on your server.

<details>
<summary>Roadmap</summary>

- Healthcare, restaurant, and hotel dashboards
- Role-based access control and multi-tenancy support

</details>

## Getting started

### Deploy with Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Farhamkhnz%2Fnext-shadcn-admin-dashboard)

### Run locally

With Node.js and npm installed, run the following commands for the Next.js + Radix UI edition.

```bash
git clone https://github.com/arhamkhnz/next-shadcn-admin-dashboard.git
cd next-shadcn-admin-dashboard
npm install
npm run dev
```

Open [localhost:3000](http://localhost:3000) or the URL shown in your terminal.

<details>
<summary>Previous versions</summary>

- [Next.js 15](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/tree/archive/next15) — the version before the upgrade to Next.js 16 and React Compiler.
- [Next.js 14 with Tailwind CSS v3](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/tree/archive/next14-tailwindv3) — an older version with a different theme.
- [Legacy dashboards](./src/app/%28main%29/dashboard/%28legacy%29) — earlier versions of Overview, CRM, Finance, and Analytics.

</details>

## Tech stack

| Category | Technology |
| --- | --- |
| Framework | Next.js 16 with App Router, React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Components | shadcn/ui, Radix UI |
| Charts | Recharts |
| Tables | TanStack Table |
| Forms and validation | React Hook Form, Zod |
| State management | Zustand |
| Tooling | Biome, Husky |

## Project structure

Each screen keeps its components, data, and logic close to its route. Shared components and utilities live outside the route folders.

```text
src/
├── app/
│   ├── (external)/         Landing page
│   └── (main)/
│       ├── dashboard/      Dashboard screens
│       ├── auth/           Login and signup layouts
│       ├── chat/           Chat
│       └── mail/           Mail
├── components/             Shared components
├── config/                 Application settings
├── hooks/                  Shared hooks
├── lib/                    Utilities and preferences
├── navigation/             Sidebar navigation
└── styles/                 Themes and presets
```

See the [Next Colocation Template](https://github.com/arhamkhnz/next-colocation-template) for more examples of this structure.

## Customization

Open **Preferences** from the gear icon in the [dashboard](https://studio-admin.arhamkhnz.com/dashboard/default) to try different themes, fonts, and layouts.

| What to change | Where to look |
| --- | --- |
| App name, URL, and the Code & editions menu | [`src/config/app-config.ts`](./src/config/app-config.ts) |
| Sidebar navigation | [`src/navigation/sidebar/sidebar-items.ts`](./src/navigation/sidebar/sidebar-items.ts) |
| Default theme, font, and layout | [`src/lib/preferences/preferences-config.ts`](./src/lib/preferences/preferences-config.ts) |
| Theme presets | [`src/styles/presets/`](./src/styles/presets/) |
| Available fonts | [`src/lib/fonts/registry.ts`](./src/lib/fonts/registry.ts) |

The default theme uses shadcn/ui's neutral palette. Tangerine, Brutalist, and Soft Pop take inspiration from [tweakcn](https://tweakcn.com).

Looking for individual blocks? Explore [Studio Blocks ↗](https://studio-blocks.arhamkhnz.com/).

## Contributing

Contributions are welcome. Please read the [contribution guidelines](./CONTRIBUTING.md) before opening a pull request.

If you're working from a fork or an older clone, review the latest changes before syncing. Some updates may include breaking changes.

Have a screen or feature in mind? [Open an issue ↗](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/issues/new)

## Support the project

The demo says I made $1,250. My bank disagrees.

[❤️ Sponsor Studio Admin](https://github.com/sponsors/arhamkhnz)

## License

Released under the [MIT License](./LICENSE).

---

Built by [@arhamkhnz](https://arhamkhnz.com). Analytics by [Kobbe.io](https://kobbe.io).
