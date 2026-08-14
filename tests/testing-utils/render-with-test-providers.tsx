import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  type RenderHookOptions,
  type RenderHookResult,
  type RenderOptions,
  render,
  renderHook,
} from "@testing-library/react-native";
import type { ReactElement, ReactNode } from "react";
import { type Metrics, SafeAreaProvider } from "react-native-safe-area-context";

type TestProviderOptions = {
  queryClient?: QueryClient;
};

type RenderWithTestProvidersOptions = Omit<RenderOptions, "wrapper"> & TestProviderOptions;
type RenderHookWithTestProvidersOptions<TProps> = Omit<RenderHookOptions<TProps>, "wrapper"> & TestProviderOptions;

const DEFAULT_SAFE_AREA_METRICS: Metrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 0, right: 0, bottom: 0, left: 0 },
};

export function createTestQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        gcTime: Number.POSITIVE_INFINITY,
        retry: false,
      },
      mutations: {
        gcTime: Number.POSITIVE_INFINITY,
        retry: false,
      },
    },
  });
}

export function createTestProviders(options: TestProviderOptions = {}) {
  const queryClient = options.queryClient ?? createTestQueryClient();

  function TestProviders({ children }: { children: ReactNode }) {
    return (
      <QueryClientProvider client={queryClient}>
        <SafeAreaProvider initialMetrics={DEFAULT_SAFE_AREA_METRICS}>{children}</SafeAreaProvider>
      </QueryClientProvider>
    );
  }

  return {
    queryClient,
    wrapper: TestProviders,
  };
}

export function renderWithTestProviders(ui: ReactElement, options: RenderWithTestProvidersOptions = {}) {
  const { queryClient, wrapper } = createTestProviders(options);
  const result = render(ui, { ...options, wrapper });

  return {
    ...result,
    queryClient,
  };
}

export function renderHookWithTestProviders<TResult, TProps>(
  renderCallback: (initialProps: TProps) => TResult,
  options: RenderHookWithTestProvidersOptions<TProps> = {},
): RenderHookResult<TResult, TProps> & Pick<ReturnType<typeof createTestProviders>, "queryClient"> {
  const { queryClient, wrapper } = createTestProviders(options);
  const result = renderHook(renderCallback, { ...options, wrapper });

  return {
    ...result,
    queryClient,
  };
}
