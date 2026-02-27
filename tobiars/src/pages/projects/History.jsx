import React from "react";
import { Box, Card, Text, Button } from "@dentsu-ui/components";
import { Link } from "react-router-dom";

export default function History() {
  const items = [
    { id: 1, title: "ADH - Floodlight analysis #1", path: "/projects/adh/1" },
    { id: 2, title: "AA - Weekly report", path: "/projects/aa/2" }
  ];

  return (
    <Box style={{ padding: 40, display: "flex", justifyContent: "center" }}>
      <Card style={{ width: 760, padding: 32 }}>
        <Text variant="h2" style={{ marginBottom: 12 }}>Project History</Text>
        <Box style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {items.map(i => (
            <Box key={i.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Text>{i.title}</Text>
              <Button as={Link} to={i.path} variant="secondary">Open</Button>
            </Box>
          ))}
        </Box>
      </Card>
    </Box>
  );
}