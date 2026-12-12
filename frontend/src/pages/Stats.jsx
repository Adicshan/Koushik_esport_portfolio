import useFetch from "../hooks/useFetch.js";
import Status from "../components/Status.jsx";

export default function Stats() {
  const { data, error, loading } = useFetch("/stats");
  if (!data) return <Status loading={loading} error={error} />;
  return (
    <div className="stats">
      {data.map((s) => (
        <div className="stat" key={s.label}>
          <div className="num">{s.value}</div>
          <span>{s.label}</span>
        </div>
      ))}
    </div>
  );
}
