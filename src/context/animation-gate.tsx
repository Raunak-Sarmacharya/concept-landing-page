"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";

type AnimationGateValue = {
  /** true on first page load, false on SPA return navigation */
  shouldAnimate: boolean;
};

const AnimationGateContext = createContext<AnimationGateValue>({
  shouldAnimate: true,
});

export function useAnimationGate() {
  return useContext(AnimationGateContext);
}

/**
 * Module-level flag — persists across SPA route changes but resets on hard
 * refresh (browser reload / new tab). This gives us:
 *   • Hard refresh  → animations play (flag is false, first mount sets it true)
 *   • SPA navigate back from /early-access → animations skipped (flag is true)
 *
 * IMPORTANT: The flag is READ inside a useState lazy initializer (pure, safe
 * for Strict Mode double-render) and WRITTEN inside useEffect (side-effect,
 * runs once after commit). This avoids the Strict Mode pitfall where mutating
 * a module variable during render causes the second render call to see stale
 * data.
 */
let hasPlayedOnce = false;

export function AnimationGate({ children }: { children: ReactNode }) {
  // useState initializer: pure read — safe under Strict Mode double-render.
  // Both render calls read the same value; React keeps the first result.
  const [shouldAnimate] = useState(() => !hasPlayedOnce);

  // Flip the flag in an effect (post-commit, runs once).
  // Subsequent SPA navigations will see hasPlayedOnce === true.
  useEffect(() => {
    hasPlayedOnce = true;
  }, []);

  return (
    <AnimationGateContext value={{ shouldAnimate }}>
      {children}
    </AnimationGateContext>
  );
}
