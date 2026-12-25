import { useEffect, useState } from "react";

export function HotelList() {
  const [hotels, setHotels] = useState([]);
  const [note, setNote] = useState("Loading stays…");
  useEffect(() => {
    fetch("/api/hotels").then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(({ data }) => { setHotels(data); setNote(data.length ? "" : "No stays listed yet."); })
      .catch(() => setNote(""));
  }, []);
  return (
    <section className="section-container">
      <div className="section-heading"><h2></h2></div>
      {note && <p>{note}</p>}
      <div className="places-grid">
        {hotels.map((h) => (
          <article className="stay" key={h._id}>
            <h3>{h.name}</h3>
            <p>{h.type}, {h.area}<br />{h.address}</p>
            <p>{h.pricePerNight != null ? `₹${h.pricePerNight} per night` : "Ask for price"} ({h.isVerified ? "verified" : "not verified"})</p>
            {h.contactNumber && <a href={`tel:${h.contactNumber}`}>Call {h.contactNumber}</a>}
          </article>
        ))}
      </div>
    </section>
  );
}

export function ReportIssue() {
  const [msg, setMsg] = useState("");
  const send = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    try {
      const r = await fetch("/api/issues", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      const body = await r.json();
      setMsg(body.message);
      if (r.ok) form.reset();
    } catch { setMsg("Report not sent. Check your connection and try again."); }
  };
  return (
    <section className="section-container">
      <div className="section-heading"><h2>Report a problem</h2><p>For emergencies, call 112. This form is not monitored by authorities.</p></div>
      <form className="report" onSubmit={send}>
        <label>Type<select name="category">{["Water", "Cleanliness", "Crowding", "Lost item", "Other"].map((c) => <option key={c}>{c}</option>)}</select></label>
        <label>Location<input name="location" required maxLength={120} /></label>
        <label>What happened<textarea name="description" required maxLength={1000} rows={4} /></label>
        <button className="btn-primary">Send report</button>
        <p role="status">{msg}</p>
      </form>
    </section>
  );
}
