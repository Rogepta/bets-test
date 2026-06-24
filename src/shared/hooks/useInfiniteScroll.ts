import {
  useEffect,
  useState,
  useCallback,
  type RefObject,
  useRef
} from 'react';

interface UseInfiniteScrollOptions<T> {
  ref?: RefObject<Element | null>;
  data?: T[];
  step?: number;
  options?: IntersectionObserverInit;
}

interface UseInfiniteScrollReturn<T> {
  items: T[];
  reset: VoidFunction;
}

export const useInfiniteScroll = <T>({
  ref,
  step = 10,
  data = [],
  options
}: UseInfiniteScrollOptions<T>): UseInfiniteScrollReturn<T> => {
  const [visibleCount, setVisibleCount] = useState(step);
  const sentinelRef = useRef<HTMLDivElement>(null);
  const observerRef = useRef<IntersectionObserver>(null);
  const total = data.length;

  const loadMore = useCallback(() => {
    setVisibleCount((prev) => Math.min(prev + step, total));
  }, [total]);

  const reset = useCallback(() => {
    setVisibleCount(step);
  }, []);

  const cleanup = useCallback(() => {
    observerRef.current?.disconnect();
    observerRef.current = null;
    sentinelRef.current?.remove();
    sentinelRef.current = null;
  }, []);

  useEffect(() => {
    const element = ref?.current;

    if (!element || observerRef.current) {
      return;
    }

    sentinelRef.current = document.createElement('div');
    sentinelRef.current.style.height = '0px';
    sentinelRef.current.ariaHidden = 'true';
    sentinelRef.current.style.opacity = '0';

    element.append(sentinelRef.current);

    observerRef.current = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        loadMore();
      }
    }, options);

    observerRef.current.observe(sentinelRef.current);

    return cleanup;
  }, [loadMore, options]);

  useEffect(() => {
    if (visibleCount >= total) {
      cleanup();
    }
  }, [visibleCount, total]);

  const items = data.slice(0, visibleCount);

  return { items, reset };
};
