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
      scale: 2,
      useCORS: true,
      backgroundColor: "#fffdf9",
    });
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "px",
      format: [canvas.width / 2, canvas.height / 2],
    });
    pdf.addImage(imgData, "PNG", 0, 0, canvas.width / 2, canvas.height / 2);
    pdf.save("wedding-invitation.pdf");
  };

  const downloadPNG = async () => {
    const canvas = await html2canvas(invitationRef.current, {
      scale: 2,
      useCORS: true,
      backgroundColor: "#fffdf9",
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
        <div className="header-line" />
        <div className="header-center">
          <span className="header-ornament">✦</span>
          <h1 className="app-title">Wedding Invitation Studio</h1>
          <span className="header-ornament">✦</span>
        </div>
        <div className="header-line" />
      </header>

      <div className="main-layout">

        {/* ── Form Panel ── */}
        <aside className="form-panel">
          <h2 className="form-title">Your Details</h2>
          <p className="form-subtitle">Fill in the fields — the invitation updates instantly</p>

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

          <div className="button-group">
            <button className="btn-primary" onClick={downloadPDF}>
              <span className="btn-icon">↓</span> PDF
            </button>
            <button className="btn-secondary" onClick={downloadPNG}>
              <span className="btn-icon">↓</span> PNG
            </button>
          </div>
        </aside>

        {/* ── Invitation Preview ── */}
        <div className="preview-wrapper">
          <p className="preview-label">◈ Preview ◈</p>

          <div className="card-shadow-wrap">
            <div className="invitation-card" ref={invitationRef}>

              {/* Угловые SVG-украшения */}
              {/* ↖ top-left */}
              <svg className="corner corner-tl" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
                <polyline points="36,4 4,4 4,36" stroke="#c9a96e" strokeWidth="1.3" strokeLinecap="square"/>
                <line x1="36" y1="4" x2="36" y2="10" stroke="#c9a96e" strokeWidth="1.3" strokeLinecap="square"/>
                <line x1="4" y1="36" x2="10" y2="36" stroke="#c9a96e" strokeWidth="1.3" strokeLinecap="square"/>
                <circle cx="4" cy="4" r="2.5" fill="#c9a96e"/>
              </svg>
              {/* ↗ top-right */}
              <svg className="corner corner-tr" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
                <polyline points="20,4 52,4 52,36" stroke="#c9a96e" strokeWidth="1.3" strokeLinecap="square"/>
                <line x1="20" y1="4" x2="20" y2="10" stroke="#c9a96e" strokeWidth="1.3" strokeLinecap="square"/>
                <line x1="52" y1="36" x2="46" y2="36" stroke="#c9a96e" strokeWidth="1.3" strokeLinecap="square"/>
                <circle cx="52" cy="4" r="2.5" fill="#c9a96e"/>
              </svg>
              {/* ↙ bottom-left */}
              <svg className="corner corner-bl" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
                <polyline points="4,20 4,52 36,52" stroke="#c9a96e" strokeWidth="1.3" strokeLinecap="square"/>
                <line x1="4" y1="20" x2="10" y2="20" stroke="#c9a96e" strokeWidth="1.3" strokeLinecap="square"/>
                <line x1="36" y1="52" x2="36" y2="46" stroke="#c9a96e" strokeWidth="1.3" strokeLinecap="square"/>
                <circle cx="4" cy="52" r="2.5" fill="#c9a96e"/>
              </svg>
              {/* ↘ bottom-right */}
              <svg className="corner corner-br" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
                <polyline points="52,20 52,52 20,52" stroke="#c9a96e" strokeWidth="1.3" strokeLinecap="square"/>
                <line x1="52" y1="20" x2="46" y2="20" stroke="#c9a96e" strokeWidth="1.3" strokeLinecap="square"/>
                <line x1="20" y1="52" x2="20" y2="46" stroke="#c9a96e" strokeWidth="1.3" strokeLinecap="square"/>
                <circle cx="52" cy="52" r="2.5" fill="#c9a96e"/>
              </svg>

              {/* Верхний ботанический декор */}
              <div className="botanical">
                <svg viewBox="0 0 200 36" fill="none" xmlns="http://www.w3.org/2000/svg" className="floral-svg">
                  <path d="M100 18 Q85 4 70 12 Q85 10 100 18Z" fill="#8fac7a" opacity=".7"/>
                  <path d="M100 18 Q115 4 130 12 Q115 10 100 18Z" fill="#8fac7a" opacity=".7"/>
                  <path d="M100 18 Q80 8 60 16 Q80 12 100 18Z" fill="#a5c090" opacity=".55"/>
                  <path d="M100 18 Q120 8 140 16 Q120 12 100 18Z" fill="#a5c090" opacity=".55"/>
                  <path d="M100 18 Q75 14 50 22 Q75 16 100 18Z" fill="#8fac7a" opacity=".45"/>
                  <path d="M100 18 Q125 14 150 22 Q125 16 100 18Z" fill="#8fac7a" opacity=".45"/>
                  <circle cx="100" cy="18" r="3.5" fill="#c9a96e"/>
                  <circle cx="70" cy="13" r="2" fill="#c9a96e" opacity=".6"/>
                  <circle cx="130" cy="13" r="2" fill="#c9a96e" opacity=".6"/>
                </svg>
              </div>

              {/* Основное содержимое */}
              <div className="card-body">
                <p className="card-eyebrow">Together with their families</p>

                <div className="card-names-block">
                  <span className="card-name">{form.name1 || "Bride"}</span>
                  <span className="card-amp">&</span>
                  <span className="card-name">{form.name2 || "Groom"}</span>
                </div>

                <div className="card-rule">
                  <span className="rule-dot">✦</span>
                  <span className="rule-line" />
                  <span className="rule-dot">❀</span>
                  <span className="rule-line" />
                  <span className="rule-dot">✦</span>
                </div>

                <p className="card-invite-text">invite you to celebrate</p>
                <p className="card-invite-text card-invite-bold">their wedding</p>

                <div className="card-rule" style={{ margin: "14px auto" }}>
                  <span className="rule-line" />
                </div>

                <div className="card-date-block">
                  <p className="card-date">{form.date || "Wedding date"}</p>
                  <p className="card-time">{form.time || "Time"}</p>
                </div>

                <div className="card-venue-block">
                  <p className="card-location">{form.location || "Venue"}</p>
                  <p className="card-address">{form.address || "Address"}</p>
                </div>

                <div className="card-rule">
                  <span className="rule-dot">✦</span>
                  <span className="rule-line" />
                  <span className="rule-dot">❀</span>
                  <span className="rule-line" />
                  <span className="rule-dot">✦</span>
                </div>

                <p className="card-message">
                  {form.message || "Your message to guests"}
                </p>

                <div className="card-footer">
                  <p className="card-dresscode">{form.dresscode || "Dress code"}</p>
                  <p className="card-rsvp">RSVP: {form.rsvp || "Phone number"}</p>
                </div>
              </div>

              {/* Нижний ботанический декор */}
              <div className="botanical botanical-flip">
                <svg viewBox="0 0 200 36" fill="none" xmlns="http://www.w3.org/2000/svg" className="floral-svg">
                  <path d="M100 18 Q85 4 70 12 Q85 10 100 18Z" fill="#8fac7a" opacity=".7"/>
                  <path d="M100 18 Q115 4 130 12 Q115 10 100 18Z" fill="#8fac7a" opacity=".7"/>
                  <path d="M100 18 Q80 8 60 16 Q80 12 100 18Z" fill="#a5c090" opacity=".55"/>
                  <path d="M100 18 Q120 8 140 16 Q120 12 100 18Z" fill="#a5c090" opacity=".55"/>
                  <path d="M100 18 Q75 14 50 22 Q75 16 100 18Z" fill="#8fac7a" opacity=".45"/>
                  <path d="M100 18 Q125 14 150 22 Q125 16 100 18Z" fill="#8fac7a" opacity=".45"/>
                  <circle cx="100" cy="18" r="3.5" fill="#c9a96e"/>
                  <circle cx="70" cy="13" r="2" fill="#c9a96e" opacity=".6"/>
                  <circle cx="130" cy="13" r="2" fill="#c9a96e" opacity=".6"/>
                </svg>
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
