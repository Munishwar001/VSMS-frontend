import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useCallback, useEffect, useState } from "react";
import { BrowserRouter } from "react-router";
import { Router } from "./router.tsx";
import { useAppStore } from "./store";

function App() {
  const [queryClient] = useState(() => new QueryClient());
  const init = useAppStore((state) => state.init);
  const [initialized, setInitialized] = useState(false);

  const runInit = useCallback(async () => {
    try {
      await init();
    } finally {
      setInitialized(true);
    }
  }, [init]);

  useEffect(() => {
    runInit();
  }, [runInit]);

  if (!initialized) {
    return (
      <div className="min-h-svh flex items-center justify-center">
        <p className="text-[var(--text)]">Loading...</p>
      </div>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Router />
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
