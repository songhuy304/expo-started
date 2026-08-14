import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HeroUINativeConfig, HeroUINativeProvider } from "heroui-native";
import { useEffect, useState } from "react";
import { KeyboardProvider } from "react-native-keyboard-controller";
import { SafeAreaProvider, initialWindowMetrics } from "react-native-safe-area-context";

import { subscribeToAppStateFocus } from "@/shared/lib/react-query-runtime";

// ── HeroUI Native ────────────────────────────────────────────────
const heroUINativeConfig: HeroUINativeConfig = {
  devInfo: { stylingPrinciples: false },
};

// --- Providers Setup -----------------------------------------------

export function AppProviders({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    return subscribeToAppStateFocus();
  }, []);

  const [queryClient] = useState(() => new QueryClient());

  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <KeyboardProvider>
        <QueryClientProvider client={queryClient}>
          <HeroUINativeProvider config={heroUINativeConfig}>{children}</HeroUINativeProvider>
        </QueryClientProvider>
      </KeyboardProvider>
    </SafeAreaProvider>
  );
}
