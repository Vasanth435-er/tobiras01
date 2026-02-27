import React from "react";
import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import { Box, Card, Text } from "@dentsu-ui/components";

import Login from "./pages/Login";
import Home from "./pages/Home";
import SimpleNav from "./components/SimpleNav";

/* Projects */
import ADHCreate from "./pages/projects/ADHCreate";
import ADHFirstParty from "./pages/projects/ADHFirstParty";
import ADHFloodlight from "./pages/projects/ADHFloodlight";
import AACreate from "./pages/projects/AACreate";
import History from "./pages/projects/History";

/* Floodlight subpages */
import MarketLevel from "./pages/projects/floodlight/MarketLevel";
import BrandformanceModal from "./pages/projects/floodlight/BrandformanceModal";
import ReachFrequencyPage from "./pages/projects/floodlight/ReachFrequencyPage";
import AudienceSpotlightPage from "./pages/projects/floodlight/AudienceSpotlightPage";
import BrandDashboard from "./pages/projects/floodlight/BrandDashboard";
import ReachDashboard from "./pages/projects/floodlight/ReachDashboard"; // ✅ Import ReachDashboard

/* Health */
import ADHHealth from "./pages/health/ADHHealth";
import AAHealth from "./pages/health/AAHealth";

export default function App() {
  const projectName = "My ADH Project";

  return (
    <Routes>
      {/* Redirect root to login */}
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* Login page */}
      <Route path="/login" element={<Login />} />

      {/* Routes with navigation */}
      <Route element={<AppLayout />}>
        <Route path="/home" element={<Home />} />

        {/* Projects */}
        <Route path="/projects/adh" element={<ADHCreate />} />
        <Route path="/projects/adh/first-party" element={<ADHFirstParty />} />
        <Route path="/projects/adh/floodlight" element={<ADHFloodlight />} />

        {/* Floodlight Subroutes */}
        <Route path="/projects/floodlight/market-level" element={<MarketLevel />} />
        <Route
          path="/projects/floodlight/brandformance"
          element={<BrandformanceModal projectName={projectName} />}
        />
        <Route
          path="/projects/floodlight/reach-frequency"
          element={<ReachFrequencyPage projectName={projectName} />}
        />
        <Route
          path="/projects/floodlight/audience-spotlight"
          element={<AudienceSpotlightPage projectName={projectName} />}
        />
        <Route
          path="/projects/floodlight/brand-dashboard"
          element={<BrandDashboard projectName={projectName} />}
        />
        <Route
          path="/projects/floodlight/reach-dashboard"
          element={<ReachDashboard projectName={projectName} />} // ✅ New route
        />

        <Route path="/projects/aa" element={<AACreate />} />
        <Route path="/history" element={<History />} />

        {/* Health */}
        <Route path="/health/adh" element={<ADHHealth />} />
        <Route path="/health/aa" element={<AAHealth />} />

        {/* Fallback */}
        <Route path="*" element={<PageFallback title="404 - Page Not Found" />} />
      </Route>
    </Routes>
  );
}

/* Layout with navigation */
function AppLayout() {
  return (
    <>
      <SimpleNav />
      <Outlet />
    </>
  );
}

/* 404 Fallback */
function PageFallback({ title }) {
  return (
    <Box p={6}>
      <Card p={6}>
        <Text variant="h2">{title}</Text>
        <Text>Page content will go here</Text>
      </Card>
    </Box>
  );
}
