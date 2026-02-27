// src/pages/projects/floodlight/ReachDashboard.jsx
import React, { useMemo, useState } from "react";
import { Box, Card, Text, Button } from "@dentsu-ui/components";
import { useLocation } from "react-router-dom";
 
export default function ReachDashboard() {
  const { state } = useLocation();
 
  const {
    project: projectName = "Project",
    floodlightId,
    startDate,
    endDate,
    marketName,
    cityName,
    cityId,
    lineItemId,
    lineItemIds,
    markets,
  } = state || {};
 
  // --- Build "Markets:" dynamic line ---
  const marketsText = useMemo(() => {
    const fmt = (m, idx = 1) => {
      const _market = m?.marketName ?? m?.name ?? m?.market ?? marketName ?? `Market ${idx}`;
      const _city = m?.cityName ?? cityName;
      const _cityId = m?.cityId ?? cityId;
      const _li = m?.lineItemIds ?? m?.lineItemId ?? lineItemIds ?? lineItemId;
 
      const liText = Array.isArray(_li) ? _li.join(",") : _li ?? "";
      const details = [
        _city ? `City: ${_city}` : null,
        _cityId ? `City ID: ${_cityId}` : null,
        liText ? `Line Item ID: ${liText}` : null,
      ]
        .filter(Boolean)
        .join("; ");
 
      return details ? `${_market} (${details})` : _market;
    };
 
    if (Array.isArray(markets) && markets.length) {
      return markets.map((m, i) => fmt(m, i + 1)).join("  |  ");
    }
    return fmt({}, 1);
  }, [markets, marketName, cityName, cityId, lineItemId, lineItemIds]);
 
  const [file, setFile] = useState(null);
  const [activeMetric, setActiveMetric] = useState("frequency");
 
  const onFileChange = (e) => setFile(e.target.files?.[0] || null);
 
  const MetricButton = ({ id, label }) => (
    <Button
      onClick={() => setActiveMetric(id)}
      variant={activeMetric === id ? "success" : "outline"}
      style={{
        width: "100%",
        justifyContent: "center",
        fontWeight: 600,
        borderRadius: 8,
      }}
    >
      {label}
    </Button>
  );
 
  const LegendItem = ({ label, swatch }) => (
    <Box style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <span
        style={{
          width: 14,
          height: 14,
          borderRadius: 4,
          background: swatch,
          display: "inline-block",
        }}
      />
      <Text>{label}</Text>
    </Box>
  );
 
  return (
    <Box p={6} bg="gray.50" minH="100vh" style={{ display: "grid", gap: 24 }}>
      {/* === MAIN PAGE HEADING === */}
      <Text
        as="h1"
        style={{
          fontSize: 36,
          fontWeight: 800,
          textAlign: "center",
          marginBottom: 4,
        }}
      >
        Reach Frequency Analysis
      </Text>
 
      {/* Header Section */}
      <Card
        p={5}
        bg="white"
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 16,
        }}
      >
        <Box style={{ display: "grid", gap: 6 }}>
          <Text as="h2" style={{ fontSize: 20, fontWeight: 700 }}>
            Calculated CVR (Click-Through Rate) and Reach Proportion:
          </Text>
 
          <Box style={{ display: "flex", flexWrap: "wrap", gap: 20, fontSize: 15 }}>
            <Text color="gray.700">
              <strong>Markets:</strong> {marketsText}
            </Text>
            {floodlightId && (
              <Text color="gray.700">
                <strong>Floodlight ID:</strong> {floodlightId}
              </Text>
            )}
            {(startDate || endDate) && (
              <Text color="gray.700">
                <strong>Date Range:</strong> {startDate || "—"} → {endDate || "—"}
              </Text>
            )}
            <Text color="gray.700">
              <strong>Project:</strong> {projectName}
            </Text>
          </Box>
        </Box>
 
        <Box style={{ display: "grid", gap: 8, justifyItems: "end" }}>
          <label htmlFor="reach-upload" style={{ fontWeight: 600 }}>
            Choose File
          </label>
          <input
            id="reach-upload"
            type="file"
            accept=".xlsx,.xls,.csv"
            onChange={onFileChange}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              borderRadius: 8,
              width: 250,
            }}
          />
          <Button
            variant="primary"
            disabled={!file}
            onClick={() => alert(file ? `Uploaded: ${file.name}` : "No file selected")}
            style={{ width: 140 }}
          >
            Upload
          </Button>
          {file && (
            <Text color="gray.700" style={{ textAlign: "right" }}>
              Selected File: <strong>{file.name}</strong>
            </Text>
          )}
        </Box>
      </Card>
 
      {/* Metrics + Graphs */}
      <Box
        style={{
          display: "grid",
          gap: 20,
          gridTemplateColumns: "200px 1fr",
          alignItems: "start",
        }}
      >
        {/* Left Menu */}
        <Card
          p={4}
          bg="white"
          style={{
            display: "grid",
            gap: 12,
            alignSelf: "stretch",
            textAlign: "center",
          }}
        >
          <MetricButton id="frequency" label="Frequency" />
          <MetricButton id="reach" label="Reach" />
          <MetricButton id="clickers" label="Clickers" />
          <MetricButton id="cvr" label="CVR (%)" />
          <MetricButton id="reachProp" label="Reach Proportion (%)" />
        </Card>
 
        {/* Right Charts */}
        <Box style={{ display: "grid", gap: 24 }}>
          <Card p={5} bg="white" style={{ display: "grid", gap: 14 }}>
            <Text as="h2" style={{ fontSize: 18, fontWeight: 700 }}>
              Combo Graph: Reach, CVR, and Reach Proportion
            </Text>
            <Box
              style={{
                display: "flex",
                gap: 20,
                flexWrap: "wrap",
                alignItems: "center",
              }}
            >
              <LegendItem label="Reach" swatch="#4cc9f0" />
              <LegendItem label="CVR (%)" swatch="#ff67a1" />
              <LegendItem label="Reach Proportion (%)" swatch="#6ee787" />
            </Box>
            <Box
              bg="gray.100"
              style={{
                border: "1px dashed #cbd5e1",
                minHeight: 260,
                borderRadius: 12,
                display: "grid",
                placeItems: "center",
              }}
            >
              <Text color="gray.600">No data to display</Text>
            </Box>
          </Card>
 
          <Card p={5} bg="white" style={{ display: "grid", gap: 14 }}>
            <Text as="h2" style={{ fontSize: 18, fontWeight: 700 }}>
              Cumulative Graph: Reach, CVR, and Reach Proportion
            </Text>
            <Box
              style={{
                display: "flex",
                gap: 20,
                flexWrap: "wrap",
                alignItems: "center",
              }}
            >
              <LegendItem label="Cumulative Reach" swatch="#4cc9f0" />
              <LegendItem label="Cumulative CVR" swatch="#ff67a1" />
              <LegendItem label="Cumulative Reach %" swatch="#6ee787" />
            </Box>
            <Box
              bg="gray.100"
              style={{
                border: "1px dashed #cbd5e1",
                minHeight: 260,
                borderRadius: 12,
                display: "grid",
                placeItems: "center",
              }}
            >
              <Text color="gray.600">No data to display</Text>
            </Box>
          </Card>
        </Box>
      </Box>
 
      <Text color="gray.600" style={{ textAlign: "center", fontSize: 14 }}>
        Reach Frequency Dashboard • {projectName}
      </Text>
    </Box>
  );
}
 