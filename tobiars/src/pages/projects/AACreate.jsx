import React from "react";
import { Box, Card, Button, Text } from "@dentsu-ui/components";
import { useNavigate } from "react-router-dom";

export default function AACreate() {
  const nav = useNavigate();
  return (
    <Box style={{ padding: 40, display: "flex", justifyContent: "center" }}>
      <Card style={{ width: 720, padding: 48, textAlign: "center" }}>
        <Text variant="h1" style={{ marginBottom: 12 }}>AA Projects</Text>
        <Text style={{ marginBottom: 24 }}>Create or import AA projects:</Text>

        <Box style={{ display: "flex", flexDirection: "column", gap: 12, alignItems: "center" }}>
          <Button style={{ width: "60%" }} onClick={() => nav("/projects/aa/new")}>
            Create AA Project
          </Button>
          <Button style={{ width: "60%" }} onClick={() => nav("/projects/aa/import")}>
            Import from Template
          </Button>
        </Box>
      </Card>
    </Box>
  );
}