// src/pages/projects/floodlight/ReachFrequencyPage.jsx
import React, { useState } from "react";
import { Box, Card, Text, Button, TextInput, Portal } from "@dentsu-ui/components";
import ReachDashboard from "./ReachDashboard";

// Popup component
function ReachFrequencyPopup({ open, onClose, onConfirm, projectName, analysisName, setAnalysisName }) {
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
            backgroundColor: "#e0f7fa",
            boxShadow: "0px 4px 20px rgba(0,0,0,0.3)",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Text variant="h3" style={{ fontWeight: "bold", marginBottom: 20 }}>
            Reach Frequency Analysis for Project: {projectName || "Untitled Project"}
          </Text>

          <Text style={{ marginBottom: 8 }}>Enter Analysis Name:</Text>
          <TextInput
            placeholder="Reach Frequency 1"
            value={analysisName}
            onChange={(e) => setAnalysisName(e.target.value)}
            style={{ marginBottom: 20 }}
          />

          <Box style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
            <Button
              variant="primary"
              onClick={() => onConfirm(analysisName)}
              style={{ flex: 1 }}
            >
              Confirm
            </Button>
            <Button
              variant="secondary"
              onClick={onClose}
              style={{ flex: 1 }}
            >
              Cancel
            </Button>
          </Box>
        </Card>
      </div>
    </Portal>
  );
}

// Main Page component
export default function ReachFrequencyPage({ projectName }) {
  const [popupOpen, setPopupOpen] = useState(true);
  const [analysisName, setAnalysisName] = useState("");

  const handleConfirm = (name) => {
    console.log("Confirmed Reach Frequency Analysis:", name);
    setPopupOpen(false); // hide popup and show dashboard
  };

  return (
    <div>
      {/* Popup */}
      <ReachFrequencyPopup
        open={popupOpen}
        onClose={() => setPopupOpen(false)}
        onConfirm={handleConfirm}
        projectName={projectName}
        analysisName={analysisName}
        setAnalysisName={setAnalysisName}
      />

      {/* Dashboard visible only after popup is closed */}
      {!popupOpen && <ReachDashboard projectName={projectName} />}
    </div>
  );
}
