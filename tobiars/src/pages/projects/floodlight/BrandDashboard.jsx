// src/pages/projects/floodlight/BrandDashboard.jsx
import React, { useMemo } from "react";
import { Box, Card, Text, Button } from "@dentsu-ui/components";
import { useLocation } from "react-router-dom";
 
export default function BrandDashboard() {
  const { state } = useLocation();
  const {
    project,
    floodlightId,
    brand,
    analysisName,
    startDate,
    endDate,
    markets,
    file,
  } = state || {};
 
  const marketList = useMemo(() => {
    if (!markets) return [];
    if (Array.isArray(markets)) return markets;
    return String(markets)
      .split(",")
      .map((m) => m.trim())
      .filter(Boolean)
      .map((m) => {
        const parts = m.includes("|") ? m.split("|") : [m];
        return { label: parts[0]?.trim() || m, extra: parts.slice(1).join(" • ").trim() };
      });
  }, [markets]);
 
  const kpis = [
    "Raw",
    "Brand Exposures",
    "Post Exposures",
    "Unique Users",
    "Unique Converters",
    "Total Conversions",
    "CVR (%)",
  ];
 
  return (
    <Box p={6} bg="gray.50" minH="100vh" style={{ display: "grid", gap: 16 }}>
      {/* Centered big heading */}
      <Text
        as="h1"
        style={{
          fontSize: 40,
          lineHeight: 1.1,
          fontWeight: 800,
          textAlign: "center",
          marginBottom: 4,
        }}
      >
        Brandformance Analysis
      </Text>
 
      <Card p={5} bg="white" style={{ display: "grid", gap: 20 }}>
        {/* Row: Analysis Name, Floodlight ID, Data Range (horizontal) */}
        <Box
          style={{
            display: "grid",
            gridAutoFlow: "column",
            gridAutoColumns: "1fr",
            gap: 12,
          }}
        >
          <InfoPill title="Analysis Name" value={analysisName || "Brandformance 1"} />
          <InfoPill title="Floodlight ID" value={floodlightId || "—"} />
          <InfoPill
            title="Data Range"
            value={
              startDate && endDate ? `${startDate} to ${endDate}` : "Not selected"
            }
          />
        </Box>
 
        {/* Optional: second row with Project & Brand (still horizontal) */}
        <Box
          style={{
            display: "grid",
            gridAutoFlow: "column",
            gridAutoColumns: "1fr",
            gap: 12,
          }}
        >
          <InfoPill title="Project" value={project || "My ADH Project"} />
          <InfoPill title="Brand" value={brand || "Sample Brand"} />
        </Box>
 
        {/* Markets */}
        <SectionTitle>Markets</SectionTitle>
        {marketList.length === 0 ? (
          <Muted>No markets selected.</Muted>
        ) : (
          <Box style={{ display: "grid", gap: 8 }}>
            {marketList.map((m, i) => (
              <Box
                key={`${m.label}-${i}`}
                style={{
                  padding: 10,
                  border: "1px solid #e6e6e6",
                  borderRadius: 10,
                  background: "#fafafa",
                }}
              >
                <Text variant="body-strong">{m.label}</Text>
                {m.extra ? <Muted style={{ marginTop: 4 }}>{m.extra}</Muted> : null}
              </Box>
            ))}
          </Box>
        )}
 
        {/* Upload */}
        <SectionTitle>
          Uploaded Data for {marketList[0]?.label || "Market 1"}
        </SectionTitle>
        <Box
          style={{
            display: "grid",
            gridTemplateColumns: "1fr auto",
            gap: 12,
            alignItems: "center",
            maxWidth: 520,
          }}
        >
          <input type="file" />
          <Button variant="primary">Upload</Button>
        </Box>
        {file ? (
          <Text>
            <strong>Uploaded File:</strong> {file.name}
          </Text>
        ) : (
          <Muted>No data uploaded</Muted>
        )}
 
        {/* Metrics - horizontal chips */}
        <SectionTitle>Metrics</SectionTitle>
        <Box
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 10,
            alignItems: "center",
          }}
        >
          {kpis.map((label) => (
            <GreenChip key={label}>{label}</GreenChip>
          ))}
        </Box>
      </Card>
    </Box>
  );
}
 
/* ---------- UI helpers ---------- */
 
function SectionTitle({ children }) {
  return (
    <Text as="h3" style={{ fontWeight: 700, marginTop: 6 }}>
      {children}
    </Text>
  );
}
 
function Muted({ children, style }) {
  return (
    <Text color="gray.700" style={style}>
      {children}
    </Text>
  );
}
 
function InfoPill({ title, value }) {
  return (
    <Box
      style={{
        padding: 12,
        border: "1px solid #eaeaea",
        borderRadius: 12,
        background: "#fcfcfc",
        minHeight: 64,
      }}
    >
      <Text color="gray.700" style={{ marginBottom: 4 }}>
        {title}
      </Text>
      <Text variant="body-strong">{String(value)}</Text>
    </Box>
  );
}
 
function GreenChip({ children }) {
  return (
    <div
      style={{
        padding: "8px 12px",
        borderRadius: 6,
        fontWeight: 700,
        fontSize: 14,
        background: "#EAF7EE",
        border: "1px solid #2ECC71",
        color: "#1B5E20",
        textAlign: "center",
      }}
    >
      {children}
    </div>
  );
}
 