# Contributing to Studio Admin

Thanks for showing interest in improving **Studio Admin** (repo: `next-shadcn-admin-dashboard`).  
This guide will help you set up your environment and understand how to contribute.

---

## Overview

This project is built with **Next.js 16**, **TypeScript**, **Tailwind CSS v4**, and **Shadcn UI**.  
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
| Dashboard redirect | `src/app/(external)/page.tsx` |
| Dashboard screens | `src/app/(main)/dashboard/<screen>/` |
| Shared dashboard header and sidebar | `src/app/(main)/dashboard/_components/` |
| Login and signup | `src/app/(main)/auth/` |
| Chat and Mail | `src/app/(main)/chat/` and `src/app/(main)/mail/` |
| Sidebar navigation items | `src/navigation/sidebar/sidebar-items.ts` |
| Shared components | `src/components/` |
| Shared hooks and utilities | `src/hooks/` and `src/lib/` |
| App settings | `src/config/app-config.ts` |
| Theme presets | `src/styles/presets/` |

---

## Getting Started

### Fork and Clone the Repository

1. Fork the Repository
   
   Click [here](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/fork) to fork the repository.

2. Clone the Repository  
   ```bash
   git clone https://github.com/YOUR_USERNAME/next-shadcn-admin-dashboard.git
   ```
   
3. Navigate into the Project  
   ```bash
   cd next-shadcn-admin-dashboard
   ```

4. **Install dependencies**
   ```bash
   npm install
   ```

5. **Run the dev server**
   ```bash
   npm run dev
   ```
   App will be available at [http://localhost:3000](http://localhost:3000).

---

## Contribution Flow

- Always create a new branch before working on changes:
  ```bash
  git checkout -b feature/my-update
  ```

- Use clear commit messages:
  ```bash
  git commit -m "feat: add finance dashboard screen"
  ```

- Open a Pull Request once ready.
- If your change adds a new UI screen or component, include a screenshot in your PR description.

---

## Guidelines

- Prefer **TypeScript types** over `any`
- Husky pre-commit hooks are enabled - linting and formatting run automatically when you commit, and if there are errors the commit will be blocked until they are fixed. 
- Follow **Shadcn UI** style & Tailwind v4 conventions
- Keep accessibility in mind (ARIA, keyboard nav)
- Use clear commit messages with conventional prefixes (`feat:`, `fix:`, `chore:`, etc.)
- Avoid unnecessary dependencies — prefer existing utilities where possible

---

## Submitting PRs

- Open a Pull Request once your changes are ready.  
- Ensure your branch is up to date with `main` before submitting.  
- Reference any related issue in your PR for context.

---

## Questions & Support

- Report bugs, suggestions, or issues via [GitHub Issues](https://github.com/arhamkhnz/next-shadcn-admin-dashboard/issues)

---

Your contributions keep this project growing. 🚀

**Happy Vibe Coding!**
