import { useEffect, useState } from "react";

type Result<T> = { key: string; data: T | null; error: string | null };

export function useFetch<T>(url: string | null) {
  const [result, setResult] = useState<Result<T> | null>(null);
  const [reloadCount, setReloadCount] = useState(0);

  // Identifies "this request". Changes when the url changes or reload() is called
  const key = url ? `${url}#${reloadCount}` : null;

  useEffect(() => {
    if (!url || !key) return;
    const controller = new AbortController();

    fetch(url, { signal: controller.signal })
      .then(async (res) => {
        const body = await res.json().catch(() => null);
        if (!res.ok) throw new Error(body?.error ?? `Request failed (${res.status})`);
        return body as T;
      })
      .then((data) => setResult({ key, data, error: null }))
      .catch((err) => {
        if (controller.signal.aborted) return; // component unmounted or url changed
        setResult({ key, data: null, error: err instanceof Error ? err.message : String(err) });
      });

    // Cleanup: cancel the request if the component unmounts or the url changes
    return () => controller.abort();
  }, [url, key]);

  // Only trust a result that belongs to the *current* request
  const current = result && result.key === key ? result : null;

  return {
    data: current?.data ?? null,
    error: current?.error ?? null,
    isLoading: key !== null && current === null,
    reload: () => setReloadCount((n) => n + 1),
  };
}