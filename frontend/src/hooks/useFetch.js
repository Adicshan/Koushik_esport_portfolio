import { useEffect, useState } from "react";
import { getJSON } from "../api.js";

export default function useFetch(path) {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    setData(null);
    setError("");
    getJSON(path)
      .then((d) => alive && setData(d))
      .catch((e) => alive && setError(e.message));
    return () => { alive = false; };
  }, [path]);

  return { data, error, loading: !data && !error };
}
