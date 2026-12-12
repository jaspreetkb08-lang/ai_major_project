import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  Award,
  BookmarkCheck,
  BookmarkPlus,
  Check,
  CheckCircle2,
  ClipboardCopy,
  Download,
  Edit3,
  ExternalLink,
  GitCompare,
  Layers,
  ListChecks,
  Loader2,
  PlusCircle,
  RefreshCw,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { useAnalysisContext } from '../hooks/useAnalysisContext';
import { AI_TOOLS_PROFILES } from '../data/aiToolsData';
import { ConfidentialityBadge } from '../components/ToolBadge';
import { PrivacyNoticeBanner } from '../components/PrivacyNoticeBanner';
import {
  downloadReportAsMarkdown,
  formatRecommendationText,
} from '../utils/storage';

function findToolWebsite(toolName: string): string | undefined {
  const normalized = toolName.trim().toLowerCase();
  const match = AI_TOOLS_PROFILES.find(
    (t) =>
      t.name.toLowerCase() === normalized ||
      normalized.includes(t.name.toLowerCase()) ||
      t.name.toLowerCase().includes(normalized)
  );
  return match?.officialWebsite;
}

export const AnalysisResultsPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    analysisStatus,
    analysisResult,
    analysisError,
    analysisErrorCode,
    analysisModel,
    analysisGeneratedAt,
    lastSubmittedPayload,
    retryAnalysis,
    isSubmitting,
    saveCurrentReport,
    isCurrentResultSaved,
    activeTestCase,
  } = useAnalysisContext();

  const [promptCopied, setPromptCopied] = useState(false);
  const [summaryCopied, setSummaryCopied] = useState(false);
  const [saveFeedback, setSaveFeedback] = useState<string | null>(null);

  const handleCopyPrompt = async () => {
    if (!analysisResult?.suggestedPrompt) return;
    try {
      await navigator.clipboard.writeText(analysisResult.suggestedPrompt);
      setPromptCopied(true);
      setTimeout(() => setPromptCopied(false), 2000);
    } catch {
      setPromptCopied(false);
    }
  };

  const handleCopyRecommendation = async () => {
    if (!analysisResult) return;
    try {
      await navigator.clipboard.writeText(formatRecommendationText(analysisResult));
      setSummaryCopied(true);
      setTimeout(() => setSummaryCopied(false), 2000);
    } catch {
      setSummaryCopied(false);
    }
  };

  const handleSaveReport = () => {
    const saved = saveCurrentReport();
    if (saved) {
      setSaveFeedback('Report saved to browser LocalStorage.');
      setTimeout(() => setSaveFeedback(null), 3000);
    }
  };

  const handleCompareTools = () => {
    if (!analysisResult) {
      navigate('/compare');
      return;
    }
    const toolNames = analysisResult.recommendedTools.map((t) => t.toolName);
    navigate('/compare', { state: { preselectedTools: toolNames } });
  };

  // IDLE STATE
  if (analysisStatus === 'idle') {
    return (
      <div className="max-w-3xl mx-auto rounded-2xl border border-[#E6E9F0] bg-white p-8 text-center shadow-card">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E9E5FF] text-[#4169E1]">
          <Sparkles className="h-6 w-6" />
        </div>
        <h2 className="mt-4 text-xl font-bold text-[#17233D]">
          No Active Analysis Yet
        </h2>
        <p className="mt-2 text-sm text-[#778197]">
          Fill in the six communication requirement fields to receive a Gemini-powered
          AI tool recommendation, workflow, and tailored prompt, or open a saved report.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/analyze"
            className="inline-flex items-center gap-2 rounded-xl bg-[#4169E1] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#3458c7]"
          >
            <PlusCircle className="h-4 w-4" />
            Start New Analysis
          </Link>
          <Link
            to="/reports"
            className="inline-flex items-center gap-2 rounded-xl border border-[#E6E9F0] bg-white px-5 py-2.5 text-sm font-semibold text-[#17233D] hover:bg-[#F8F9FC]"
          >
            View Saved Reports
          </Link>
        </div>
      </div>
    );
  }

  // LOADING STATE
  if (analysisStatus === 'loading') {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="rounded-2xl border border-[#E6E9F0] bg-white p-8 text-center shadow-card">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E9E5FF] text-[#4169E1]">
            <Loader2 className="h-7 w-7 animate-spin" />
          </div>
          <h2 className="mt-4 text-xl font-bold text-[#17233D]">
            Analysing Your Communication Requirements...
          </h2>
          <p className="mt-2 text-sm text-[#778197] max-w-lg mx-auto">
            CommuniSelect is sending your structured requirements to the Gemini backend,
            evaluating the 8 AI platforms, and performing confidentiality checks.
          </p>

          {lastSubmittedPayload && (
            <div className="mt-6 rounded-xl border border-[#E6E9F0] bg-[#F8F9FC] p-4 text-left text-xs text-[#778197] grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div>
                <span className="font-semibold text-[#17233D]">Type:</span>{' '}
                {lastSubmittedPayload.communicationType}
              </div>
              <div>
                <span className="font-semibold text-[#17233D]">Audience:</span>{' '}
                {lastSubmittedPayload.audience}
              </div>
              <div>
                <span className="font-semibold text-[#17233D]">Purpose:</span>{' '}
                {lastSubmittedPayload.purpose}
              </div>
              <div>
                <span className="font-semibold text-[#17233D]">Confidentiality:</span>{' '}
                {lastSubmittedPayload.confidentialityLevel}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ERROR STATE (including missing GEMINI_API_KEY configuration)
  if (analysisStatus === 'error' || !analysisResult) {
    const isMissingKey = analysisErrorCode === 'API_KEY_MISSING';
    return (
      <div className="max-w-3xl mx-auto space-y-5">
        <div className="rounded-2xl border border-amber-300 bg-white p-6 sm:p-8 shadow-card">
          <div className="flex items-start gap-3.5">
            <div className="rounded-xl bg-amber-100 p-2.5 text-amber-800 shrink-0">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <div className="space-y-2 flex-1">
              <h2 className="text-lg font-bold text-[#17233D]">
                {isMissingKey
                  ? 'Gemini API Key Configuration Required'
                  : 'Unable to Complete AI Analysis'}
              </h2>
              <p className="text-sm text-[#778197] leading-relaxed">
                {analysisError || 'An unexpected error occurred during analysis.'}
              </p>

              {isMissingKey && (
                <div className="mt-4 rounded-xl border border-[#E6E9F0] bg-[#F8F9FC] p-4 text-xs text-[#17233D] space-y-2">
                  <p className="font-bold">Setup Instructions:</p>
                  <ol className="list-decimal list-inside space-y-1 text-[#778197]">
                    <li>
                      Copy <code className="bg-white px-1.5 py-0.5 rounded border border-[#E6E9F0]">.env.example</code> to{' '}
                      <code className="bg-white px-1.5 py-0.5 rounded border border-[#E6E9F0]">.env</code> in the project root (or{' '}
                      <code className="bg-white px-1.5 py-0.5 rounded border border-[#E6E9F0]">server/.env</code>).
                    </li>
                    <li>
                      Set <code className="bg-white px-1.5 py-0.5 rounded border border-[#E6E9F0]">GEMINI_API_KEY=your_actual_key</code> using a key from Google AI Studio.
                    </li>
                    <li>Restart the backend server and click Retry Analysis below.</li>
                  </ol>
                </div>
              )}

              <div className="pt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => void retryAnalysis()}
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#4169E1] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#3458c7] disabled:opacity-60"
                >
                  <RefreshCw className="h-4 w-4" />
                  Retry Analysis
                </button>
                <Link
                  to="/analyze"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#E6E9F0] bg-white px-4 py-2.5 text-sm font-semibold text-[#17233D] hover:bg-[#F8F9FC]"
                >
                  <Edit3 className="h-4 w-4" />
                  Edit Inputs
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const topTool = analysisResult.recommendedTools[0];
  const otherTools = analysisResult.recommendedTools.slice(1);
  const topToolWebsite = topTool ? findToolWebsite(topTool.toolName) : undefined;

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="no-print rounded-2xl border border-[#E6E9F0] bg-white p-4 shadow-card flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C8F169]/60 px-3 py-1 text-xs font-bold text-[#17233D]">
            <CheckCircle2 className="h-3.5 w-3.5" />
            Analysis Complete
          </span>
          {analysisModel && (
            <span className="text-xs text-[#778197]">
              Model: <strong className="text-[#17233D]">{analysisModel}</strong>
            </span>
          )}
          {analysisGeneratedAt && (
            <span className="text-xs text-[#778197]">
              • {new Date(analysisGeneratedAt).toLocaleString()}
            </span>
          )}
          {activeTestCase && (
            <Link
              to="/test-cases"
              className="rounded-full bg-[#E9E5FF] px-2.5 py-1 text-xs font-semibold text-[#17233D] hover:underline"
            >
              Linked to: {activeTestCase.title}
            </Link>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleSaveReport}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all ${
              isCurrentResultSaved
                ? 'border border-emerald-200 bg-emerald-50 text-emerald-800'
                : 'border border-[#E6E9F0] bg-white text-[#17233D] hover:bg-[#F8F9FC]'
            }`}
          >
            {isCurrentResultSaved ? (
              <>
                <BookmarkCheck className="h-3.5 w-3.5" />
                Saved
              </>
            ) : (
              <>
                <BookmarkPlus className="h-3.5 w-3.5 text-[#4169E1]" />
                Save Report
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() =>
              downloadReportAsMarkdown(analysisResult, {
                createdAt: analysisGeneratedAt || undefined,
                model: analysisModel || undefined,
              })
            }
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E9F0] bg-white px-3.5 py-2 text-xs font-semibold text-[#17233D] hover:bg-[#F8F9FC]"
          >
            <Download className="h-3.5 w-3.5 text-[#4169E1]" />
            Download Report
          </button>

          <button
            type="button"
            onClick={() => void handleCopyRecommendation()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E9F0] bg-white px-3.5 py-2 text-xs font-semibold text-[#17233D] hover:bg-[#F8F9FC]"
          >
            {summaryCopied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600" />
                Copied
              </>
            ) : (
              <>
                <ClipboardCopy className="h-3.5 w-3.5 text-[#4169E1]" />
                Copy Recommendation
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleCompareTools}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E9F0] bg-white px-3.5 py-2 text-xs font-semibold text-[#17233D] hover:bg-[#F8F9FC]"
          >
            <GitCompare className="h-3.5 w-3.5 text-[#4169E1]" />
            Compare Tools
          </button>

          <Link
            to="/analyze"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#4169E1] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#3458c7]"
          >
            <PlusCircle className="h-3.5 w-3.5" />
            Start New Analysis
          </Link>
        </div>
      </div>

      {saveFeedback && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-800">
          {saveFeedback}
        </div>
      )}

      {/* Request Overview */}
      <section className="rounded-2xl border border-[#E6E9F0] bg-white p-5 sm:p-6 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#4169E1]">
              {analysisResult.taskCategory}
            </span>
            <h2 className="text-lg font-bold text-[#17233D]">Request Overview</h2>
          </div>
          <Link
            to="/analyze"
            className="no-print inline-flex items-center gap-1.5 text-xs font-semibold text-[#4169E1] hover:underline"
          >
            <Edit3 className="h-3.5 w-3.5" />
            Modify Original Inputs
          </Link>
        </div>

        <p className="text-sm text-[#17233D] leading-relaxed mb-4">
          {analysisResult.requestSummary}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <div className="rounded-xl border border-[#E6E9F0] bg-[#F8F9FC] p-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#778197]">
              Communication Type
            </p>
            <p className="mt-1 text-sm font-semibold text-[#17233D]">
              {analysisResult.communicationType}
            </p>
          </div>
          <div className="rounded-xl border border-[#E6E9F0] bg-[#F8F9FC] p-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#778197]">
              Intended Audience
            </p>
            <p className="mt-1 text-sm font-semibold text-[#17233D]">
              {analysisResult.audience}
            </p>
          </div>
          <div className="rounded-xl border border-[#E6E9F0] bg-[#F8F9FC] p-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#778197]">
              Purpose of Communication
            </p>
            <p className="mt-1 text-sm font-semibold text-[#17233D]">
              {analysisResult.purpose}
            </p>
          </div>
          <div className="rounded-xl border border-[#E6E9F0] bg-[#F8F9FC] p-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#778197]">
              Confidentiality Level
            </p>
            <div className="mt-1">
              <ConfidentialityBadge level={analysisResult.confidentialityLevel} />
            </div>
          </div>
          <div className="rounded-xl border border-[#E6E9F0] bg-[#F8F9FC] p-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#778197]">
              Required Output Format
            </p>
            <p className="mt-1 text-sm font-semibold text-[#17233D]">
              {analysisResult.outputFormat}
            </p>
          </div>
          <div className="rounded-xl border border-[#E6E9F0] bg-[#F8F9FC] p-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#778197]">
              Additional Instructions
            </p>
            <p className="mt-1 text-xs text-[#17233D] line-clamp-3">
              {lastSubmittedPayload?.additionalInstructions || 'None provided'}
            </p>
          </div>
        </div>
      </section>

      {/* Best AI Tool Recommendation (Rank #1) */}
      {topTool && (
        <section className="rounded-2xl border-2 border-[#4169E1]/30 bg-gradient-to-br from-white via-white to-[#E9E5FF]/40 p-6 sm:p-7 shadow-elevated">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#C8F169] px-3 py-1 text-xs font-extrabold text-[#17233D]">
                <Award className="h-3.5 w-3.5" />
                Best AI Tool Recommendation • Rank #{topTool.rank}
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#17233D]">
                  {topTool.toolName}
                </h2>
                {topToolWebsite && (
                  <a
                    href={topToolWebsite}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-[#E6E9F0] bg-white px-2.5 py-1 text-xs font-semibold text-[#4169E1] hover:bg-[#F8F9FC]"
                  >
                    Official Website <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </div>

            <div className="rounded-xl border border-[#E6E9F0] bg-white px-4 py-3 text-left md:text-right shrink-0">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#778197]">
                Estimated Task Suitability
              </p>
              <p className="text-2xl font-extrabold text-[#4169E1]">
                {topTool.suitabilityScore}
                <span className="text-sm font-semibold text-[#778197]"> / 100</span>
              </p>
              <p className="text-[10px] text-[#778197]">
                Task-fit estimate, not an official rating
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="space-y-4">
              <div className="rounded-xl border border-[#E6E9F0] bg-white p-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#778197]">
                  Reason for Selection
                </h3>
                <p className="mt-1.5 text-sm text-[#17233D] leading-relaxed">
                  {topTool.reason}
                </p>
              </div>

              <div className="rounded-xl border border-[#E6E9F0] bg-white p-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#778197]">
                  Best Use Case for This Task
                </h3>
                <p className="mt-1.5 text-sm text-[#17233D] leading-relaxed">
                  {topTool.bestUse}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-xl border border-[#E6E9F0] bg-white p-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#778197]">
                  Key Strengths
                </h3>
                <ul className="mt-2 space-y-1.5">
                  {topTool.strengths.map((s, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-[#17233D]">
                      <CheckCircle2 className="h-4 w-4 text-[#4169E1] shrink-0 mt-0.5" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-[#E6E9F0] bg-white p-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#778197]">
                  Limitations &amp; Privacy Considerations
                </h3>
                <ul className="mt-2 space-y-1">
                  {topTool.limitations.map((l, idx) => (
                    <li key={idx} className="text-xs text-[#778197] list-disc ml-4">
                      {l}
                    </li>
                  ))}
                </ul>
                <p className="mt-2.5 text-xs text-[#17233D] border-t border-[#E6E9F0] pt-2">
                  <strong>Privacy:</strong> {topTool.privacyConsiderations}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Other Recommended Tools */}
      {otherTools.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-[#17233D]">
              Other Recommended Tools
            </h3>
            <span className="text-xs text-[#778197]">
              Ranked by estimated task suitability
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {otherTools.map((tool) => {
              const website = findToolWebsite(tool.toolName);
              return (
                <div
                  key={`${tool.rank}-${tool.toolName}`}
                  className="rounded-2xl border border-[#E6E9F0] bg-white p-5 shadow-card flex flex-col justify-between space-y-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-lg bg-[#E9E5FF] px-2.5 py-1 text-xs font-bold text-[#17233D]">
                        Rank #{tool.rank}
                      </span>
                      <span className="text-xs font-bold text-[#4169E1]">
                        {tool.suitabilityScore}/100 est. fit
                      </span>
                    </div>
                    <h4 className="mt-3 text-lg font-bold text-[#17233D]">
                      {tool.toolName}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#778197]">
                      {tool.reason}
                    </p>
                    <p className="mt-2.5 text-xs text-[#17233D]">
                      <strong>Best Use:</strong> {tool.bestUse}
                    </p>
                    {tool.limitations.length > 0 && (
                      <p className="mt-2 text-xs text-[#778197]">
                        <strong>Limitation:</strong> {tool.limitations[0]}
                      </p>
                    )}
                  </div>

                  <div className="pt-3 border-t border-[#E6E9F0] flex items-center justify-between">
                    <span className="text-[11px] text-[#778197] line-clamp-1">
                      {tool.privacyConsiderations}
                    </span>
                    {website && (
                      <a
                        href={website}
                        target="_blank"
                        rel="noreferrer"
                        className="ml-2 shrink-0 inline-flex items-center gap-1 text-xs font-semibold text-[#4169E1] hover:underline"
                      >
                        Visit <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Alternative Tools & Recommended Workflow */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-[#E6E9F0] bg-white p-5 sm:p-6 shadow-card">
          <div className="flex items-center gap-2 mb-3">
            <Layers className="h-4 w-4 text-[#4169E1]" />
            <h3 className="text-base font-bold text-[#17233D]">Alternative Tools</h3>
          </div>
          {analysisResult.alternativeTools.length > 0 ? (
            <ul className="space-y-2.5">
              {analysisResult.alternativeTools.map((alt, idx) => (
                <li
                  key={idx}
                  className="rounded-xl border border-[#E6E9F0] bg-[#F8F9FC] p-3 text-sm text-[#17233D]"
                >
                  {alt}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-[#778197]">
              No additional alternative tools listed for this request.
            </p>
          )}
        </div>

        <div className="rounded-2xl border border-[#E6E9F0] bg-white p-5 sm:p-6 shadow-card">
          <div className="flex items-center gap-2 mb-3">
            <ListChecks className="h-4 w-4 text-[#4169E1]" />
            <h3 className="text-base font-bold text-[#17233D]">
              Recommended Workflow
            </h3>
          </div>
          <ol className="space-y-2.5">
            {analysisResult.recommendedWorkflow.map((step, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 rounded-xl border border-[#E6E9F0] bg-[#F8F9FC] p-3"
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#4169E1] text-xs font-bold text-white">
                  {idx + 1}
                </span>
                <span className="text-sm text-[#17233D] leading-relaxed">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Suggested Prompt */}
      <section className="rounded-2xl border border-[#E6E9F0] bg-white p-5 sm:p-6 shadow-card space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-[#17233D]">Suggested Prompt</h3>
            <p className="text-xs text-[#778197]">
              Ready-to-use prompt tailored to your audience, purpose, and format
            </p>
          </div>
          <button
            type="button"
            onClick={() => void handleCopyPrompt()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#4169E1] px-4 py-2 text-xs font-semibold text-white hover:bg-[#3458c7] transition-colors"
          >
            {promptCopied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                Copied Prompt
              </>
            ) : (
              <>
                <ClipboardCopy className="h-3.5 w-3.5" />
                Copy Prompt
              </>
            )}
          </button>
        </div>

        <textarea
          readOnly
          rows={6}
          value={analysisResult.suggestedPrompt}
          aria-label="Suggested Prompt"
          className="w-full rounded-xl border border-[#E6E9F0] bg-[#F8F9FC] p-4 font-mono text-xs sm:text-sm text-[#17233D] leading-relaxed focus:outline-none"
        />
      </section>

      {/* Privacy, Verification Checklist & Final Recommendation */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-[#E6E9F0] bg-white p-5 sm:p-6 shadow-card space-y-4">
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-4 w-4 text-[#4169E1]" />
            <h3 className="text-base font-bold text-[#17233D]">
              Privacy and Reliability
            </h3>
          </div>
          <PrivacyNoticeBanner
            variant="confidentiality"
            level={analysisResult.confidentialityLevel}
            customMessage={analysisResult.privacyWarning}
          />
          <PrivacyNoticeBanner variant="storage" />
        </div>

        <div className="rounded-2xl border border-[#E6E9F0] bg-white p-5 sm:p-6 shadow-card space-y-4">
          <h3 className="text-base font-bold text-[#17233D]">
            Verification Checklist &amp; Final Recommendation
          </h3>
          {analysisResult.verificationChecklist.length > 0 && (
            <ul className="space-y-2">
              {analysisResult.verificationChecklist.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 text-sm text-[#17233D]"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#4169E1] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
          {analysisResult.finalRecommendation && (
            <div className="rounded-xl border border-[#4169E1]/20 bg-[#E9E5FF]/35 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#4169E1]">
                Final Recommendation
              </p>
              <p className="mt-1 text-sm text-[#17233D] leading-relaxed">
                {analysisResult.finalRecommendation}
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
