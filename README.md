# Ondrix

A secure, anonymous messaging network with real-time routing visualization built with React + Vite.

## Features

- **Secure Chat** — end-to-end encrypted messaging with per-message route inspection
- **Network Monitor** — live visualization of relay nodes, routing paths, and latency metrics
- **Dashboard** — command center overview with stats, active routes, and activity feed
- **Settings** — theme selection, simulation controls, encryption options, and notification toggles

## Tech Stack

- [React 19](https://react.dev/) + [Vite 8](https://vite.dev/)
- [Framer Motion](https://www.framer.com/motion/) for animations
- [@xyflow/react](https://reactflow.dev/) for network graph visualization
- [React Router v6](https://reactrouter.com/)

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
  components/   # Sidebar
  context/      # SettingsContext, ToastContext
  pages/        # Dashboard, Chat, NetworkMonitor, Settings, Login, Register
  services/     # API and auth services
  styles/       # Per-page and global CSS
```
