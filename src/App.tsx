import { useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "./hooks/useTheme";
import { AuthProvider } from "./hooks/useAuth";
import { StudentStoreProvider } from "./hooks/useStudentStore";
import { AppShell } from "./components/layout/AppShell";
import { GlobalSearchModal } from "./components/search/GlobalSearchModal";
import { LandingPage } from "./pages/LandingPage";
import { AuthPage } from "./pages/AuthPage";
import { DashboardPage } from "./pages/DashboardPage";
import { RoadmapPage } from "./pages/RoadmapPage";
import { LessonWorkspacePage } from "./pages/LessonWorkspacePage";
import { PlaygroundPage } from "./pages/PlaygroundPage";
import { LabsPage } from "./pages/LabsPage";
import { PracticeArenaPage } from "./pages/PracticeArenaPage";
import { ExamCenterPage } from "./pages/ExamCenterPage";
import { ReferencePage } from "./pages/ReferencePage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { NotesBookmarksPage } from "./pages/NotesBookmarksPage";
import { RevisionCenterPage } from "./pages/RevisionCenterPage";
import { AnalyticsPage } from "./pages/AnalyticsPage";
import { SettingsPage } from "./pages/SettingsPage";
import { AdminPage } from "./pages/AdminPage";

function AppRoutes() {
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <AppShell onOpenSearch={() => setSearchOpen(true)}>
      <GlobalSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/roadmap" element={<RoadmapPage />} />
        <Route path="/learn" element={<LessonWorkspacePage />} />
        <Route path="/learn/:lessonId" element={<LessonWorkspacePage />} />
        <Route path="/playground" element={<PlaygroundPage />} />
        <Route path="/labs" element={<LabsPage />} />
        <Route path="/practice" element={<PracticeArenaPage />} />
        <Route path="/exams" element={<ExamCenterPage />} />
        <Route path="/reference" element={<ReferencePage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/notes" element={<NotesBookmarksPage />} />
        <Route path="/revision" element={<RevisionCenterPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppShell>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <StudentStoreProvider>
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
        </StudentStoreProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
