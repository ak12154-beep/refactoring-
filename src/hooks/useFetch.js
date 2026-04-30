import { useEffect, useState } from "react";

export function useFetch(fetcher) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    fetcher()
      .then((result) => {
        setData(Array.isArray(result) ? result : []);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message || "Failed to fetch data");
        setLoading(false);
      });
  }, [fetcher]);

  return { data, loading, error };
}
