# Google Forms Lite Clone

A simplified Google Forms clone built as a monorepo with a React/TypeScript/Redux frontend and a GraphQL backend with in-memory storage.

## Tech Stack

**Frontend:** React 19, TypeScript, Redux Toolkit + RTK Query, React Router, Tailwind CSS, MUI  
**Backend:** Node.js, Apollo Server 4, GraphQL, Express, TypeScript  
**Tooling:** Vite, Vitest, Jest, GraphQL Code Generator, npm workspaces

## Project Structure

```
google-forms-lite/
├── client/                   # React application
│   └── src/
│       ├── components/       # Pure UI components
│       ├── hooks/            # All business logic (useFormBuilder, useFormFiller, ...)
│       ├── pages/            # Route-level components
│       ├── store/            # Redux store + RTK Query API
│       ├── utils/            # Validation helpers
│       └── graphql/          # GraphQL operation definitions
└── server/                   # GraphQL API
    └── src/
        ├── schema.graphql    # GraphQL schema
        ├── resolvers.ts      # Query & Mutation handlers
        ├── store.ts          # In-memory data store
        └── types.ts          # TypeScript interfaces
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm 8+

### Install dependencies

```bash
npm install
```

### Run in development

```bash
npm run dev
```

This starts both servers concurrently:
- **Backend:** http://localhost:4000/graphql
- **Frontend:** http://localhost:5173

## Features

- **Create forms** with four question types: Text, Multiple Choice, Checkboxes, Date
- **Fill forms** with client-side validation for required fields
- **View responses** linked back to their questions
- RTK Query cache invalidation — lists update automatically after mutations
- GraphQL Code Generator for fully typed API layer

## Run Tests

```bash
# All tests (server + client)
npm test

# Server only (Jest)
npm run test -w server

# Client only (Vitest)
npm run test -w client
```

## Regenerate API types

Requires the backend to be running (`npm run dev -w server`):

```bash
npm run codegen -w client
```
