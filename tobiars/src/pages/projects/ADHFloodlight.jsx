import React, { useState, useRef, useEffect } from "react";
import { Box, Card, Text, Button, TextInput } from "@dentsu-ui/components";
import { useNavigate } from "react-router-dom";
import BrandformanceModal from "./floodlight/BrandformanceModal"; // import modal

export default function ADHFloodlight() {
  const navigate = useNavigate();
  const [project, setProject] = useState("");
  const [floodlightId, setFloodlightId] = useState("");
  const [openSuggestions, setOpenSuggestions] = useState(false);
  const [showBrandModal, setShowBrandModal] = useState(false);
  const ref = useRef(null);

  const demoProjects = ["Onam Campaign", "abc campaign", "aaa", "admin"];
  const filtered = project
    ? demoProjects.filter((p) => p.toLowerCase().includes(project.toLowerCase()))
    : [];

  useEffect(() => {
    function handleClickOutside(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpenSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // ✅ Handle modal submit and navigate to Brand Dashboard
  const handleBrandSubmit = ({ brand, file, analysisName }) => {
    navigate("/projects/floodlight/brand-dashboard", {
      state: { brand, file, analysisName, project, floodlightId },
    });
    setShowBrandModal(false);
  };

  return (
    <Box style={{ padding: 40, display: "flex", justifyContent: "center" }}>
      <Card style={{ width: 760, padding: 40 }}>
        <Text variant="h2" style={{ marginBottom: 16 }}>
          Floodlight Analysis
        </Text>

        {/* Project Input */}
        <Box style={{ width: "60%", margin: "0 auto 20px" }} ref={ref}>
          <Text style={{ marginBottom: 8, fontWeight: 600 }}>Project Name:</Text>
          <TextInput
            placeholder="Enter project name"
            value={project}
            onChange={(e) => {
              setProject(e.target.value);
              setOpenSuggestions(true);
            }}
            onFocus={() => setOpenSuggestions(true)}
            style={{ width: "100%" }}
          />
          {openSuggestions && filtered.length > 0 && (
            <Box
              style={{
                position: "absolute",
                background: "#fff",
                border: "1px solid rgba(0,0,0,0.08)",
                borderRadius: 6,
                marginTop: 4,
                width: "60%",
                maxHeight: 200,
                overflowY: "auto",
                zIndex: 1000,
              }}
            >
              {filtered.map((p) => (
                <Box
                  key={p}
                  style={{
                    padding: 10,
                    cursor: "pointer",
                    borderBottom: "1px solid rgba(0,0,0,0.04)",
                  }}
                  onClick={() => {
                    setProject(p);
                    setOpenSuggestions(false);
                  }}
                >
                  {p}
                </Box>
              ))}
            </Box>
          )}
        </Box>

        {/* Floodlight ID Input */}
        <Box style={{ width: "60%", margin: "12px auto 24px" }}>
          <Text style={{ marginBottom: 8, fontWeight: 600 }}>
            Floodlight ID (optional):
          </Text>
          <TextInput
            placeholder="Enter Floodlight ID"
            value={floodlightId}
            onChange={(e) => setFloodlightId(e.target.value)}
          />
        </Box>

        <Box style={{ display: "flex", gap: 12, justifyContent: "center", marginBottom: 12 }}>
          <Button variant="primary" onClick={() => navigate("/projects/adh")}>
            Overall Level
          </Button>
          <Button variant="primary" onClick={() => navigate("/projects/floodlight/market-level")}>
            Market Level
          </Button>
          {/* ✅ Button to open Brand Dashboard Modal */}
          <Button variant="primary" onClick={() => setShowBrandModal(true)}>
            Brand Dashboard
          </Button>
        </Box>

        {/* Brandformance Modal */}
        {showBrandModal && (
          <BrandformanceModal
            show={showBrandModal}
            onClose={() => setShowBrandModal(false)}
            onSubmit={handleBrandSubmit}
          />
        )}
      </Card>
    </Box>
  );
}
