import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Box, 
  Card, 
  Button, 
  TextInput,
  Text,
  Stack
} from "@dentsu-ui/components";

export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username && password) {
      navigate("/home");
    }
  };

  return (
    <Box style={container}>
      <Card style={cardStyle}>
        <Box style={headerContainer}>
          <Text variant="h1" style={titleStyle}>Login</Text>
        </Box>
        
        <form onSubmit={handleSubmit} style={formStyle}>
          <div style={inputGroupStyle}>
            <Text variant="label" style={labelStyle}>Username</Text>
            <TextInput
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              style={inputStyle}
              placeholder="Enter username"
            />
          </div>

          <div style={inputGroupStyle}>
            <Text variant="label" style={labelStyle}>Password</Text>
            <TextInput
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={inputStyle}
              placeholder="Enter password"
            />
          </div>

          <Button 
            type="submit" 
            variant="primary" 
            style={buttonStyle}
          >
            Login
          </Button>
        </form>
      </Card>
    </Box>
  );
}

const container = {
  minHeight: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "#f7f8fb"
};

const cardStyle = {
  width: 400,
  padding: "32px 40px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  background: "#fff",
  borderRadius: 8,
  display: "flex",
  flexDirection: "column",
  gap: 32
};

const headerContainer = {
  marginBottom: 16,
  textAlign: "center"
};

const titleStyle = {
  fontSize: 28,
  fontWeight: 500,
  color: "#1a1a1a",
  margin: 0
};

const formStyle = {
  display: "flex",
  flexDirection: "column",
  gap: 24
};

const inputGroupStyle = {
  display: "flex",
  flexDirection: "column",
  gap: 8
};

const labelStyle = {
  fontSize: 14,
  color: "#444",
  fontWeight: 500
};

const inputStyle = {
  width: "100%",
  padding: "10px 12px",
  borderRadius: 4,
  border: "1px solid #ddd",
  fontSize: 14
};

const buttonStyle = {
  width: "100%",
  padding: "12px",
  marginTop: 8,
  background: "#0066ff",
  color: "#fff",
  border: "none",
  borderRadius: 4,
  fontSize: 14,
  fontWeight: 500,
  cursor: "pointer"
};