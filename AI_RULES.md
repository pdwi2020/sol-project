# AI Development Rules

This document outlines the tech stack and coding conventions for this project to ensure consistency and maintainability.

## Tech Stack

-   **Framework**: [Next.js](https://nextjs.org/) (using the App Router)
-   **Language**: [TypeScript](https://www.typescriptlang.org/)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/) for all component and layout styling.
-   **UI Components**: Custom-built React components. There is no component library like Material-UI or Ant Design.
-   **Icons**: [Font Awesome](https://fontawesome.com/) is the primary icon library.
-   **Theming**: [next-themes](https://github.com/pacocoursey/next-themes) is used for handling light and dark mode.
-   **Linting**: ESLint with the `eslint-config-next` configuration.
-   **Package Manager**: Bun is the preferred package manager.

## Library and Component Guidelines

### Styling

-   **Primary Method**: Use Tailwind CSS utility classes directly in your JSX.
-   **Custom CSS**: Avoid writing custom CSS files. Global styles are defined in `src/app/globals.css` and should only be modified for base styles, CSS variables, or animations.
-   **Component Libraries**: Do not install third-party component libraries like Material-UI, Ant Design, or Chakra UI. Build components from scratch using Tailwind CSS.

### Components

-   **Structure**: Create small, single-purpose components.
-   **File Location**: All reusable components should be placed in the `src/components` directory, organized into subdirectories by feature (e.g., `auth`, `dashboard`).
-   **Pages**: Page components are located in the `src/app` directory, following the Next.js App Router conventions.

### Icons

-   **Primary Library**: Use icons from the `@fortawesome/react-fontawesome` package. It is already configured for the project.
-   **Consistency**: While Heroicons are used in one component, prefer Font Awesome for all new icons to maintain consistency.

### Routing

-   **Navigation**: Use the `next/link` component for all internal navigation to leverage Next.js's client-side routing.
-   **File-based Routing**: Adhere to the Next.js App Router file-based routing system for creating new pages and layouts.

### State Management

-   **Local State**: Use React's built-in `useState` and `useReducer` hooks for component-level state.
-   **Global State**: For now, avoid introducing a global state management library (like Redux or Zustand). If global state is needed, use React Context first.