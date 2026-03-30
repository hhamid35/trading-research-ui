import { Route, Routes } from "react-router-dom";
import AppShell from "./components/layout/AppShell";
import AuthGuard from "./components/layout/AuthGuard";

import LoginPage from "./routes/LoginPage";
import DashboardPage from "./routes/DashboardPage";
import ChatPage from "./routes/ChatPage";
import SourcesPage from "./routes/SourcesPage";
import SourceDetailPage from "./routes/SourceDetailPage";
import HypothesesPage from "./routes/HypothesesPage";
import HypothesisDetailPage from "./routes/HypothesisDetailPage";
import ManifestsPage from "./routes/ManifestsPage";
import ManifestDetailPage from "./routes/ManifestDetailPage";
import RunsPage from "./routes/RunsPage";
import RunDetailPage from "./routes/RunDetailPage";
import StrategiesPage from "./routes/StrategiesPage";
import StrategyDetailPage from "./routes/StrategyDetailPage";
import LivePage from "./routes/LivePage";
import LiveInstancePage from "./routes/LiveInstancePage";
import SettingsPage from "./routes/SettingsPage";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route
        element={
          <AuthGuard>
            <AppShell />
          </AuthGuard>
        }
      >
        <Route path="/" element={<DashboardPage />} />
        <Route path="/chat" element={<ChatPage />} />

        <Route path="/sources" element={<SourcesPage />} />
        <Route path="/sources/:sourceId" element={<SourceDetailPage />} />

        <Route path="/hypotheses" element={<HypothesesPage />} />
        <Route path="/hypotheses/:hypothesisId" element={<HypothesisDetailPage />} />

        <Route path="/experiments" element={<ManifestsPage />} />
        <Route path="/experiments/:manifestId" element={<ManifestDetailPage />} />

        <Route path="/runs" element={<RunsPage />} />
        <Route path="/runs/:runId" element={<RunDetailPage />} />

        <Route path="/strategies" element={<StrategiesPage />} />
        <Route path="/strategies/:strategyId" element={<StrategyDetailPage />} />

        <Route path="/live" element={<LivePage />} />
        <Route path="/live/:instanceId" element={<LiveInstancePage />} />

        <Route path="/settings" element={<SettingsPage />} />
      </Route>
    </Routes>
  );
}
