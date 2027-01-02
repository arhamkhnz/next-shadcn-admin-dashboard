# Contributing to Studio Admin

Thanks for helping improve the **Next.js + Radix UI** edition of Studio Admin.
This guide will help you set up your environment and understand how to contribute.

---

## Overview

This project is built with **Next.js 16**, **TypeScript**, **Tailwind CSS v4**, and **shadcn/ui**.  
The goal is to keep the codebase modular, scalable, and easy to extend.

---

## Project Layout

See the [project structure](./README.md#project-structure) for an overview of `src/`.

Keep each screen's code in its route folder. For example, the [CRM dashboard](./src/app/%28main%29/dashboard/crm)
uses `page.tsx` to assemble the screen and `_components/` for its components, sample data, and schemas.
Move code to a shared folder when another feature needs it.

### Where to Contribute

| Area | Path |
| --- | --- |
| Root layout and providers | `src/app/layout.tsx` |
| Landing page | `src/app/(external)/` |
| Dashboard screens | `src/app/(main)/dashboard/<screen>/` |
| Shared dashboard header and sidebar | `src/app/(main)/dashboard/_components/` |
| Login and signup | `src/app/(main)/auth/` |
| Chat and Mail | `src/app/(main)/chat/` and `src/app/(main)/mail/` |
| Sidebar navigation items | `src/navigation/sidebar/sidebar-items.ts` |
| Shared components | `src/components/` |
| Shared hooks and utilities | `src/hooks/` and `src/lib/` |
| Server functions | `src/server/` |
| Shared stores | `src/stores/` |
| App settings | `src/config/app-config.ts` |
| Screen guides | `src/app/(main)/_components/screen-guides.ts` |
| Edition links | `src/app/(external)/_components/editions/edition-options.tsx` |
| Theme presets | `src/styles/presets/` |

### Screen guides and editions

- In [screen-guides.ts](./src/app/%28main%29/_components/screen-guides.ts), use the screen’s URL path as the key and provide a `title` and `description`.
  The optional `sampleData` path is relative to the screen’s folder. For example, `/dashboard/default` uses `_components/data.json`.
- Edit edition names, icons, and repository links in [edition-options.tsx](./src/app/%28external%29/_components/editions/edition-options.tsx).
  The current edition uses `APP_CONFIG.repository` from [app-config.ts](./src/config/app-config.ts).
- Set `APP_CONFIG.showScreenGuide` to `false` to hide screen guides while keeping the Editions menu in the dashboard header.

---

## Getting Started

### Choose a pull request target

- **Dashboard changes** go to `main` in this repository.
- **[Landing page changes](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/tree/demo/src/app/%28external%29)** go to the [`demo` branch of the primary Next.js + Radix UI repository](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/tree/demo).

Fork and clone the repository for your change. The setup steps below use this dashboard edition as the example.

### Fork and Clone the Repository

1. [Fork the repository](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/fork).

2. Clone your fork.
   ```bash
   git clone https://github.com/YOUR_USERNAME/next-shadcn-admin-dashboard.git
   ```

3. Open the project folder.
   ```bash
   cd next-shadcn-admin-dashboard
   ```

4. Install dependencies.
   ```bash
   npm install
   ```

5. Start the development server.
   ```bash
   npm run dev
   ```

   The app will be available at [http://localhost:3000](http://localhost:3000).

---

## Contribution Flow

- Switch to your target branch, then create a branch for your changes.
  ```bash
  git checkout -b feature/my-update
  ```

- Use a conventional commit message.
  ```bash
  git commit -m "feat: add finance dashboard screen"
  ```

---

## Guidelines

- Use precise TypeScript types and avoid `any`.
- Keep screen-specific components in the route’s `_components/` folder.
- Follow shadcn/ui, Radix UI, and Tailwind CSS v4 conventions.
- Make controls accessible with keyboard navigation, visible focus states, and labels.
- Reuse existing utilities before adding dependencies.
- The Husky pre-commit hook generates theme presets and runs Biome on staged files.

---

## Submitting PRs

- Make sure your branch is up to date with the target branch before submitting.
- Describe the change and link any related issue.
- Include screenshots for new screens and visual changes, including mobile and dark mode when relevant.

---

## Questions & Support

- Report bugs, suggestions, or issues via [GitHub Issues](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/issues)

---

Your contributions keep this project growing. 🚀

**Happy Vibe Coding!**
