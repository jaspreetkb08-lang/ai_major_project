import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Archive,
  ArrowRight,
  BarChart3,
  CheckSquare,
  Clock,
  GitCompare,
  PlusCircle,
  Sparkles,
  Wand2,
} from 'lucide-react';
import { useAnalysisContext } from '../hooks/useAnalysisContext';
import { AI_TOOLS_PROFILES } from '../data/aiToolsData';
import { FIVE_TEST_CASES } from '../data/testCasesData';
import { ConfidentialityBadge } from '../components/ToolBadge';
import { WorkflowDiagram } from '../components/WorkflowDiagram';

export const DashboardPage: React.FC = () => {
  const { analysisHistory, savedReports, testValidations, openSavedReport } =
    useAnalysisContext();

  const totalAnalyses = analysisHistory.length;
  const totalSavedReports = savedReports.length;

  const validatedTestCount = useMemo(
    () =>
      Object.values(testValidations).filter((v) => v.validationStatus !== 'Pending')
        .length,
    [testValidations]
  );

  // Aggregate real recommended tools solely from actual analysis history
  const recommendedToolStats = useMemo(() => {
    const counts = new Map<string, { count: number; latestScore: number }>();
    for (const item of analysisHistory) {
      if (!item.topTool || item.topTool === 'N/A') continue;
      const existing = counts.get(item.topTool);
      if (existing) {
        counts.set(item.topTool, {
          count: existing.count + 1,
          latestScore: Math.max(existing.latestScore, item.topScore),
        });
      } else {
        counts.set(item.topTool, { count: 1, latestScore: item.topScore });
      }
    }
    return Array.from(counts.entries())
      .map(([name, info]) => ({ name, ...info }))
      .sort((a, b) => b.count - a.count);
  }, [analysisHistory]);

  return (
    <div className="space-y-6">
      {/* Hero / Welcome Banner */}
      <section className="rounded-2xl border border-[#E6E9F0] bg-gradient-to-br from-white via-white to-[#E9E5FF]/45 p-6 sm:p-8 shadow-card">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#4169E1]/20 bg-[#E9E5FF]/60 px-3 py-1 text-xs font-semibold text-[#17233D]">
              <Sparkles className="h-3.5 w-3.5 text-[#4169E1]" />
              <span>The right AI tool for every conversation</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#17233D]">
              Welcome to CommuniSelect
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#778197]">
              Analysing communication requirements — type, audience, purpose,
              confidentiality, and output format — to match your exact task with the
              most suitable AI platform, workflow, and prompt structure.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/analyze"
              className="inline-flex items-center gap-2 rounded-xl bg-[#4169E1] px-5 py-3 text-sm font-semibold text-white shadow-elevated hover:bg-[#3458c7] transition-all"
            >
              <PlusCircle className="h-4 w-4" />
              Start New Analysis
            </Link>
            <Link
              to="/compare"
              className="inline-flex items-center gap-2 rounded-xl border border-[#E6E9F0] bg-white px-4 py-3 text-sm font-semibold text-[#17233D] hover:bg-[#F8F9FC] transition-colors"
            >
              <GitCompare className="h-4 w-4 text-[#4169E1]" />
              Compare Tools
            </Link>
          </div>
        </div>
      </section>

      {/* Real Data Metrics */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-[#E6E9F0] bg-white p-5 shadow-card">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#778197]">
              Total Analyses
            </span>
            <div className="rounded-lg bg-[#E9E5FF] p-2 text-[#4169E1]">
              <BarChart3 className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-3 text-3xl font-extrabold text-[#17233D]">{totalAnalyses}</p>
          <p className="mt-1 text-xs text-[#778197]">
            Recorded in this browser from actual runs
          </p>
        </div>

        <div className="rounded-2xl border border-[#E6E9F0] bg-white p-5 shadow-card">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#778197]">
              Saved Reports
            </span>
            <div className="rounded-lg bg-[#C8F169]/45 p-2 text-[#17233D]">
              <Archive className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-3 text-3xl font-extrabold text-[#17233D]">
            {totalSavedReports}
          </p>
          <p className="mt-1 text-xs text-[#778197]">
            Persisted locally for quick reopening
          </p>
        </div>

        <div className="rounded-2xl border border-[#E6E9F0] bg-white p-5 shadow-card">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#778197]">
              Evaluated Platforms
            </span>
            <div className="rounded-lg bg-[#E9E5FF] p-2 text-[#4169E1]">
              <GitCompare className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-3 text-3xl font-extrabold text-[#17233D]">
            {AI_TOOLS_PROFILES.length}
          </p>
          <p className="mt-1 text-xs text-[#778197]">
            Tools benchmarked in capability matrix
          </p>
        </div>

        <div className="rounded-2xl border border-[#E6E9F0] bg-white p-5 shadow-card">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#778197]">
              Test Cases Reviewed
            </span>
            <div className="rounded-lg bg-[#F8F9FC] border border-[#E6E9F0] p-2 text-[#4169E1]">
              <CheckSquare className="h-4 w-4" />
            </div>
          </div>
          <p className="mt-3 text-3xl font-extrabold text-[#17233D]">
            {validatedTestCount} / {FIVE_TEST_CASES.length}
          </p>
          <p className="mt-1 text-xs text-[#778197]">
            Human-validated benchmark scenarios
          </p>
        </div>
      </section>

      {/* Main Grid: Recent History + Recommended AI Tools & Quick Links */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Analysis History */}
        <div className="lg:col-span-2 rounded-2xl border border-[#E6E9F0] bg-white p-5 sm:p-6 shadow-card flex flex-col">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="text-base font-bold text-[#17233D]">
                Recent Analysis History
              </h3>
              <p className="text-xs text-[#778197]">
                Real completed analyses from your workspace session
              </p>
            </div>
            <Link
              to="/reports"
              className="text-xs font-semibold text-[#4169E1] hover:underline inline-flex items-center gap-1"
            >
              Saved Reports <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {analysisHistory.length === 0 && savedReports.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center rounded-xl border border-dashed border-[#E6E9F0] bg-[#F8F9FC]/60 p-8 text-center">
              <Clock className="h-8 w-8 text-[#778197] mb-3" />
              <p className="text-sm font-semibold text-[#17233D]">
                No analyses recorded yet
              </p>
              <p className="mt-1 max-w-md text-xs text-[#778197]">
                Run a communication analysis or load one of the 5 test scenarios to see
                your real analysis history here.
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2.5">
                <Link
                  to="/analyze"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#4169E1] px-4 py-2 text-xs font-semibold text-white hover:bg-[#3458c7]"
                >
                  <PlusCircle className="h-3.5 w-3.5" />
                  Run First Analysis
                </Link>
                <Link
                  to="/test-cases"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E9F0] bg-white px-4 py-2 text-xs font-semibold text-[#17233D] hover:bg-[#F8F9FC]"
                >
                  Explore 5 Test Cases
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {analysisHistory.slice(0, 5).map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-[#E6E9F0] bg-[#F8F9FC]/50 p-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold text-[#17233D]">
                        {item.communicationType}
                      </span>
                      <span className="text-xs text-[#778197]">
                        for {item.audience}
                      </span>
                      <ConfidentialityBadge level={item.confidentialityLevel} />
                    </div>
                    <p className="mt-1 text-xs text-[#778197] truncate">
                      Purpose: {item.purpose}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="text-right">
                      <span className="inline-flex items-center rounded-lg bg-[#E9E5FF] px-2.5 py-1 text-xs font-semibold text-[#17233D]">
                        Top: {item.topTool}
                      </span>
                      <p className="mt-1 text-[11px] text-[#778197]">
                        {new Date(item.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              {analysisHistory.length === 0 && savedReports.length > 0 && (
                <div className="space-y-2.5">
                  {savedReports.slice(0, 4).map((rep) => (
                    <div
                      key={rep.id}
                      className="rounded-xl border border-[#E6E9F0] bg-[#F8F9FC]/50 p-3.5 flex items-center justify-between gap-3"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#17233D]">
                          {rep.result.communicationType} — {rep.result.audience}
                        </p>
                        <p className="text-xs text-[#778197]">{rep.result.purpose}</p>
                      </div>
                      <Link
                        to="/results"
                        onClick={() => openSavedReport(rep)}
                        className="text-xs font-semibold text-[#4169E1] hover:underline"
                      >
                        Open
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Recommended AI Tools + Quick Links */}
        <div className="space-y-6">
          <div className="rounded-2xl border border-[#E6E9F0] bg-white p-5 sm:p-6 shadow-card">
            <h3 className="text-base font-bold text-[#17233D]">
              Recommended AI Tools
            </h3>
            <p className="mt-1 text-xs text-[#778197]">
              {recommendedToolStats.length > 0
                ? 'Top-ranked tools from your completed analyses'
                : '8 AI platforms evaluated by CommuniSelect'}
            </p>

            {recommendedToolStats.length > 0 ? (
              <div className="mt-4 space-y-2.5">
                {recommendedToolStats.slice(0, 5).map((tool) => (
                  <div
                    key={tool.name}
                    className="flex items-center justify-between rounded-xl border border-[#E6E9F0] px-3.5 py-2.5"
                  >
                    <span className="text-sm font-semibold text-[#17233D]">
                      {tool.name}
                    </span>
                    <span className="rounded-full bg-[#C8F169]/50 px-2.5 py-0.5 text-xs font-semibold text-[#17233D]">
                      Selected {tool.count}x
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-4 flex flex-wrap gap-2">
                {AI_TOOLS_PROFILES.map((tool) => (
                  <Link
                    key={tool.name}
                    to="/compare"
                    className="rounded-lg border border-[#E6E9F0] bg-[#F8F9FC] px-2.5 py-1.5 text-xs font-medium text-[#17233D] hover:border-[#4169E1]/40 hover:bg-[#E9E5FF]/40 transition-colors"
                  >
                    {tool.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-[#E6E9F0] bg-white p-5 sm:p-6 shadow-card space-y-3">
            <h3 className="text-base font-bold text-[#17233D]">Quick Actions</h3>
            <Link
              to="/compare"
              className="flex items-center justify-between rounded-xl border border-[#E6E9F0] p-3.5 hover:border-[#4169E1]/40 hover:bg-[#F8F9FC] transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-[#E9E5FF] p-2 text-[#4169E1]">
                  <GitCompare className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#17233D]">
                    AI Tool Comparison
                  </p>
                  <p className="text-xs text-[#778197]">
                    Side-by-side matrix of 8 platforms
                  </p>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-[#778197]" />
            </Link>

            <Link
              to="/prompt-studio"
              className="flex items-center justify-between rounded-xl border border-[#E6E9F0] p-3.5 hover:border-[#4169E1]/40 hover:bg-[#F8F9FC] transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-[#C8F169]/50 p-2 text-[#17233D]">
                  <Wand2 className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#17233D]">
                    Prompt Engineering Studio
                  </p>
                  <p className="text-xs text-[#778197]">
                    Basic vs. Contextual vs. Advanced
                  </p>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-[#778197]" />
            </Link>
          </div>
        </div>
      </section>

      {/* Workflow Overview */}
      <WorkflowDiagram compact />
    </div>
  );
};
