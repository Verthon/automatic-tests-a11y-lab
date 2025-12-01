import { useEffect } from "react";

type UseTimeoutProps = {
  callback: VoidFunction;
  delayMs: number;
};

export const useTimeout = ({ callback, delayMs }: UseTimeoutProps) => {
  useEffect(() => {
    if (delayMs === 0) return;

    const id = setTimeout(callback, delayMs);
    return () => clearTimeout(id);
  }, [callback, delayMs]);
};
