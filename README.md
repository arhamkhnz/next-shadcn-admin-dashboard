# Studio Admin

A free, open-source admin dashboard template with 29 ready-to-use screens, built with Next.js, TypeScript, Tailwind CSS, and shadcn/ui. Start with one screen or use them all.

[![Open demo](./media/open-demo.svg)](https://studio-admin.arhamkhnz.com/dashboard/default)&ensp;[![Get started](./media/get-started.svg)](#getting-started)

[![Studio Admin in dark mode showing revenue, customer activity, and account growth](./media/default/default-dark.webp)](https://studio-admin.arhamkhnz.com/dashboard/default)

Most admin templates I came across, free or paid, felt cluttered, outdated, or too rigid. I wanted something clean and minimal, with the flexibility to change themes, fonts, and layouts without touching the code. So I built Studio Admin.

## Features

- 29 ready-to-use screens across five editions
- Responsive layouts with light, dark, and system modes
- 4 theme presets, 19 fonts, and 3 sidebar styles
- Interactive charts, filterable tables, and forms
- Global search, adjustable content width, and a collapsible sidebar
- Sample data included, with no database or API keys required
- Free for personal and commercial use under the [MIT License](./LICENSE)

## Editions

All five editions include the same screens. Choose the one that fits your team's tech stack and project requirements.

| Framework | UI library | Repository |
| --- | --- | --- |
| Next.js | Radix UI | **Current repository** |
| Next.js | Base UI | [View on GitHub ↗](https://github.com/arhamkhnz/next-shadcn-admin-dashboard-baseui) |
| Next.js | React Aria | [View on GitHub ↗](https://github.com/arhamkhnz/next-shadcn-admin-dashboard-aria) |
| Next.js | UI SDK | [View on GitHub ↗](https://github.com/arhamkhnz/next-shadcn-admin-dashboard-uisdk) |
| TanStack Start | Base UI | [View on GitHub ↗](https://github.com/arhamkhnz/tanstack-shadcn-admin-dashboard) |

> Looking for the landing page? [Live preview ↗](https://studio-admin.arhamkhnz.com/) · [Source code ↗](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/tree/demo/src/app/%28external%29)

## Screens

Select the **GitHub icon** on a screen to view its source.

- [Overview](https://studio-admin.arhamkhnz.com/dashboard/default)
- [CRM](https://studio-admin.arhamkhnz.com/dashboard/crm)
- [Finance](https://studio-admin.arhamkhnz.com/dashboard/finance)
- [Analytics](https://studio-admin.arhamkhnz.com/dashboard/analytics)
- [Productivity](https://studio-admin.arhamkhnz.com/dashboard/productivity)
- [E-commerce](https://studio-admin.arhamkhnz.com/dashboard/ecommerce)
- [Academy](https://studio-admin.arhamkhnz.com/dashboard/academy)
- [Logistics](https://studio-admin.arhamkhnz.com/dashboard/logistics)
- [Infrastructure](https://studio-admin.arhamkhnz.com/dashboard/infrastructure)
- [File manager](https://studio-admin.arhamkhnz.com/dashboard/file-manager)
- [Patient monitoring](https://studio-admin.arhamkhnz.com/dashboard/patient-monitoring)
- [Crypto](https://studio-admin.arhamkhnz.com/dashboard/crypto)
- [Health & Fitness](https://studio-admin.arhamkhnz.com/dashboard/health-fitness)
- [Point of sale](https://studio-admin.arhamkhnz.com/dashboard/pos)
- [HR](https://studio-admin.arhamkhnz.com/dashboard/hr)
- [Products](https://studio-admin.arhamkhnz.com/dashboard/products)
- [Mail](https://studio-admin.arhamkhnz.com/mail)
- [Chat](https://studio-admin.arhamkhnz.com/chat)
- [Calendar](https://studio-admin.arhamkhnz.com/dashboard/calendar)
- [Kanban](https://studio-admin.arhamkhnz.com/dashboard/kanban)
- [Tasks](https://studio-admin.arhamkhnz.com/dashboard/tasks)
- [Invoice](https://studio-admin.arhamkhnz.com/dashboard/invoice)
- [Profile](https://studio-admin.arhamkhnz.com/dashboard/profile)
- [Users](https://studio-admin.arhamkhnz.com/dashboard/users)
- [Roles & permissions](https://studio-admin.arhamkhnz.com/dashboard/roles)
- [Split-screen login](https://studio-admin.arhamkhnz.com/auth/v1/login)
- [Branded login](https://studio-admin.arhamkhnz.com/auth/v2/login)
- [Split-screen signup](https://studio-admin.arhamkhnz.com/auth/v1/register)
- [Branded signup](https://studio-admin.arhamkhnz.com/auth/v2/register)

_\* The demo uses sample data. To enable sign-in and permissions, connect your own authentication provider and backend._

### Roadmap

- Restaurant dashboard
- Hotel dashboard
- Role-based access control
- Multi-tenancy support

## Getting started

### Deploy with Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Farhamkhnz%2Fnext-shadcn-admin-dashboard)

### Run locally

We recommend Node.js 22.22.1 or later and npm.

Run the following commands for the Next.js + Radix UI edition.

```bash
git clone https://github.com/arhamkhnz/next-shadcn-admin-dashboard.git
cd next-shadcn-admin-dashboard
npm install
npm run dev
```

Open [localhost:3000](http://localhost:3000) or the URL shown in your terminal.

Questions about setup or customization? [Read the FAQ ↗](https://studio-admin.arhamkhnz.com/#faq)

<details>
<summary>Previous versions</summary>

- [Next.js 15](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/tree/archive/next15) - the version before the upgrade to Next.js 16 and React Compiler.
- [Next.js 14 with Tailwind CSS v3](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/tree/archive/next14-tailwindv3) - an older version with a different theme.
- [Legacy dashboards](./src/app/%28main%29/dashboard/%28legacy%29) - earlier versions of Overview, CRM, Finance, and Analytics.

</details>

## Tech stack

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS v4, shadcn/ui, Radix UI
- TanStack Table, Recharts
- React Hook Form, Zod, Zustand
- Biome, Husky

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

Open **Preferences** in the [dashboard](https://studio-admin.arhamkhnz.com/dashboard/default) to change the theme, font, and layout.

- Update your app name, website URL, and repository in `src/config/app-config.ts`.
- Set `showScreenGuide` to `false` to disable screen guides.

## Contributing

Please read the [contribution guidelines](./CONTRIBUTING.md) before opening a pull request.

- For dashboard changes, target `main` in this repository.
- For changes to the [Studio Admin landing page](https://studio-admin.arhamkhnz.com/), target `demo` in the [primary Next.js + Radix UI repository](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/tree/demo).

Have a screen or feature in mind? [Open an issue ↗](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/issues/new)

## Support the project

❤️ [Sponsor Studio Admin](https://github.com/sponsors/arhamkhnz) and I’ll feature your name or logo here in the README.

## License

Released under the [MIT License](./LICENSE).

---

Built by [@arhamkhnz](https://arhamkhnz.com). Analytics by [Kobbe.io](https://kobbe.io).
