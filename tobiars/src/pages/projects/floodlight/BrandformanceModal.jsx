import React, { useState } from "react";
import { Box, Card, Text, Button, TextInput, Portal } from "@dentsu-ui/components";
import { useNavigate } from "react-router-dom";

function BrandformancePopup({
  open,
  onClose,
  onConfirm,
  projectName,
  analysisName,
  setAnalysisName,
}) {
  if (!open) return null;

  return (
    <Portal>
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "rgba(0,0,0,0.4)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 99999,
        }}
      >
        <Card
          style={{
            width: 400,
            padding: 30,
            borderRadius: 10,
            backgroundColor: "#fff8dc",
            boxShadow: "0px 4px 20px rgba(0,0,0,0.3)",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Text variant="h3" style={{ fontWeight: "bold", marginBottom: 20 }}>
            Brandformance Analysis for Project: {projectName || "Untitled Project"}
          </Text>

          <Text style={{ marginBottom: 8 }}>Enter Analysis Name:</Text>
          <TextInput
            placeholder="Brandformance 1"
            value={analysisName}
            onChange={(e) => setAnalysisName(e.target.value)}
            style={{ marginBottom: 20 }}
          />

          <Box style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
            <Button variant="primary" onClick={() => onConfirm(analysisName)} style={{ flex: 1 }}>
              Confirm
            </Button>
            <Button variant="secondary" onClick={onClose} style={{ flex: 1 }}>
              Cancel
            </Button>
          </Box>
        </Card>
      </div>
    </Portal>
  );
}

// ✅ Brandformance Page (Main Component)
export default function BrandformanceModal({ projectName }) {
  const navigate = useNavigate();
  const [popupOpen, setPopupOpen] = useState(true);
  const [analysisName, setAnalysisName] = useState("");
  const [brand] = useState("Sample Brand"); // you can replace this with actual selected brand
  const [project] = useState(projectName || "ADH Project");
  const [floodlightId] = useState("12345");
  const [file] = useState({ name: "example.xlsx" }); // for demo

  const handleConfirm = (name) => {
    console.log("Confirmed analysis:", name);

    // ✅ Navigate to Brand Dashboard with all details
    navigate("/projects/floodlight/brand-dashboard", {
      state: {
        brand,
        analysisName: name,
        project,
        floodlightId,
        file,
      },
    });

    setPopupOpen(false);
  };

  return (
    <BrandformancePopup
      open={popupOpen}
      onClose={() => setPopupOpen(false)}
      onConfirm={handleConfirm}
      projectName={projectName}
      analysisName={analysisName}
      setAnalysisName={setAnalysisName}
    />
  );
}
