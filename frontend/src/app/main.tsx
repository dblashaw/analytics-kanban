import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import React from 'react'
import ReactDOM from 'react-dom/client'
import '../index.css' // Your global CSS
import App from './App'

// Instantiate react-query's client for caching and background updates.
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Data is fresh for 1 minute (prevents excessive fetching)
      staleTime: 1000 * 60,
    },
  },
})

// Mount the React app. `QueryClientProvider` makes the query client
// available throughout the component tree; `StrictMode` helps surface
// potential problems during development.
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </React.StrictMode>,
)
