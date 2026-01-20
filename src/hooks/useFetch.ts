import { useState, useEffect, useCallback } from "react";

interface FetchOptions {
  params?: Record<string, string | number | boolean>;
  signal?: AbortSignal;
}

export function useFetch<T>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = useCallback(async (options: FetchOptions = {}) => {
    setIsLoading(true);
    setError(null);

    const { params, signal } = options;
    const queryString = params ? `?${new URLSearchParams(params as Record<string, string>).toString()}` : '';
    const finalUrl = `${url}${queryString}`;

    try {
      const response = await fetch(finalUrl, { signal });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      setData(result);
    } catch (e) {
      if ((e as Error).name === 'AbortError') {
        console.log('Запрос был отменен');
        return;
      }
      
      setError(e as Error);
    } finally {
      setIsLoading(false);
    }
  }, [url]);

  useEffect(() => {
    const controller = new AbortController();

    fetchData({ signal: controller.signal });

    return () => {
      controller.abort();
    };
  }, [url]);



  return {
    data,
    isLoading,
    error,
    refetch: fetchData
  }
}