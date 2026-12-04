import { useState, useEffect } from "react";

const useFetch = (url) => {
  const [state, setState] = useState({
    url,
    data: null,
    isPending: true,
    error: null,
  });

  useEffect(() => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => {
      fetch(url, { signal: controller.signal })
        .then((res) => {
          if (!res.ok) {
            throw Error("Could not fetch data for that resource");
          }
          return res.json();
        })
        .then((data) => {
          if (controller.signal.aborted) return;
          setState({ url, data, isPending: false, error: null });
        })
        .catch((err) => {
          if (controller.signal.aborted) return;
          setState({ url, data: null, isPending: false, error: err.message });
        });
    }, 1000);

    setState({ url, data: null, isPending: true, error: null });

    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, [url]);

  if (state.url !== url) {
    return { data: null, isPending: true, error: null };
  }

  return { data: state.data, isPending: state.isPending, error: state.error };
};

export default useFetch;
