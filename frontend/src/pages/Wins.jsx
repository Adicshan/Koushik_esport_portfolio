import useFetch from "../hooks/useFetch.js";
import Status from "../components/Status.jsx";
import Rows from "../components/Rows.jsx";

export default function Wins() {
  const { data, error, loading } = useFetch("/wins");
  if (!data) return <Status loading={loading} error={error} />;
  return <Rows items={data} />;
}
