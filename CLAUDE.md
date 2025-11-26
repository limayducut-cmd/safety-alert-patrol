# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Next.js project bootstrapped with `create-next-app`. It uses React and TypeScript for building a web application. The project incorporates Material-UI components and TailwindCSS for styling.

## Common Development Tasks

### Running the Development Server

To start the development server, run the following command:

```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000).

### Building the Project

To build the project for production, use:

```bash
npm run build
```

### Starting the Production Server

To start the production server after building, use:

```bash
npm run start
```

The production server will run on port 3001.

### Linting

To run the linter, use:

```bash
npm run lint
```

### Editing Pages

You can start editing pages by modifying files in the `app` directory. For example, `app/page.tsx` is the main page. The pages auto-update as you edit the files.

## Project Structure

- `src/app/`: Contains the main application code
  - `page.tsx`: The main home page component
  - `services/page.tsx`: Services page
  - `layout.tsx`: Root layout with font configuration and Material Icons
  - `globals.css`: Global styles with TailwindCSS imports and custom animations
- `src/components/`: Reusable React components
  - `Card.tsx`: Multi-variant card component (image/icon variants)
  - `Nav.tsx`, `Footer.tsx`: Layout components
  - `NonprofitIntegrity.tsx`, `WhyChooseSAP.tsx`, `TrustedPartners.tsx`: Section components
- `public/`: Static assets (images)
- `next.config.js`: Next.js configuration with image domain allowlist and MUI transpilation
- `tsconfig.json`: TypeScript configuration with `@/*` path alias for `./src/*`

## Key Technologies and Libraries

- Next.js 14.2.33
- React 18.2.0
- TypeScript 5.3.3
- Material-UI (MUI) 5.15.6
- TailwindCSS 4.1.17
- ESLint 9.39.1

## Architecture Notes

### Image Handling
- `next/image` is configured to allow images from `www.figma.com` (Figma MCP assets) and `via.placeholder.com`
- SVG support is enabled with `dangerouslyAllowSVG: true`
- Local images are stored in `/public/` directory

### Styling Architecture
- **TailwindCSS v4**: Primary styling system using utility classes
- **Material-UI (MUI)**: Used for icons via `@mui/icons-material`
  - Material Symbols Outlined font loaded in layout
  - MUI packages are transpiled via `next.config.js`
- **Custom animations**: Marquee animation defined in `globals.css`
- **Component patterns**: Card component demonstrates multi-variant pattern (image/icon variants)

### Font Configuration
- Uses `next/font/google` with Inter and Roboto Mono
- Font variables: `--font-inter`, `--font-roboto-mono`

### Path Aliases
- `@/*` maps to `./src/*` for cleaner imports (configured in `tsconfig.json`)

## Deployment

The project is designed to be deployed on Vercel, but can be deployed to other platforms that support Next.js.

For more detailed information about Next.js features and API, refer to the [Next.js Documentation](https://nextjs.org/docs).
