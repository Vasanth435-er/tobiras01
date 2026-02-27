import React from "react";
import { Box, Card, Text, Button } from "@dentsu-ui/components";
import { useNavigate } from "react-router-dom";

export default function ADHCreate() {
  const navigate = useNavigate();
  const headerOffset = 56; // same as header height

  return (
    <Box
      style={{
        minHeight: `calc(100vh - ${headerOffset}px)`,
        paddingTop: headerOffset,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f7f8fb",
        padding: 24,
      }}
    >
      <Card style={{ width: 720, padding: 48, textAlign: "center" }}>
        <Text variant="h1" style={{ marginBottom: 8 }}>
          ADH Projects
        </Text>
        <Text style={{ marginBottom: 24 }}>Choose Analysis Option:</Text>

        <Box style={{ display: "flex", flexDirection: "column", gap: 12, alignItems: "center" }}>
          <Button
            style={{ width: "60%" }}
            variant="primary"
            onClick={() => navigate("/projects/adh/first-party")}
          >
            Analysis on First Party
          </Button>

          <Button
            style={{ width: "60%" }}
            variant="primary"
            onClick={() => navigate("/projects/adh/floodlight")}
          >
            Analysis on Floodlight ID
          </Button>
        </Box>
      </Card>
    </Box>
  );
}
