// src/pages/projects/floodlight/MarketLevel.jsx
import React, { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Card, Text, TextInput, Button } from "@dentsu-ui/components";
 
export default function MarketLevel() {
  const navigate = useNavigate();
 
  const [floodlightId, setFloodlightId] = useState("");
  const [marketsCount, setMarketsCount] = useState(""); // "1".."5"
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [showUseCases, setShowUseCases] = useState(false);
  const [marketsData, setMarketsData] = useState([]); // [{ marketName, cityName, cityId, lineItemIds }]
 
  // update count + init rows
  const handleMarketsChange = (val) => {
    const value = String(val || "");
    setMarketsCount(value);
    const n = Number(value || 0);
 
    if (!n) return setMarketsData([]);
 
    setMarketsData((prev) =>
      Array.from({ length: n }, (_, i) => ({
        marketName: prev[i]?.marketName || `Market ${i + 1}`,
        cityName: prev[i]?.cityName || "",
        cityId: prev[i]?.cityId || "",
        lineItemIds: prev[i]?.lineItemIds || "",
      }))
    );
  };
 
  const updateMarketField = (idx, key, value) => {
    setMarketsData((prev) => {
      const next = [...prev];
      next[idx] = { ...next[idx], [key]: value };
      return next;
    });
  };
 
  // validation
  const isContinueDisabled = useMemo(() => {
    if (!floodlightId || !marketsCount || !startDate || !endDate) return true;
    const n = Number(marketsCount);
    for (let i = 0; i < n; i++) {
      const r = marketsData[i] || {};
      if (!r.cityName || !r.cityId || !r.lineItemIds) return true;
    }
    return false;
  }, [floodlightId, marketsCount, startDate, endDate, marketsData]);
 
  const handleUseCaseSelect = (useCase) => {
    const markets = marketsData.map((m) => ({
      marketName: m.marketName,
      cityName: m.cityName,
      cityId: m.cityId,
      lineItemIds: m.lineItemIds, // comma string
    }));
 
    navigate(`/projects/floodlight/${useCase}`, {
      state: {
        floodlightId,
        startDate,
        endDate,
        marketsCount,
        markets,
        useCase,
      },
    });
  };
 
  return (
    <Box
      style={{
        minHeight: "100vh",
        width: "100vw",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#fafbfc",
        padding: 24,
      }}
    >
      <Card
        style={{
          width: 620,
          padding: 40,
          borderRadius: 12,
          boxShadow: "0 4px 24px rgba(0,0,0,0.10)",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#fff",
          gap: 12,
          overflow: "visible",
          position: "relative",
          zIndex: 1,
        }}
      >
        <Text
          as="h2"
          style={{
            fontSize: "2.2rem",
            fontWeight: 800,
            textAlign: "center",
            color: "#183a7d",
            background: "#f3f7ff",
            padding: "12px 0",
            borderRadius: 8,
            letterSpacing: "0.02em",
            marginBottom: 8,
          }}
        >
          Floodlight Analysis at a Market Level
        </Text>
 
        {/* Floodlight ID */}
        <Text style={{ marginBottom: 6, fontWeight: 500 }}>Floodlight ID</Text>
        <TextInput
          type="text"
          placeholder="Floodlight ID"
          value={floodlightId}
          onChange={(e) => setFloodlightId(e.target.value)}
          style={{ marginBottom: 12 }}
        />
 
        {/* Number of markets (native select to avoid dropdown issues) */}
        <Text style={{ marginBottom: 6, fontWeight: 500 }}>Enter the number of markets</Text>
        <Box
          style={{
            marginBottom: 12,
            border: "1px solid #d1d5db",
            borderRadius: 8,
            padding: 6,
            background: "#fff",
            width: "100%",
          }}
        >
          <select
            value={marketsCount}
            onChange={(e) => handleMarketsChange(e.target.value)}
            style={{
              width: "100%",
              border: "none",
              outline: "none",
              fontSize: 14,
              background: "transparent",
              padding: "6px 4px",
              appearance: "none",
              cursor: "pointer",
            }}
          >
            <option value="" disabled>
              Number of markets
            </option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3">3</option>
            <option value="4">4</option>
            <option value="5">5</option>
          </select>
        </Box>
 
        {/* Date Range */}
        <Text style={{ marginBottom: 6, fontWeight: 500 }}>Date Range</Text>
        <Box style={{ display: "flex", gap: 12, marginBottom: 4 }}>
          <TextInput
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            style={{ flex: 1 }}
            placeholder="Start Date"
          />
          <TextInput
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            style={{ flex: 1 }}
            placeholder="End Date"
          />
        </Box>
 
        {/* Dynamic market blocks */}
        {Number(marketsCount) > 0 && (
          <Box style={{ display: "grid", gap: 16, marginTop: 8 }}>
            {Array.from({ length: Number(marketsCount) }).map((_, idx) => {
              const r = marketsData[idx] || {};
              return (
                <Card
                  key={idx}
                  style={{
                    padding: 16,
                    borderRadius: 10,
                    background: "#f9fafb",
                    display: "grid",
                    gap: 10,
                  }}
                >
                  <Text as="h3" style={{ fontWeight: 700 }}>
                    Market {idx + 1}
                  </Text>
 
                  <Text style={{ fontWeight: 500 }}>City Name (for Market {idx + 1})</Text>
                  <TextInput
                    type="text"
                    placeholder="Enter City Name"
                    value={r.cityName || ""}
                    onChange={(e) => updateMarketField(idx, "cityName", e.target.value)}
                  />
 
                  <Text style={{ fontWeight: 500 }}>
                    City ID (compulsory for Brandformance) (for Market {idx + 1})
                  </Text>
                  <TextInput
                    type="text"
                    placeholder="e.g., 56"
                    value={r.cityId || ""}
                    onChange={(e) => updateMarketField(idx, "cityId", e.target.value)}
                  />
 
                  <Text style={{ fontWeight: 500 }}>Line Item ID(s) (for Market {idx + 1})</Text>
                  <TextInput
                    type="text"
                    placeholder="e.g., 123,44"
                    value={r.lineItemIds || ""}
                    onChange={(e) => updateMarketField(idx, "lineItemIds", e.target.value)}
                  />
                </Card>
              );
            })}
          </Box>
        )}
 
        {/* Continue (inline handler so no-unused-vars warning) */}
        <Button
          style={{ marginTop: 16 }}
          variant="primary"
          onClick={() => setShowUseCases(true)}
          disabled={isContinueDisabled}
        >
          Choose Use Case
        </Button>
 
        {showUseCases && (
          <Box style={{ marginTop: 16, textAlign: "center" }}>
            <Text as="h3" style={{ marginBottom: 10, fontWeight: 600 }}>
              Select a Use Case:
            </Text>
            <Box style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
              <Button variant="primary" onClick={() => handleUseCaseSelect("brandformance")}>
                Brandformance
              </Button>
              <Button variant="primary" onClick={() => handleUseCaseSelect("reach-frequency")}>
                Reach Frequency
              </Button>
              <Button variant="primary" onClick={() => handleUseCaseSelect("audience-spotlight")}>
                Audience Spotlight
              </Button>
            </Box>
          </Box>
        )}
      </Card>
    </Box>
  );
}
 