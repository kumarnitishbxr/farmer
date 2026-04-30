import { useCallback, useEffect, useState } from "react";

function useAsyncData(fetcher, options = {}) {
  const { immediate = true, initialData = null } = options;
  const [data, setData] = useState(initialData);
  const [loading, setLoading] = useState(immediate);
  const [error, setError] = useState("");

  const run = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetcher();
      setData(response);
    } catch (err) {
      setError(err.message || "Unable to fetch data.");
    } finally {
      setLoading(false);
    }
  }, [fetcher]);

  useEffect(() => {
    if (immediate) {
      run();
    }
  }, [immediate, run]);

  return { data, loading, error, refetch: run };
}

export default useAsyncData;
