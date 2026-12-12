import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CheckSquare,
  FileInput,
  Play,
  ShieldAlert,
} from 'lucide-react';
import { FIVE_TEST_CASES } from '../data/testCasesData';
import { useAnalysisContext } from '../hooks/useAnalysisContext';
import { ConfidentialityBadge } from '../components/ToolBadge';
import { ValidationStatus } from '../types';

const STATUS_STYLES: Record<ValidationStatus, string> = {
  Pending: 'bg-[#F8F9FC] text-[#778197] border-[#E6E9F0]',
  Pass: 'bg-[#C8F169]/60 text-[#17233D] border-[#C8F169]',
  'Needs Review': 'bg-amber-50 text-amber-800 border-amber-200',
  Fail: 'bg-orange-50 text-orange-800 border-orange-200',
};

export const TestCasesPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    loadFormState,
    submitAnalysis,
    isSubmitting,
    testValidations,
    updateTestValidation,
  } = useAnalysisContext();

  const handleLoadIntoForm = (testId: string) => {
    const tc = FIVE_TEST_CASES.find((item) => item.id === testId);
    if (!tc) return;
    loadFormState(tc.formState, { testCaseId: tc.id, title: tc.title });
    navigate('/analyze');
  };

  const handleRunDirectly = (testId: string) => {
    const tc = FIVE_TEST_CASES.find((item) => item.id === testId);
    if (!tc || isSubmitting) return;
    void submitAnalysis(tc.formState, { testCaseId: tc.id, title: tc.title });
    navigate('/results');
  };

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-[#E6E9F0] bg-white p-5 sm:p-6 shadow-card flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-[#E9E5FF] px-2.5 py-1 text-xs font-semibold text-[#17233D]">
            <CheckSquare className="h-3.5 w-3.5 text-[#4169E1]" />
            Human-in-the-Loop Validation
          </div>
          <h2 className="text-lg font-bold text-[#17233D]">
            Five Benchmark Communication Test Scenarios
          </h2>
          <p className="text-xs sm:text-sm text-[#778197]">
            Load any scenario into the analysis form or run it directly against the
            Gemini backend. Human reviewers must manually verify outputs and assign
            validation status—recommendations are never automatically marked correct.
          </p>
        </div>
      </section>

      <div className="space-y-5">
        {FIVE_TEST_CASES.map((tc) => {
          const record = testValidations[tc.id];
          const status = record?.validationStatus || 'Pending';

          return (
            <section
              key={tc.id}
              className="rounded-2xl border border-[#E6E9F0] bg-white p-5 sm:p-6 shadow-card space-y-5"
            >
              {/* Header */}
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 border-b border-[#E6E9F0] pb-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-lg bg-[#4169E1] px-2.5 py-0.5 text-xs font-bold text-white">
                      Test Case {tc.number}
                    </span>
                    <ConfidentialityBadge
                      level={tc.formState.confidentialityLevel || 'Internal'}
                    />
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${STATUS_STYLES[status]}`}
                    >
                      Status: {status}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#17233D]">{tc.title}</h3>
                  <p className="text-xs sm:text-sm text-[#778197]">{tc.summary}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleLoadIntoForm(tc.id)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E9F0] bg-white px-3.5 py-2 text-xs font-semibold text-[#17233D] hover:bg-[#F8F9FC]"
                  >
                    <FileInput className="h-3.5 w-3.5 text-[#4169E1]" />
                    Load into Form
                  </button>
                  <button
                    type="button"
                    disabled={isSubmitting}
                    onClick={() => handleRunDirectly(tc.id)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#4169E1] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#3458c7] disabled:opacity-60"
                  >
                    <Play className="h-3.5 w-3.5" />
                    Run Analysis
                  </button>
                </div>
              </div>

              {/* Input Data + Expected Output */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <div className="rounded-xl border border-[#E6E9F0] bg-[#F8F9FC] p-4 space-y-2 text-xs">
                  <h4 className="font-bold uppercase tracking-wider text-[#778197]">
                    Input Data
                  </h4>
                  <p>
                    <strong className="text-[#17233D]">Communication Type:</strong>{' '}
                    {tc.formState.communicationType}
                  </p>
                  <p>
                    <strong className="text-[#17233D]">Audience:</strong>{' '}
                    {tc.formState.audience}
                  </p>
                  <p>
                    <strong className="text-[#17233D]">Purpose:</strong>{' '}
                    {tc.formState.purpose}
                  </p>
                  <p>
                    <strong className="text-[#17233D]">Confidentiality:</strong>{' '}
                    {tc.formState.confidentialityLevel}
                  </p>
                  <p>
                    <strong className="text-[#17233D]">Output Format:</strong>{' '}
                    {tc.formState.outputFormat}
                  </p>
                  <p className="text-[#778197]">
                    <strong className="text-[#17233D]">Instructions:</strong>{' '}
                    {tc.formState.additionalInstructions}
                  </p>
                </div>

                <div className="rounded-xl border border-[#E6E9F0] bg-[#F8F9FC] p-4 space-y-2 text-xs">
                  <h4 className="font-bold uppercase tracking-wider text-[#778197]">
                    Expected Output &amp; Suitable Candidates
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {tc.expectedRecommendedTools.map((t) => (
                      <span
                        key={t}
                        className="rounded-md bg-[#E9E5FF] px-2 py-0.5 text-[11px] font-semibold text-[#17233D]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <p className="text-[#17233D] leading-relaxed pt-1">
                    {tc.expectedOutput}
                  </p>
                  {tc.formState.confidentialityLevel === 'Highly Confidential' && (
                    <div className="mt-2 flex items-start gap-1.5 rounded-lg border border-amber-200 bg-amber-50 p-2 text-amber-900">
                      <ShieldAlert className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                      <span>
                        Must trigger strict external-AI confidentiality warning.
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Actual AI Output & Human Validation */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 pt-2 border-t border-[#E6E9F0]">
                <div className="space-y-2 text-xs">
                  <h4 className="font-bold uppercase tracking-wider text-[#4169E1]">
                    Actual AI Output (Recorded from Run)
                  </h4>
                  {record?.recommendedTool ? (
                    <div className="rounded-xl border border-[#E6E9F0] bg-white p-3.5 space-y-1.5">
                      <p>
                        <strong>Recommended Tool:</strong> {record.recommendedTool}
                      </p>
                      <p className="text-[#778197]">
                        <strong className="text-[#17233D]">Reason:</strong>{' '}
                        {record.recommendationReason}
                      </p>
                      <p className="text-[#17233D]">
                        <strong>Actual Output Summary:</strong> {record.actualAiOutput}
                      </p>
                      {record.lastRunAt && (
                        <p className="text-[11px] text-[#778197]">
                          Last run: {new Date(record.lastRunAt).toLocaleString()}
                        </p>
                      )}
                    </div>
                  ) : (
                    <div className="rounded-xl border border-dashed border-[#E6E9F0] p-4 text-[#778197]">
                      Not executed yet. Click &quot;Run Analysis&quot; to test with the
                      live Gemini backend, or enter observations manually.
                    </div>
                  )}
                </div>

                <div className="space-y-3 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor={`status-${tc.id}`}
                      className="font-bold uppercase tracking-wider text-[#778197]"
                    >
                      Human Validation Status
                    </label>
                    <select
                      id={`status-${tc.id}`}
                      value={status}
                      onChange={(e) =>
                        updateTestValidation(tc.id, {
                          validationStatus: e.target.value as ValidationStatus,
                        })
                      }
                      className="rounded-lg border border-[#E6E9F0] bg-white px-3 py-1.5 text-xs font-semibold text-[#17233D]"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Pass">Pass</option>
                      <option value="Needs Review">Needs Review</option>
                      <option value="Fail">Fail</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor={`notes-${tc.id}`}
                      className="block font-semibold text-[#17233D] mb-1"
                    >
                      Reviewer Notes
                    </label>
                    <textarea
                      id={`notes-${tc.id}`}
                      rows={3}
                      value={record?.reviewerNotes || ''}
                      onChange={(e) =>
                        updateTestValidation(tc.id, { reviewerNotes: e.target.value })
                      }
                      placeholder="Document human verification findings, accuracy checks, or edge cases..."
                      className="w-full rounded-xl border border-[#E6E9F0] bg-[#F8F9FC] p-3 text-xs text-[#17233D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4169E1]/30"
                    />
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
