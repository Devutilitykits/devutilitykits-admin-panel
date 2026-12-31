# DevUtilityKits Admin Panel

A polished, responsive **React + TypeScript admin dashboard UI starter** with reusable components and sample pages for analytics, projects, customers, invoices, settings, security, and help center. Designed as a public GitHub demo and a base to customize for your own app.

<p align="center"><strong>Modern dashboard · Responsive · Search & sorting · Sample detail forms · React · TypeScript</strong></p>

## Screenshots

### Standalone Login page

![DevUtilityKits Admin Panel standalone login page](screenshots/login-page.webp)

The login screen is a dedicated full-screen page. It does not display the dashboard sidebar, workspace menu, or top navigation.

### Dashboard overview

![DevUtilityKits Admin Panel dashboard overview](screenshots/dashboard-overview.webp)

The dashboard screenshot shows the workspace sidebar, top navigation, summary cards, performance chart, recent projects, and activity feed.

> Screenshots use illustrative demo content and are included in the repository under `screenshots/`.

## Sample pages

- **Overview** — KPI cards, performance chart, project preview, and activity feed.
- **Analytics** — visitor/page-view metrics, traffic chart, audience summary, and traffic channel breakdown.
- **Projects** — searchable project list, status filter, sorting controls, progress and budget columns, and a project detail/edit sample form.
- **Customers** — searchable customer directory, status filter, sorting controls, company/contact information, and customer profile form.
- **Invoices** — searchable invoice list, status filter, sorting controls, amounts and due dates, and invoice detail/edit form.
- **Login** — responsive sign-in screen design for a future authentication integration.
- **Settings** — sample admin/workspace profile, timezone/language selectors, and notification preferences.
- **Security** — demo 2FA and login-alert toggles, security score cards, and sample session activity.
- **Help center** — searchable FAQ accordion, starter resources, and a demo support action.
- **Responsive navigation** — desktop sidebar and mobile drawer, plus sample sign-out navigation.

All records are **illustrative frontend demo data**. Search, status filters, sorting, form controls, FAQ search, and preference toggles work locally in the browser. There is no API, database, real authentication, real security monitoring, or persistent save functionality included. All analytics, sessions, customer/project/invoice records, and other page content are illustrative demo data.

## Project file structure

```text
devutilitykits-admin-panel/
├── index.html                 # Vite HTML entry
├── package.json               # Scripts and dependencies
├── vite.config.ts              # Vite configuration
├── tsconfig.json               # TypeScript configuration
├── LICENSE                     # MIT license (free to use)
├── README.md                   # Setup, screenshots, page guide, and troubleshooting
├── screenshots/
│   ├── login-page.webp         # Standalone login screen screenshot
│   └── dashboard-overview.webp # Main dashboard screenshot
└── src/
    ├── main.tsx                # React app entry point
    ├── App.tsx                 # Dashboard shell, navigation, page views, and standalone LoginPage component
    ├── styles.css              # Responsive dashboard and login styling
    ├── vite-env.d.ts           # Vite and CSS type declarations
    ├── components/
    │   └── UI.tsx              # Shared UI components
    └── data/
        └── sample.ts           # Illustrative demo records
```

The Login screen is rendered separately from the dashboard shell in `src/App.tsx`: when Login is active, it returns the dedicated login layout directly, without the dashboard sidebar or topbar. The `LoginPage` component currently lives in `App.tsx` rather than a separate file.

## License and cost

This starter project is **free to use** and is released under the **MIT License**. You may use, copy, modify, distribute, and include it in personal or commercial projects, subject to the license notice and conditions. See the included `LICENSE` file.

## Tech stack

- React 18
- TypeScript
- Vite
- Recharts
- Lucide React icons
- Custom responsive CSS

## Requirements

- Node.js 18 or newer (current LTS recommended)
- npm

## Install and run

```bash
# Clone the repository (replace YOUR-USERNAME with your GitHub username)
git clone https://github.com/YOUR-USERNAME/devutilitykits-admin-panel.git
cd devutilitykits-admin-panel

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open the local Vite URL, normally `http://localhost:5173`.

## Production build

```bash
npm run build
npm run preview
```


### Login and workspace branding demo

- A dedicated **Login** screen is included and is directly accessible from the left sidebar under Preferences as **Login page**. The **Sign out** item also opens the sample login screen. Submitting the form returns to the dashboard; it is not real authentication.
- **Settings → Workspace profile & branding** includes an editable **Title** field for the admin panel/workspace and an **Upload logo** control. Supported image formats include PNG, JPG/JPEG, SVG, WebP, and GIF. The selected logo displays a live preview and can be removed.
- These branding controls currently use client-side component state only. To retain settings after refresh, connect them to local storage or your application API; do not use this demo login for production security.

## Troubleshooting common build errors

### 1. Missing React / JSX type definitions

Errors such as:

- `Cannot find type definition file for 'react'`
- `Cannot find type definition file for 'react-dom'`
- `JSX element implicitly has type 'any' because no interface 'JSX.IntrinsicElements' exists`
- `Could not find a declaration file for module 'react'` or `react/jsx-runtime`

Usually mean the React type packages are missing or the dependency install is incomplete. From the project root, run:

```bash
npm install react@18.3.1 react-dom@18.3.1
npm install -D @types/react@18 @types/react-dom@18
```

Then verify the versions and packages:

```bash
npm ls react react-dom @types/react @types/react-dom
```

If npm reports an invalid or mismatched dependency tree, remove the local install and lockfile and reinstall (this recreates local dependencies; it does not change source files):

```bash
# Windows PowerShell
Remove-Item -Recurse -Force node_modules
Remove-Item -Force package-lock.json
npm install
npm run build
```

```bash
# macOS / Linux
rm -rf node_modules package-lock.json
npm install
npm run build
```

Keep `react` and `react-dom` on matching major versions. This starter targets React 18. Do not install React 19 unless you also update the project dependency versions and verify the types/build together.

### 2. JSX runtime / TypeScript configuration

The project uses the modern React JSX transform. In `tsconfig.json`, confirm:

```json
{
  "compilerOptions": {
    "jsx": "react-jsx",
    "moduleResolution": "Bundler",
    "strict": true,
    "noEmit": true,
    "types": ["vite/client"]
  },
  "include": ["src", "vite.config.ts"]
}
```

Do not add `react` or `react-dom` to the `types` array unless their matching `@types` packages are installed. React's JSX types are normally discovered automatically from the installed `@types/react` package.

### 3. CSS side-effect import errors

The app imports `./styles.css` from `src/main.tsx`. Ensure the file exists and `src/vite-env.d.ts` contains:

```ts
/// <reference types="vite/client" />
```

Also make sure `src` is included in `tsconfig.json`, then reinstall dependencies and run the build again if needed.

### 4. Clean install for persistent errors

Try the following in the project directory:

```bash
npm cache verify
npm install
npm run build
```

If the error remains, copy the **first complete error message** and the output of `npm ls react react-dom @types/react @types/react-dom typescript vite` when opening an issue. Fix the first root error before attempting to address downstream JSX errors.

## Project structure

```text
devutilitykits-admin-panel/
├── src/
│   ├── components/
│   │   └── UI.tsx          # Reusable Card, SectionTitle, Badge, StatCard
│   ├── data/
│   │   └── sample.ts       # Example chart and project data
│   ├── App.tsx             # Dashboard shell and sample page views
│   ├── main.tsx            # React entry point
│   ├── styles.css          # Responsive theme and page styles
│   └── vite-env.d.ts       # Vite / CSS type declarations
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── LICENSE
└── README.md
```

## Customization and next steps

- Update sample customers, invoices, projects, and chart series in `src/App.tsx` and `src/data/sample.ts`.
- Reuse the UI primitives in `src/components/UI.tsx` for additional screens.
- Adjust theme colors, spacing, typography, and breakpoints in `src/styles.css`.
- Integrate your API/database for real records and persistent changes.
- Add secure authentication and server-side authorization before using this UI for an actual admin system. The included login is a visual demo only.
- Add React Router or another routing solution if you want URL-based routes instead of the included client-side page navigation.

## DevUtilityKits

Explore more free online developer utilities and tools:

- **DevUtilityKits Website:** https://devutilitykits.com/
- **Browse Developer Tools:** https://devutilitykits.com/tools

## Contributing

Contributions and suggestions are welcome. Fork the repository, create a feature branch, make changes, and submit a pull request. Keep components reusable and responsive.

## License

Released under the MIT License. See `LICENSE`.

---

Made for developers by **DevUtilityKits** · https://devutilitykits.com/


### Dedicated Login Page
The Login page opens as a standalone full-screen screen. It intentionally does not render the dashboard sidebar, workspace navigation, or top header. Use the **Login page** entry in the sidebar to preview it; the demo sign-in button returns to the Overview page. This is a UI demonstration only and does not provide real authentication.
