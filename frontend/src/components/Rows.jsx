export default function Rows({ items }) {
  return items.map((r) => (
    <div className="row" key={r.title + r.note}>
      <span className="icon">{r.icon}</span>
      <div>
        <b>{r.title}</b>
        <span className="small">{r.note}</span>
      </div>
    </div>
  ));
}
