"use client";

import { useMemo, useState } from "react";
import { beautyStartups } from "@/lib/startups";

const uniqueCities = Array.from(
  new Set(beautyStartups.map((startup) => startup.headquarters)),
).sort((a, b) => a.localeCompare(b));

export default function Page() {
  const [query, setQuery] = useState("");
  const [city, setCity] = useState<string>("all");

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return beautyStartups.filter(({ name, instagramHandle, focus, notes, headquarters }) => {
      const matchesQuery =
        normalizedQuery.length === 0 ||
        [name, instagramHandle, focus, notes, headquarters]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery);
      const matchesCity = city === "all" || headquarters === city;
      return matchesQuery && matchesCity;
    });
  }, [query, city]);

  return (
    <main
      style={{
        padding: "3rem clamp(1rem, 5vw, 5rem)",
        maxWidth: "1200px",
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        gap: "2rem",
      }}
    >
      <header style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <p
          style={{
            textTransform: "uppercase",
            letterSpacing: "0.2em",
            fontSize: "0.75rem",
            fontWeight: 600,
            color: "#6f6a82",
          }}
        >
          Lead List
        </p>
        <h1
          style={{
            fontSize: "2.5rem",
            lineHeight: 1.1,
            margin: 0,
          }}
        >
          Indian Beauty Product Startups on Instagram
        </h1>
        <p style={{ maxWidth: "60ch", color: "#4a425f", fontSize: "1rem" }}>
          Qualified list of 50 high-growth Indian beauty and personal care brands
          with active Instagram communities. Use this intel to prioritize outreach
          for paid social, influencer, and performance marketing retainers.
        </p>
      </header>

      <section
        style={{
          display: "grid",
          gap: "1rem",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          alignItems: "flex-end",
        }}
      >
        <label style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          <span style={{ fontWeight: 600, color: "#352b4d" }}>Search</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Filter by brand, handle, or focus"
            style={{
              padding: "0.75rem 1rem",
              borderRadius: "0.75rem",
              border: "1px solid #cbc5dd",
              fontSize: "1rem",
              transition: "border-color 0.2s ease, box-shadow 0.2s ease",
            }}
          />
        </label>

        <label style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          <span style={{ fontWeight: 600, color: "#352b4d" }}>Headquarters</span>
          <select
            value={city}
            onChange={(event) => setCity(event.target.value)}
            style={{
              padding: "0.75rem 1rem",
              borderRadius: "0.75rem",
              border: "1px solid #cbc5dd",
              fontSize: "1rem",
            }}
          >
            <option value="all">All cities</option>
            {uniqueCities.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <div
          style={{
            background: "#352b4d",
            color: "white",
            padding: "1rem 1.5rem",
            borderRadius: "1rem",
            display: "flex",
            flexDirection: "column",
            gap: "0.25rem",
            boxShadow: "0 20px 40px rgba(53, 43, 77, 0.35)",
          }}
        >
          <span style={{ fontSize: "0.875rem", opacity: 0.7 }}>Qualified leads</span>
          <strong style={{ fontSize: "2rem" }}>{filtered.length}</strong>
          <span style={{ fontSize: "0.875rem", opacity: 0.75 }}>
            Showing {filtered.length} of {beautyStartups.length}
          </span>
        </div>
      </section>

      <section
        style={{
          overflowX: "auto",
          borderRadius: "1.5rem",
          border: "1px solid #e0dbef",
          background: "white",
          boxShadow: "0 12px 32px rgba(34, 28, 53, 0.08)",
        }}
      >
        <table style={{ width: "100%", minWidth: "900px" }}>
          <thead>
            <tr style={{ background: "#f2effb", textAlign: "left" }}>
              <th style={headerCellStyle}>Startup</th>
              <th style={headerCellStyle}>Instagram</th>
              <th style={headerCellStyle}>Headquarters</th>
              <th style={headerCellStyle}>Focus</th>
              <th style={headerCellStyle}>Why it matters</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((startup) => (
              <tr key={startup.instagramHandle} style={{ borderTop: "1px solid #f1edf9" }}>
                <td style={cellStyle}>
                  <div style={{ display: "flex", flexDirection: "column" }}>
                    <strong style={{ fontSize: "1rem" }}>{startup.name}</strong>
                    <span style={{ fontSize: "0.85rem", color: "#6f6a82" }}>
                      Beauty & personal care
                    </span>
                  </div>
                </td>
                <td style={cellStyle}>
                  <a
                    href={startup.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "#5c43d1", fontWeight: 600 }}
                  >
                    {startup.instagramHandle}
                  </a>
                </td>
                <td style={cellStyle}>{startup.headquarters}</td>
                <td style={cellStyle}>{startup.focus}</td>
                <td style={cellStyle}>{startup.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
}

const headerCellStyle: React.CSSProperties = {
  padding: "1rem 1.5rem",
  fontSize: "0.875rem",
  fontWeight: 700,
  letterSpacing: "0.02em",
  color: "#352b4d",
  borderBottom: "1px solid #e0dbef",
};

const cellStyle: React.CSSProperties = {
  padding: "1rem 1.5rem",
  fontSize: "0.95rem",
  color: "#352b4d",
  verticalAlign: "top",
};
