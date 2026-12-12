import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AnalysisProvider } from './hooks/useAnalysisContext';
import { AppLayout } from './layouts/AppLayout';
import { DashboardPage } from './pages/DashboardPage';
import { NewAnalysisPage } from './pages/NewAnalysisPage';
import { AnalysisResultsPage } from './pages/AnalysisResultsPage';
import { ToolComparisonPage } from './pages/ToolComparisonPage';
import { PromptStudioPage } from './pages/PromptStudioPage';
import { SavedReportsPage } from './pages/SavedReportsPage';
import { TestCasesPage } from './pages/TestCasesPage';
import { AboutPage } from './pages/AboutPage';

export function App() {
  return (
    <BrowserRouter>
      <AnalysisProvider>
        <AppLayout>
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/analyze" element={<NewAnalysisPage />} />
            <Route path="/results" element={<AnalysisResultsPage />} />
            <Route path="/compare" element={<ToolComparisonPage />} />
            <Route path="/prompt-studio" element={<PromptStudioPage />} />
            <Route path="/reports" element={<SavedReportsPage />} />
            <Route path="/test-cases" element={<TestCasesPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AppLayout>
      </AnalysisProvider>
    </BrowserRouter>
  );
}

export default App;
