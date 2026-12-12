import { useSyncExternalStore } from "react";

// Returns whether a CSS media query currently matches, and re-renders the
// component when it starts or stops matching (window resize, phone rotation).
export default function useMediaQuery(query) {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}
