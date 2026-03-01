# Real-Time Match Dashboard

A functionality-first real-time football match dashboard displaying live scores, match events, statistics, and chat rooms using WebSockets. The application provides a responsive interface and keeps data synchronized without page refresh.

## Features

### Match Dashboard
- Displays all matches with live score updates.
- Visual distinction between live, upcoming, and finished matches.
- Click on a match to view detailed information.

### Match Detail View
- Real-time score updates.
- Match timeline showing goals, cards, and substitutions.
- Dynamic statistics: possession, shots, fouls, corners.
- Automatic cleanup when navigating away.

### Match Chat
- Each match has a separate chat room.
- Real-time messaging with typing indicators.
- Simple username identity stored in localStorage.

### Connection Handling
- Automatic WebSocket reconnection.
- Connection status awareness.
- State recovery after reconnect.

## Tech Stack
- Next.js (App Router)
- React + TypeScript
- Material UI (MUI)
- React Query for server state
- Socket.io Client for real-time updates
- Axios for HTTP requests
- Zustand for client-side state

## Architecture
- Initial data fetched via REST API using React Query.
- WebSockets push real-time updates to the UI.
- React Query cache updated on socket events for consistency.
- Each feature manages its own subscriptions to prevent unnecessary connections.

## Trade-offs & Decisions
- **Functionality-first focus:** Minimal user interface to highlight functionality.
- **Cache Updates:** React Query cache mutation is used to handle socket updates instead of refetching to reduce network calls.
- **Socket Management:** Shared socket instance per feature to avoid multiple connections, requiring careful cleanup.
- **LocalStorage for Chat:** Simple identity persistence; not secure for production.
- **UI Library:** MUI chosen for responsiveness and accessibility; slightly larger bundle size.

## Environment Variables
- `NEXT_PUBLIC_SOCKET_URL=wss://profootball.srv883830.hstgr.cloud`
- `NEXT_PUBLIC_API_URL=https://profootball.srv883830.hstgr.cloud`

## Installation

```bash
npm install
npm run dev