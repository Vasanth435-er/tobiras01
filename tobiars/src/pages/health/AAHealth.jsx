import React from "react";
import { Box, Card, Text } from "@dentsu-ui/components";

export default function AAHealth() {
  return (
    <Box style={{ padding: 40, display: "flex", justifyContent: "center" }}>
      <Card style={{ width: 760, padding: 32 }}>
        <Text variant="h2">AA Health Check</Text>
        <Text style={{ marginTop: 12 }}>Health summary and checks for AA.</Text>
      </Card>
    </Box>           
  );
}