import { useState } from "react";
import { MapPin, Truck, Banknote, Clock } from "lucide-react";

const CITY_DATA = {
  Lahore: { eta: "1–2 business days", cod: true, courier: "Express Rider / TCS" },
  Faisalabad: { eta: "2–3 business days", cod: true, courier: "TCS / Leopards" },
  Islamabad: { eta: "2–3 business days", cod: true, courier: "TCS / PostEx" },
  Rawalpindi: { eta: "2–3 business days", cod: true, courier: "TCS / PostEx" },
  Karachi: { eta: "3–4 business days", cod: true, courier: "TCS / Leopards" },
  Multan: { eta: "2–4 business days", cod: true, courier: "Leopards / PostEx" },
  Peshawar: { eta: "3–5 business days", cod: true, courier: "TCS" },
  Quetta: { eta: "4–6 business days", cod: true, courier: "TCS" },
};

const CITIES = Object.keys(CITY_DATA);

export default function CityEtaEstimator({ compact = false }) {
  const [city, setCity] = useState("Lahore");
  const info = CITY_DATA[city];

  return (
    <div
      className={compact ? "" : "panel-card"}
      style={
        compact
          ? {
              padding: 14,
              borderRadius: 12,
              background: "var(--bg-subtle)",
              border: "1px solid var(--border-light)",
            }
          : undefined
      }
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
          marginBottom: 12,
          flexWrap: "wrap",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span className="trust-icon" style={{ width: 34, height: 34 }}>
            <MapPin size={16} />
          </span>
          <div>
            <h3 style={{ fontSize: 15, fontWeight: 700 }}>Delivery &amp; COD Estimator</h3>
            <p style={{ fontSize: 12, color: "var(--ink-muted)" }}>
              Check estimated arrival time by city
            </p>
          </div>
        </div>

        <select
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="form-control"
          aria-label="Select delivery city"
          style={{ width: "auto", minWidth: 160, padding: "8px 12px" }}
        >
          {CITIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
          gap: 10,
        }}
      >
        <div
          style={{
            padding: "10px 12px",
            borderRadius: 10,
            background: "var(--bg-surface)",
            border: "1px solid var(--border-light)",
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontSize: 13,
          }}
        >
          <Clock size={15} style={{ color: "var(--brand-accent-hover)", flexShrink: 0 }} />
          <div>
            <div style={{ fontSize: 11, color: "var(--ink-muted)" }}>Estimated Arrival</div>
            <strong>{info.eta}</strong>
          </div>
        </div>

        <div
          style={{
            padding: "10px 12px",
            borderRadius: 10,
            background: "var(--bg-surface)",
            border: "1px solid var(--border-light)",
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontSize: 13,
          }}
        >
          <Truck size={15} style={{ color: "var(--brand-accent-hover)", flexShrink: 0 }} />
          <div>
            <div style={{ fontSize: 11, color: "var(--ink-muted)" }}>Courier Partner</div>
            <strong>{info.courier}</strong>
          </div>
        </div>

        <div
          style={{
            padding: "10px 12px",
            borderRadius: 10,
            background: "var(--bg-surface)",
            border: "1px solid var(--border-light)",
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontSize: 13,
          }}
        >
          <Banknote size={15} style={{ color: "var(--success)", flexShrink: 0 }} />
          <div>
            <div style={{ fontSize: 11, color: "var(--ink-muted)" }}>Cash on Delivery</div>
            <strong style={{ color: "var(--success)" }}>
              {info.cod ? "Available" : "Prepaid only"}
            </strong>
          </div>
        </div>
      </div>
    </div>
  );
}