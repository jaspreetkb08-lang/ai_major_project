import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  FlaskConical,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  AUDIENCE_OPTIONS,
  COMMUNICATION_TYPE_OPTIONS,
  CONFIDENTIALITY_OPTIONS,
  OTHER_COMMUNICATION_TYPE_OPTIONS,
  OUTPUT_FORMAT_OPTIONS,
  PURPOSE_OPTIONS,
} from '../data/formOptions';
import { FIVE_TEST_CASES } from '../data/testCasesData';
import { useAnalysisContext } from '../hooks/useAnalysisContext';
import { CommunicationFormState } from '../types';

interface FormErrors {
  communicationType?: string;
  otherCommunicationType?: string;
  customCommunicationType?: string;
  audience?: string;
  customAudience?: string;
  purpose?: string;
  customPurpose?: string;
  confidentialityLevel?: string;
  outputFormat?: string;
  customOutputFormat?: string;
}

export const NewAnalysisPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    formState,
    setFormState,
    submitAnalysis,
    isSubmitting,
    loadFormState,
    resetForm,
    activeTestCase,
  } = useAnalysisContext();

  const [errors, setErrors] = useState<FormErrors>({});

  const updateField = <K extends keyof CommunicationFormState>(
    field: K,
    value: CommunicationFormState[K]
  ) => {
    setFormState((prev) => ({
      ...prev,
      [field]: value,
    }));
    setErrors((prev) => ({
      ...prev,
      [field]: undefined,
    }));
  };

  const validateForm = (): boolean => {
    const nextErrors: FormErrors = {};

    if (!formState.communicationType.trim()) {
      nextErrors.communicationType = 'Please select a communication type.';
    } else if (formState.communicationType === 'Other') {
      if (!formState.otherCommunicationType.trim()) {
        nextErrors.otherCommunicationType = 'Please select another communication type.';
      } else if (
        formState.otherCommunicationType === 'Other (Custom)' &&
        !formState.customCommunicationType.trim()
      ) {
        nextErrors.customCommunicationType = 'Please enter your custom communication type.';
      }
    }

    if (!formState.audience.trim()) {
      nextErrors.audience = 'Please select the intended audience.';
    } else if (formState.audience === 'Other' && !formState.customAudience.trim()) {
      nextErrors.customAudience = 'Please enter the intended audience.';
    }

    if (!formState.purpose.trim()) {
      nextErrors.purpose = 'Purpose of communication is mandatory.';
    } else if (formState.purpose === 'Other' && !formState.customPurpose.trim()) {
      nextErrors.customPurpose = 'Please describe the purpose of this communication.';
    }

    if (!formState.confidentialityLevel) {
      nextErrors.confidentialityLevel = 'Please choose a confidentiality level.';
    }

    if (!formState.outputFormat.trim()) {
      nextErrors.outputFormat = 'Please select the required output format.';
    } else if (
      formState.outputFormat === 'Other' &&
      !formState.customOutputFormat.trim()
    ) {
      nextErrors.customOutputFormat = 'Please specify the required output format.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (!validateForm()) return;

    // Immediately navigate to Analysis Results route with loading state while request executes
    void submitAnalysis();
    navigate('/results');
  };

  const handleLoadTestCase = (testId: string) => {
    const tc = FIVE_TEST_CASES.find((item) => item.id === testId);
    if (!tc) return;
    setErrors({});
    loadFormState(tc.formState, { testCaseId: tc.id, title: tc.title });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Quick Load Test Scenario Bar */}
      <div className="rounded-2xl border border-[#E6E9F0] bg-white p-4 sm:p-5 shadow-card">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-start sm:items-center gap-2.5">
            <div className="rounded-lg bg-[#E9E5FF] p-2 text-[#4169E1] shrink-0">
              <FlaskConical className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-[#17233D]">
                Load a Sample Test Scenario
              </h2>
              <p className="text-xs text-[#778197]">
                Prefill the 6 requirements with any of the 5 benchmark cases for testing
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setErrors({});
              resetForm();
            }}
            className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-lg border border-[#E6E9F0] px-3 py-1.5 text-xs font-semibold text-[#778197] hover:bg-[#F8F9FC] hover:text-[#17233D]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Form
          </button>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {FIVE_TEST_CASES.map((tc) => {
            const isSelected = activeTestCase?.testCaseId === tc.id;
            return (
              <button
                key={tc.id}
                type="button"
                onClick={() => handleLoadTestCase(tc.id)}
                className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all ${
                  isSelected
                    ? 'border-[#4169E1] bg-[#4169E1] text-white'
                    : 'border-[#E6E9F0] bg-[#F8F9FC] text-[#17233D] hover:border-[#4169E1]/50 hover:bg-[#E9E5FF]/40'
                }`}
              >
                Case {tc.number}: {tc.title.split('(')[0].trim()}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main 6-Field Form */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-2xl border border-[#E6E9F0] bg-white p-6 sm:p-8 shadow-card space-y-6"
      >
        <div className="border-b border-[#E6E9F0] pb-4">
          <h2 className="text-lg font-bold text-[#17233D]">
            Communication Requirements Specification
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-[#778197]">
            Complete all six requirement fields below so Gemini can evaluate the best AI
            platform, workflow, and privacy considerations for your task.
          </p>
        </div>

        {/* FIELD 1 — COMMUNICATION TYPE */}
        <div className="space-y-3">
          <label
            htmlFor="communicationType"
            className="block text-sm font-semibold text-[#17233D]"
          >
            1. What type of communication do you need?{' '}
            <span className="text-[#4169E1]">*</span>
          </label>
          <select
            id="communicationType"
            value={formState.communicationType}
            onChange={(e) => {
              const val = e.target.value;
              setFormState((prev) => ({
                ...prev,
                communicationType: val,
                otherCommunicationType: val === 'Other' ? prev.otherCommunicationType : '',
                customCommunicationType: val === 'Other' ? prev.customCommunicationType : '',
              }));
              setErrors((prev) => ({
                ...prev,
                communicationType: undefined,
                otherCommunicationType: undefined,
                customCommunicationType: undefined,
              }));
            }}
            className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#17233D] focus:outline-none focus:ring-2 focus:ring-[#4169E1]/30 ${
              errors.communicationType ? 'border-amber-500' : 'border-[#E6E9F0]'
            }`}
          >
            <option value="">Select communication type...</option>
            {COMMUNICATION_TYPE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.communicationType && (
            <p className="flex items-center gap-1.5 text-xs font-medium text-amber-700">
              <AlertCircle className="h-3.5 w-3.5" />
              {errors.communicationType}
            </p>
          )}

          {formState.communicationType === 'Other' && (
            <div className="ml-0 sm:ml-4 rounded-xl border border-[#E6E9F0] bg-[#F8F9FC] p-4 space-y-3">
              <label
                htmlFor="otherCommunicationType"
                className="block text-sm font-semibold text-[#17233D]"
              >
                Select another communication type{' '}
                <span className="text-[#4169E1]">*</span>
              </label>
              <select
                id="otherCommunicationType"
                value={formState.otherCommunicationType}
                onChange={(e) => {
                  const val = e.target.value;
                  setFormState((prev) => ({
                    ...prev,
                    otherCommunicationType: val,
                    customCommunicationType:
                      val === 'Other (Custom)' ? prev.customCommunicationType : '',
                  }));
                  setErrors((prev) => ({
                    ...prev,
                    otherCommunicationType: undefined,
                    customCommunicationType: undefined,
                  }));
                }}
                className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-[#17233D] focus:outline-none focus:ring-2 focus:ring-[#4169E1]/30 ${
                  errors.otherCommunicationType ? 'border-amber-500' : 'border-[#E6E9F0]'
                }`}
              >
                <option value="">Select another communication type...</option>
                {OTHER_COMMUNICATION_TYPE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
              {errors.otherCommunicationType && (
                <p className="flex items-center gap-1.5 text-xs font-medium text-amber-700">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {errors.otherCommunicationType}
                </p>
              )}

              {formState.otherCommunicationType === 'Other (Custom)' && (
                <div>
                  <label
                    htmlFor="customCommunicationType"
                    className="block text-xs font-semibold text-[#17233D] mb-1.5"
                  >
                    Enter custom communication type{' '}
                    <span className="text-[#4169E1]">*</span>
                  </label>
                  <input
                    id="customCommunicationType"
                    type="text"
                    value={formState.customCommunicationType}
                    onChange={(e) =>
                      updateField('customCommunicationType', e.target.value)
                    }
                    placeholder="e.g., Technical Incident Postmortem"
                    className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-[#17233D] focus:outline-none focus:ring-2 focus:ring-[#4169E1]/30 ${
                      errors.customCommunicationType
                        ? 'border-amber-500'
                        : 'border-[#E6E9F0]'
                    }`}
                  />
                  {errors.customCommunicationType && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-amber-700">
                      <AlertCircle className="h-3.5 w-3.5" />
                      {errors.customCommunicationType}
                    </p>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* FIELD 2 — AUDIENCE */}
        <div className="space-y-3">
          <label htmlFor="audience" className="block text-sm font-semibold text-[#17233D]">
            2. Who is the intended audience? <span className="text-[#4169E1]">*</span>
          </label>
          <select
            id="audience"
            value={formState.audience}
            onChange={(e) => {
              const val = e.target.value;
              setFormState((prev) => ({
                ...prev,
                audience: val,
                customAudience: val === 'Other' ? prev.customAudience : '',
              }));
              setErrors((prev) => ({
                ...prev,
                audience: undefined,
                customAudience: undefined,
              }));
            }}
            className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#17233D] focus:outline-none focus:ring-2 focus:ring-[#4169E1]/30 ${
              errors.audience ? 'border-amber-500' : 'border-[#E6E9F0]'
            }`}
          >
            <option value="">Select intended audience...</option>
            {AUDIENCE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.audience && (
            <p className="flex items-center gap-1.5 text-xs font-medium text-amber-700">
              <AlertCircle className="h-3.5 w-3.5" />
              {errors.audience}
            </p>
          )}

          {formState.audience === 'Other' && (
            <div className="ml-0 sm:ml-4 rounded-xl border border-[#E6E9F0] bg-[#F8F9FC] p-4">
              <label
                htmlFor="customAudience"
                className="block text-xs font-semibold text-[#17233D] mb-1.5"
              >
                Specify intended audience <span className="text-[#4169E1]">*</span>
              </label>
              <input
                id="customAudience"
                type="text"
                value={formState.customAudience}
                onChange={(e) => updateField('customAudience', e.target.value)}
                placeholder="e.g., Regulatory Auditors or Prospective Investors"
                className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-[#17233D] focus:outline-none focus:ring-2 focus:ring-[#4169E1]/30 ${
                  errors.customAudience ? 'border-amber-500' : 'border-[#E6E9F0]'
                }`}
              />
              {errors.customAudience && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-amber-700">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {errors.customAudience}
                </p>
              )}
            </div>
          )}
        </div>

        {/* FIELD 3 — PURPOSE OF COMMUNICATION */}
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="purpose" className="block text-sm font-semibold text-[#17233D]">
              3. What is the purpose of this communication?{' '}
              <span className="text-[#4169E1]">*</span>
            </label>
            <span className="rounded-full bg-[#E9E5FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#17233D]">
              Critical Field
            </span>
          </div>
          <select
            id="purpose"
            value={formState.purpose}
            onChange={(e) => {
              const val = e.target.value;
              setFormState((prev) => ({
                ...prev,
                purpose: val,
                customPurpose: val === 'Other' ? prev.customPurpose : '',
              }));
              setErrors((prev) => ({
                ...prev,
                purpose: undefined,
                customPurpose: undefined,
              }));
            }}
            className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#17233D] focus:outline-none focus:ring-2 focus:ring-[#4169E1]/30 ${
              errors.purpose ? 'border-amber-500' : 'border-[#E6E9F0]'
            }`}
          >
            <option value="">Select communication purpose...</option>
            {PURPOSE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.purpose && (
            <p className="flex items-center gap-1.5 text-xs font-medium text-amber-700">
              <AlertCircle className="h-3.5 w-3.5" />
              {errors.purpose}
            </p>
          )}

          {formState.purpose === 'Other' && (
            <div className="ml-0 sm:ml-4 rounded-xl border border-[#E6E9F0] bg-[#F8F9FC] p-4">
              <label
                htmlFor="customPurpose"
                className="block text-xs font-semibold text-[#17233D] mb-1.5"
              >
                Describe the purpose of this communication{' '}
                <span className="text-[#4169E1]">*</span>
              </label>
              <input
                id="customPurpose"
                type="text"
                value={formState.customPurpose}
                onChange={(e) => updateField('customPurpose', e.target.value)}
                placeholder="e.g., To de-escalate a contract dispute while preserving partnership"
                className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-[#17233D] focus:outline-none focus:ring-2 focus:ring-[#4169E1]/30 ${
                  errors.customPurpose ? 'border-amber-500' : 'border-[#E6E9F0]'
                }`}
              />
              {errors.customPurpose && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-amber-700">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {errors.customPurpose}
                </p>
              )}
            </div>
          )}
        </div>

        {/* FIELD 4 — CONFIDENTIALITY LEVEL */}
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="block text-sm font-semibold text-[#17233D]">
              4. Confidentiality Level <span className="text-[#4169E1]">*</span>
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-[#778197]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#4169E1]" />
              Guides privacy warnings
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {CONFIDENTIALITY_OPTIONS.map((option) => {
              const selected = formState.confidentialityLevel === option.value;
              return (
                <label
                  key={option.value}
                  className={`cursor-pointer rounded-xl border p-3.5 transition-all ${
                    selected
                      ? 'border-[#4169E1] bg-[#E9E5FF]/35 ring-2 ring-[#4169E1]/20'
                      : 'border-[#E6E9F0] bg-white hover:bg-[#F8F9FC]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <input
                        type="radio"
                        name="confidentialityLevel"
                        value={option.value}
                        checked={selected}
                        onChange={() =>
                          updateField('confidentialityLevel', option.value)
                        }
                        className="h-4 w-4 text-[#4169E1] focus:ring-[#4169E1]"
                      />
                      <span className="text-sm font-semibold text-[#17233D]">
                        {option.value}
                      </span>
                    </div>
                    <span
                      className={`rounded-full border px-2 py-0.5 text-[11px] font-semibold ${option.badgeTone}`}
                    >
                      {option.value}
                    </span>
                  </div>
                  <p className="mt-2 pl-6 text-xs leading-relaxed text-[#778197]">
                    {option.description}
                  </p>
                </label>
              );
            })}
          </div>

          {errors.confidentialityLevel && (
            <p className="flex items-center gap-1.5 text-xs font-medium text-amber-700">
              <AlertCircle className="h-3.5 w-3.5" />
              {errors.confidentialityLevel}
            </p>
          )}
        </div>

        {/* FIELD 5 — REQUIRED OUTPUT FORMAT */}
        <div className="space-y-3">
          <label
            htmlFor="outputFormat"
            className="block text-sm font-semibold text-[#17233D]"
          >
            5. Required Output Format <span className="text-[#4169E1]">*</span>
          </label>
          <select
            id="outputFormat"
            value={formState.outputFormat}
            onChange={(e) => {
              const val = e.target.value;
              setFormState((prev) => ({
                ...prev,
                outputFormat: val,
                customOutputFormat: val === 'Other' ? prev.customOutputFormat : '',
              }));
              setErrors((prev) => ({
                ...prev,
                outputFormat: undefined,
                customOutputFormat: undefined,
              }));
            }}
            className={`w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#17233D] focus:outline-none focus:ring-2 focus:ring-[#4169E1]/30 ${
              errors.outputFormat ? 'border-amber-500' : 'border-[#E6E9F0]'
            }`}
          >
            <option value="">Select required output format...</option>
            {OUTPUT_FORMAT_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.outputFormat && (
            <p className="flex items-center gap-1.5 text-xs font-medium text-amber-700">
              <AlertCircle className="h-3.5 w-3.5" />
              {errors.outputFormat}
            </p>
          )}

          {formState.outputFormat === 'Other' && (
            <div className="ml-0 sm:ml-4 rounded-xl border border-[#E6E9F0] bg-[#F8F9FC] p-4">
              <label
                htmlFor="customOutputFormat"
                className="block text-xs font-semibold text-[#17233D] mb-1.5"
              >
                Specify output format <span className="text-[#4169E1]">*</span>
              </label>
              <input
                id="customOutputFormat"
                type="text"
                value={formState.customOutputFormat}
                onChange={(e) => updateField('customOutputFormat', e.target.value)}
                placeholder="e.g., HTML Newsletter or Notion Page"
                className={`w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-[#17233D] focus:outline-none focus:ring-2 focus:ring-[#4169E1]/30 ${
                  errors.customOutputFormat ? 'border-amber-500' : 'border-[#E6E9F0]'
                }`}
              />
              {errors.customOutputFormat && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-amber-700">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {errors.customOutputFormat}
                </p>
              )}
            </div>
          )}
        </div>

        {/* FIELD 6 — ADDITIONAL INSTRUCTIONS */}
        <div className="space-y-2">
          <label
            htmlFor="additionalInstructions"
            className="block text-sm font-semibold text-[#17233D]"
          >
            6. Additional Instructions
          </label>
          <textarea
            id="additionalInstructions"
            rows={4}
            value={formState.additionalInstructions}
            onChange={(e) => updateField('additionalInstructions', e.target.value)}
            placeholder="Describe your requirements, preferred tone, length, important details or special instructions..."
            className="w-full rounded-xl border border-[#E6E9F0] bg-white px-4 py-3 text-sm text-[#17233D] placeholder:text-[#778197]/80 focus:outline-none focus:ring-2 focus:ring-[#4169E1]/30"
          />
          <p className="text-xs text-[#778197]">
            Tip: Avoid entering real names, passwords, financial account numbers, or
            sensitive records if your confidentiality level is Confidential or Highly
            Confidential.
          </p>
        </div>

        {/* Submit */}
        <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-[#E6E9F0]">
          <p className="text-xs text-[#778197]">
            All six fields are preserved and sent directly to the Gemini recommendation
            engine.
          </p>
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#4169E1] px-6 py-3 text-sm font-semibold text-white shadow-elevated hover:bg-[#3458c7] disabled:opacity-60 disabled:cursor-not-allowed transition-all"
          >
            <Sparkles className="h-4 w-4" />
            {isSubmitting ? 'Processing Request...' : 'Analyse Request'}
          </button>
        </div>
      </form>
    </div>
  );
};
