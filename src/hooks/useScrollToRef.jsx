import { useCallback } from "react";

export default function useScrollToRef(ref, options = {}) {
  return useCallback(() => {
    if (!ref?.current) return;

    ref.current.scrollIntoView({
        behavior: "instant",
        block: "start",
        ...options,
    });
  }, [ref, options]);
}
