import React, { useState, useRef, useEffect } from "react";
import { Box, Card, Text, Button, TextInput } from "@dentsu-ui/components";
import { useNavigate } from "react-router-dom";

export default function ADHFirstParty() {
  const navigate = useNavigate();
  const [project, setProject] = useState("");
  const [openSuggestions, setOpenSuggestions] = useState(false);
  const inputRef = useRef(null);

  const demoProjects = ["Onam Campaign", "abc campaign", "aaa", "admin"];
  const filtered = project
    ? demoProjects.filter((p) => p.toLowerCase().includes(project.toLowerCase()))
    : [];

  useEffect(() => {
    function handleClickOutside(e) {
      if (inputRef.current && !inputRef.current.contains(e.target)) {
        setOpenSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <Box style={{ padding: 40, display: "flex", justifyContent: "center" }}>
      <Card style={{ width: 760, padding: 40, textAlign: "center" }}>
        <Text variant="h1" style={{ marginBottom: 8 }}>
          ADH First Party Analysis
        </Text>
        <Text style={{ marginBottom: 24 }}>Select a project:</Text>

        <Box style={{ width: "60%", margin: "0 auto 24px", textAlign: "left" }} ref={inputRef}>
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
                  style={{ padding: 10, cursor: "pointer", borderBottom: "1px solid rgba(0,0,0,0.04)" }}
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

        <Box style={{ display: "flex", flexDirection: "column", gap: 12, alignItems: "center" }}>
          <Button
            style={{ width: "40%" }}
            variant="primary"
            onClick={() => navigate("/projects/adh/first-party/overall")}
          >
            Overall Level
          </Button>
          <Button
            style={{ width: "40%" }}
            variant="primary"
            onClick={() => navigate("/projects/adh/first-party/market")}
          >
            Market Level
          </Button>
        </Box>
      </Card>
    </Box>
  );
}
