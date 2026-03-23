import { useState, useRef } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import "./App.css";

export default function App() {
  const [form, setForm] = useState({
    name1: "Victoria",
    name2: "Alexander",
    date: "June 14, 2026",
    time: "4:00 PM",
    location: "Grand Palazzo Ballroom",
    address: "12 Riverside Drive, New York",
    message: "We joyfully invite you to share in our happiness and witness the beginning of our forever",
    dresscode: "Dress code: Black tie",
    rsvp: "+1 (900) 000-0000",
  });

  const invitationRef = useRef();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const downloadPDF = async () => {
    const canvas = await html2canvas(invitationRef.current, {
      scale: 2, useCORS: true, backgroundColor: "#f8f4ef",
    });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF({ orientation: "portrait", unit: "px", format: [canvas.width / 2, canvas.height / 2] });
    pdf.addImage(imgData, "PNG", 0, 0, canvas.width / 2, canvas.height / 2);
    pdf.save("wedding-invitation.pdf");
  };

  const downloadPNG = async () => {
    const canvas = await html2canvas(invitationRef.current, {
      scale: 2, useCORS: true, backgroundColor: "#f8f4ef",
    });
    const link = document.createElement("a");
    link.download = "wedding-invitation.png";
    link.href = canvas.toDataURL();
    link.click();
  };

  return (
    <div className="app-wrapper">

      {/* ── Header ── */}
      <header className="app-header">
        <div className="header-inner">
          <div className="header-brand">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" fill="#b8977e"/><path d="M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z" fill="#b8977e" opacity=".5"/><circle cx="12" cy="12" r="2" fill="#b8977e"/></svg>
            <span className="app-title">Wedding Invitation Studio</span>
          </div>
          <p className="app-tagline">Design your perfect day, one detail at a time</p>
        </div>
      </header>

      <div className="main-layout">

        {/* ── Form Panel ── */}
        <aside className="form-panel">
          <div className="form-panel-header">
            <span className="form-step">01</span>
            <h2 className="form-title">Customize</h2>
          </div>
          <p className="form-subtitle">Your invitation updates live as you type</p>

          {[
            { label: "Bride's name",  name: "name1",     placeholder: "e.g. Victoria" },
            { label: "Groom's name",  name: "name2",     placeholder: "e.g. Alexander" },
            { label: "Wedding date",  name: "date",      placeholder: "e.g. June 14, 2026" },
            { label: "Ceremony time", name: "time",      placeholder: "e.g. 4:00 PM" },
            { label: "Venue",         name: "location",  placeholder: "e.g. Grand Palazzo Ballroom" },
            { label: "Address",       name: "address",   placeholder: "e.g. 12 Riverside Drive, NY" },
            { label: "Dress code",    name: "dresscode", placeholder: "e.g. Black tie" },
            { label: "RSVP (phone)",  name: "rsvp",      placeholder: "e.g. +1 (900) 000-0000" },
          ].map(({ label, name, placeholder }) => (
            <div className="form-group" key={name}>
              <label>{label}</label>
              <input name={name} value={form[name]} placeholder={placeholder} onChange={handleChange} />
            </div>
          ))}

          <div className="form-group">
            <label>Message to guests</label>
            <textarea name="message" value={form.message} placeholder="e.g. We joyfully invite you to share in our happiness…" onChange={handleChange} rows={3} />
          </div>

          <div className="form-step-divider">
            <span className="form-step">02</span>
            <span className="form-step-label">Download</span>
          </div>

          <div className="button-group">
            <button className="btn-primary" onClick={downloadPDF}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 16l-5-5h3V4h4v7h3l-5 5z" fill="currentColor"/><path d="M20 18H4v2h16v-2z" fill="currentColor"/></svg>
              Save as PDF
            </button>
            <button className="btn-secondary" onClick={downloadPNG}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 16l-5-5h3V4h4v7h3l-5 5z" fill="currentColor"/><path d="M20 18H4v2h16v-2z" fill="currentColor"/></svg>
              Save as PNG
            </button>
          </div>
        </aside>

        {/* ── Invitation Preview ── */}
        <div className="preview-wrapper">
          <p className="preview-label">✦ Live Preview ✦</p>

          <div className="card-shadow-wrap">
            <div className="invitation-card" ref={invitationRef}>

              {/* Background texture layers */}
              <div className="card-bg-texture" />

              {/* Corner ornaments */}
              <svg className="corner corner-tl" viewBox="0 0 56 56" fill="none">
                <polyline points="36,4 4,4 4,36" stroke="#b8977e" strokeWidth="1.2" strokeLinecap="square"/>
                <line x1="36" y1="4" x2="36" y2="10" stroke="#b8977e" strokeWidth="1.2" strokeLinecap="square"/>
                <line x1="4" y1="36" x2="10" y2="36" stroke="#b8977e" strokeWidth="1.2" strokeLinecap="square"/>
                <circle cx="4" cy="4" r="2.2" fill="#b8977e"/>
              </svg>
              <svg className="corner corner-tr" viewBox="0 0 56 56" fill="none">
                <polyline points="20,4 52,4 52,36" stroke="#b8977e" strokeWidth="1.2" strokeLinecap="square"/>
                <line x1="20" y1="4" x2="20" y2="10" stroke="#b8977e" strokeWidth="1.2" strokeLinecap="square"/>
                <line x1="52" y1="36" x2="46" y2="36" stroke="#b8977e" strokeWidth="1.2" strokeLinecap="square"/>
                <circle cx="52" cy="4" r="2.2" fill="#b8977e"/>
              </svg>
              <svg className="corner corner-bl" viewBox="0 0 56 56" fill="none">
                <polyline points="4,20 4,52 36,52" stroke="#b8977e" strokeWidth="1.2" strokeLinecap="square"/>
                <line x1="4" y1="20" x2="10" y2="20" stroke="#b8977e" strokeWidth="1.2" strokeLinecap="square"/>
                <line x1="36" y1="52" x2="36" y2="46" stroke="#b8977e" strokeWidth="1.2" strokeLinecap="square"/>
                <circle cx="4" cy="52" r="2.2" fill="#b8977e"/>
              </svg>
              <svg className="corner corner-br" viewBox="0 0 56 56" fill="none">
                <polyline points="52,20 52,52 20,52" stroke="#b8977e" strokeWidth="1.2" strokeLinecap="square"/>
                <line x1="52" y1="20" x2="46" y2="20" stroke="#b8977e" strokeWidth="1.2" strokeLinecap="square"/>
                <line x1="20" y1="52" x2="20" y2="46" stroke="#b8977e" strokeWidth="1.2" strokeLinecap="square"/>
                <circle cx="52" cy="52" r="2.2" fill="#b8977e"/>
              </svg>

              {/* Top floral wreath half */}
              <div className="floral-top">
                <svg viewBox="0 0 360 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Left branch */}
                  <path d="M180 100 Q160 80 130 70" stroke="#7a9e7e" strokeWidth="1.2" fill="none"/>
                  <path d="M180 100 Q150 75 115 60" stroke="#7a9e7e" strokeWidth="1" fill="none"/>
                  <path d="M180 100 Q145 85 100 82" stroke="#7a9e7e" strokeWidth="0.9" fill="none"/>
                  {/* Left leaves */}
                  <ellipse cx="130" cy="70" rx="10" ry="5" transform="rotate(-30 130 70)" fill="#8fac7a" opacity=".85"/>
                  <ellipse cx="115" cy="60" rx="9" ry="4.5" transform="rotate(-45 115 60)" fill="#a0bc8a" opacity=".75"/>
                  <ellipse cx="100" cy="82" rx="11" ry="5" transform="rotate(-15 100 82)" fill="#7a9e7e" opacity=".7"/>
                  <ellipse cx="148" cy="76" rx="7" ry="3.5" transform="rotate(-38 148 76)" fill="#8fac7a" opacity=".6"/>
                  <ellipse cx="122" cy="56" rx="6" ry="3" transform="rotate(-55 122 56)" fill="#a0bc8a" opacity=".55"/>
                  <ellipse cx="108" cy="68" rx="8" ry="4" transform="rotate(-20 108 68)" fill="#7a9e7e" opacity=".6"/>
                  {/* Right branch */}
                  <path d="M180 100 Q200 80 230 70" stroke="#7a9e7e" strokeWidth="1.2" fill="none"/>
                  <path d="M180 100 Q210 75 245 60" stroke="#7a9e7e" strokeWidth="1" fill="none"/>
                  <path d="M180 100 Q215 85 260 82" stroke="#7a9e7e" strokeWidth="0.9" fill="none"/>
                  {/* Right leaves */}
                  <ellipse cx="230" cy="70" rx="10" ry="5" transform="rotate(30 230 70)" fill="#8fac7a" opacity=".85"/>
                  <ellipse cx="245" cy="60" rx="9" ry="4.5" transform="rotate(45 245 60)" fill="#a0bc8a" opacity=".75"/>
                  <ellipse cx="260" cy="82" rx="11" ry="5" transform="rotate(15 260 82)" fill="#7a9e7e" opacity=".7"/>
                  <ellipse cx="212" cy="76" rx="7" ry="3.5" transform="rotate(38 212 76)" fill="#8fac7a" opacity=".6"/>
                  <ellipse cx="238" cy="56" rx="6" ry="3" transform="rotate(55 238 56)" fill="#a0bc8a" opacity=".55"/>
                  <ellipse cx="252" cy="68" rx="8" ry="4" transform="rotate(20 252 68)" fill="#7a9e7e" opacity=".6"/>
                  {/* Small roses/blooms */}
                  <circle cx="130" cy="70" r="4.5" fill="#d4a5a5" opacity=".8"/>
                  <circle cx="130" cy="70" r="2.5" fill="#e8c4c4" opacity=".9"/>
                  <circle cx="115" cy="60" r="4" fill="#c9b8d4" opacity=".75"/>
                  <circle cx="115" cy="60" r="2" fill="#e0d4ec" opacity=".85"/>
                  <circle cx="100" cy="82" r="5" fill="#d4a5a5" opacity=".7"/>
                  <circle cx="100" cy="82" r="2.8" fill="#e8c4c4" opacity=".8"/>
                  <circle cx="230" cy="70" r="4.5" fill="#d4a5a5" opacity=".8"/>
                  <circle cx="230" cy="70" r="2.5" fill="#e8c4c4" opacity=".9"/>
                  <circle cx="245" cy="60" r="4" fill="#c9b8d4" opacity=".75"/>
                  <circle cx="245" cy="60" r="2" fill="#e0d4ec" opacity=".85"/>
                  <circle cx="260" cy="82" r="5" fill="#d4a5a5" opacity=".7"/>
                  <circle cx="260" cy="82" r="2.8" fill="#e8c4c4" opacity=".8"/>
                  {/* Center bloom */}
                  <circle cx="180" cy="100" r="6" fill="#e8c4c4" opacity=".9"/>
                  <circle cx="180" cy="100" r="3.5" fill="#f5dede" opacity=".95"/>
                  <circle cx="180" cy="100" r="1.8" fill="#b8977e"/>
                  {/* Tiny berries */}
                  <circle cx="108" cy="55" r="2" fill="#d4a5a5" opacity=".6"/>
                  <circle cx="104" cy="60" r="1.5" fill="#c9b8d4" opacity=".55"/>
                  <circle cx="252" cy="55" r="2" fill="#d4a5a5" opacity=".6"/>
                  <circle cx="256" cy="60" r="1.5" fill="#c9b8d4" opacity=".55"/>
                </svg>
              </div>

              {/* Card body */}
              <div className="card-body">
                <p className="card-eyebrow">Together with their families</p>

                <div className="card-names-block">
                  <span className="card-name">{form.name1 || "Bride"}</span>
                  <div className="card-amp-wrap">
                    <span className="amp-line" /><span className="card-amp">&</span><span className="amp-line" />
                  </div>
                  <span className="card-name">{form.name2 || "Groom"}</span>
                </div>

                <p className="card-invite-text">cordially invite you to celebrate</p>
                <p className="card-invite-bold">their marriage</p>

                <div className="card-ornament-row">
                  <span className="orn-dash" /><span className="orn-leaf">❧</span><span className="orn-dash" />
                </div>

                <div className="card-date-block">
                  <p className="card-date">{form.date || "Wedding Date"}</p>
                  <p className="card-time">{form.time || "Time"}</p>
                </div>

                <div className="card-venue-block">
                  <p className="card-location">{form.location || "Venue Name"}</p>
                  <p className="card-address">{form.address || "Address"}</p>
                </div>

                <div className="card-ornament-row">
                  <span className="orn-dash" /><span className="orn-leaf">❧</span><span className="orn-dash" />
                </div>

                <p className="card-message">{form.message || "Your message to guests"}</p>

                <div className="card-footer">
                  <span className="card-dresscode">{form.dresscode || "Dress Code"}</span>
                  <span className="card-footer-dot">·</span>
                  <span className="card-rsvp">RSVP: {form.rsvp || "Phone"}</span>
                </div>
              </div>

              {/* Bottom floral wreath half (mirrored) */}
              <div className="floral-bottom">
                <svg viewBox="0 0 360 120" fill="none" xmlns="http://www.w3.org/2000/svg" style={{transform:"scaleY(-1)"}}>
                  <path d="M180 100 Q160 80 130 70" stroke="#7a9e7e" strokeWidth="1.2" fill="none"/>
                  <path d="M180 100 Q150 75 115 60" stroke="#7a9e7e" strokeWidth="1" fill="none"/>
                  <path d="M180 100 Q145 85 100 82" stroke="#7a9e7e" strokeWidth="0.9" fill="none"/>
                  <ellipse cx="130" cy="70" rx="10" ry="5" transform="rotate(-30 130 70)" fill="#8fac7a" opacity=".85"/>
                  <ellipse cx="115" cy="60" rx="9" ry="4.5" transform="rotate(-45 115 60)" fill="#a0bc8a" opacity=".75"/>
                  <ellipse cx="100" cy="82" rx="11" ry="5" transform="rotate(-15 100 82)" fill="#7a9e7e" opacity=".7"/>
                  <ellipse cx="148" cy="76" rx="7" ry="3.5" transform="rotate(-38 148 76)" fill="#8fac7a" opacity=".6"/>
                  <path d="M180 100 Q200 80 230 70" stroke="#7a9e7e" strokeWidth="1.2" fill="none"/>
                  <path d="M180 100 Q210 75 245 60" stroke="#7a9e7e" strokeWidth="1" fill="none"/>
                  <path d="M180 100 Q215 85 260 82" stroke="#7a9e7e" strokeWidth="0.9" fill="none"/>
                  <ellipse cx="230" cy="70" rx="10" ry="5" transform="rotate(30 230 70)" fill="#8fac7a" opacity=".85"/>
                  <ellipse cx="245" cy="60" rx="9" ry="4.5" transform="rotate(45 245 60)" fill="#a0bc8a" opacity=".75"/>
                  <ellipse cx="260" cy="82" rx="11" ry="5" transform="rotate(15 260 82)" fill="#7a9e7e" opacity=".7"/>
                  <ellipse cx="212" cy="76" rx="7" ry="3.5" transform="rotate(38 212 76)" fill="#8fac7a" opacity=".6"/>
                  <circle cx="130" cy="70" r="4.5" fill="#d4a5a5" opacity=".8"/>
                  <circle cx="130" cy="70" r="2.5" fill="#e8c4c4" opacity=".9"/>
                  <circle cx="115" cy="60" r="4" fill="#c9b8d4" opacity=".75"/>
                  <circle cx="115" cy="60" r="2" fill="#e0d4ec" opacity=".85"/>
                  <circle cx="100" cy="82" r="5" fill="#d4a5a5" opacity=".7"/>
                  <circle cx="230" cy="70" r="4.5" fill="#d4a5a5" opacity=".8"/>
                  <circle cx="230" cy="70" r="2.5" fill="#e8c4c4" opacity=".9"/>
                  <circle cx="245" cy="60" r="4" fill="#c9b8d4" opacity=".75"/>
                  <circle cx="245" cy="60" r="2" fill="#e0d4ec" opacity=".85"/>
                  <circle cx="260" cy="82" r="5" fill="#d4a5a5" opacity=".7"/>
                  <circle cx="180" cy="100" r="6" fill="#e8c4c4" opacity=".9"/>
                  <circle cx="180" cy="100" r="3.5" fill="#f5dede" opacity=".95"/>
                  <circle cx="180" cy="100" r="1.8" fill="#b8977e"/>
                </svg>
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
