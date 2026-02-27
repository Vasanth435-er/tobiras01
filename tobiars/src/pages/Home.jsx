import React from "react";
import { Box, Card, Text } from "@dentsu-ui/components";

export default function Home() {
  return (
    <Box
      style={{
        minHeight: "calc(100vh - 56px)", // match header height
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f7f8fb",
        padding: 24,
      }}
    >
      <Card style={{ maxWidth: 800, padding: 32, textAlign: "center" }}>
        <Text variant="h1">Welcome to Tobiras</Text>
        <Text>Select an option from the menu above to get started</Text>
      </Card>
    </Box>
  );
}
