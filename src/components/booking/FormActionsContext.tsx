"use client";

import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { FormActions } from "./FormActions";

// Avoids the SSR "useLayoutEffect does nothing on the server" warning while
// still updating before paint on the client, so a step's real config (e.g.
// step 1's hideBack) replaces the default before the browser ever shows it.
const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export interface FormActionsConfig {
  onBack?: () => void;
  onContinue: () => void;
  isLoading: boolean;
  canContinue: boolean;
  ctaLabel: string;
  hideBack?: boolean;
}

const DEFAULT_CONFIG: FormActionsConfig = {
  onContinue: () => {},
  isLoading: false,
  canContinue: false,
  ctaLabel: "Continue →",
};

interface FormActionsContextValue {
  config: FormActionsConfig;
  setConfig: (config: FormActionsConfig) => void;
}

const FormActionsContext = createContext<FormActionsContextValue | null>(null);

/**
 * Each booking step route is a separate page/component, but the sticky
 * bottom action bar is shared chrome owned by the layout. Steps register
 * their Back/Continue behavior here (via `useRegisterFormActions`) so the
 * layout-level bar always calls back into whichever step is currently
 * mounted, without prop-drilling through the route tree.
 */
export function FormActionsProvider({ children }: { children: ReactNode }) {
  const [config, setConfig] = useState<FormActionsConfig>(DEFAULT_CONFIG);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === "TEXTAREA") return;
      if (e.key === "Enter") {
        if (!config.isLoading && config.canContinue) {
          e.preventDefault();
          config.onContinue();
        }
      } else if (e.key === "Escape") {
        config.onBack?.();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [config]);

  return (
    <FormActionsContext.Provider value={{ config, setConfig }}>
      {children}
    </FormActionsContext.Provider>
  );
}

function useFormActionsContext() {
  const ctx = useContext(FormActionsContext);
  if (!ctx) {
    throw new Error("useFormActionsContext must be used within a FormActionsProvider");
  }
  return ctx;
}

export function useRegisterFormActions(config: FormActionsConfig) {
  const { setConfig } = useFormActionsContext();
  const { isLoading, canContinue, ctaLabel, hideBack } = config;

  // `onBack`/`onContinue` are almost always a fresh closure every render
  // (inline arrows, RHF's `handleSubmit(...)` result) — keeping them out of
  // the effect's dependency array and instead reading the latest version
  // through this ref is what breaks the loop: setConfig only fires when a
  // primitive actually changes value, not on every render.
  const configRef = useRef(config);
  configRef.current = config;

  useIsomorphicLayoutEffect(() => {
    setConfig({
      onBack: configRef.current.onBack ? () => configRef.current.onBack?.() : undefined,
      onContinue: () => configRef.current.onContinue(),
      isLoading,
      canContinue,
      ctaLabel,
      hideBack,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoading, canContinue, ctaLabel, hideBack]);

  useIsomorphicLayoutEffect(() => {
    return () => setConfig(DEFAULT_CONFIG);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

export function ConnectedFormActions() {
  const { config } = useFormActionsContext();
  return <FormActions {...config} />;
}
