export default function Status({ loading, error }) {
  if (loading) return <p className="small">Loading…</p>;
  if (error) return <p className="small">{error}</p>;
  return null;
}
