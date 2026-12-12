import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import useFetch from "../hooks/useFetch.js";
import { postJSON } from "../api.js";
import Status from "../components/Status.jsx";
import Rows from "../components/Rows.jsx";

export default function Contact() {
  const { email } = useOutletContext();
  const { data, error, loading } = useFetch("/contact-info");
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [state, setState] = useState({ type: "", text: "" });
  const [sending, setSending] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setSending(true);
    setState({ type: "", text: "" });
    try {
      await postJSON("/contact", form);
      setForm({ name: "", email: "", message: "" });
      setState({ type: "ok", text: "Message sent. Thank you!" });
    } catch (err) {
      setState({ type: "bad", text: err.message });
    } finally {
      setSending(false);
    }
  }

  if (!data) return <Status loading={loading} error={error} />;
  return (
    <>
      <Rows items={data} />
      {email && <p className="small">Email: {email}</p>}
      <form className="form" onSubmit={submit}>
        <input name="name" placeholder="Your name" value={form.name} onChange={change} required maxLength={80} />
        <input name="email" type="email" placeholder="Your email" value={form.email} onChange={change} required />
        <textarea name="message" placeholder="Message" rows={3} value={form.message} onChange={change} required maxLength={1000} />
        <button className="btn" type="submit" disabled={sending}>{sending ? "Sending…" : "Send message"}</button>
        {state.text && <p className={`msg ${state.type}`} role="status">{state.text}</p>}
      </form>
    </>
  );
}
