import { useState } from "react";
import useFetch from "../hooks/useFetch.js";
import Status from "../components/Status.jsx";

export default function Clips() {
  const { data, error, loading } = useFetch("/clips");
  const [i, setI] = useState(0);
  if (!data) return <Status loading={loading} error={error} />;
  const clip = data[i];
  return (
    <>
      <button className="clip" onClick={() => window.open(clip.link, "_blank", "noopener")}>
        ▶ {clip.title}
      </button>
      <p className="small" style={{ textAlign: "center", margin: "0 0 .6rem" }}>{clip.note}</p>
      <div className="dots">
        {data.map((c, j) => (
          <button
            key={c.title}
            className={j === i ? "on" : ""}
            aria-label={`Clip ${j + 1}`}
            onClick={() => setI(j)}
          />
        ))}
      </div>
    </>
  );
}
