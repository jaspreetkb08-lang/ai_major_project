import React, { useState } from 'react';
import {
  AlertTriangle,
  Check,
  ClipboardCopy,
  Layers,
  Loader2,
  Sparkles,
  Wand2,
} from 'lucide-react';
import { PROMPT_STUDIO_SCENARIOS } from '../data/promptScenariosData';
import { PromptStudioResult } from '../types';
import { ApiClientError, generatePromptStudioExamples } from '../services/api';

export const PromptStudioPage: React.FC = () => {
  const [selectedScenarioId, setSelectedScenarioId] = useState(
    PROMPT_STUDIO_SCENARIOS[0].id
  );
  const initial = PROMPT_STUDIO_SCENARIOS[0];

  const [scenarioTitle, setScenarioTitle] = useState(initial.title);
  const [communicationType, setCommunicationType] = useState(initial.communicationType);
  const [audience, setAudience] = useState(initial.audience);
  const [purpose, setPurpose] = useState(initial.purpose);
  const [tone, setTone] = useState(initial.tone);
  const [outputRequirements, setOutputRequirements] = useState(
    initial.outputRequirements
  );

  const [studioResult, setStudioResult] = useState<PromptStudioResult>(
    initial.defaultData
  );
  const [sourceMode, setSourceMode] = useState<'baseline' | 'gemini'>('baseline');
  const [isGenerating, setIsGenerating] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [copiedTier, setCopiedTier] = useState<'basic' | 'contextual' | 'advanced' | null>(
    null
  );

  const handleSelectScenario = (id: string) => {
    const found = PROMPT_STUDIO_SCENARIOS.find((s) => s.id === id);
    if (!found) return;
    setSelectedScenarioId(id);
    setScenarioTitle(found.title);
    setCommunicationType(found.communicationType);
    setAudience(found.audience);
    setPurpose(found.purpose);
    setTone(found.tone);
    setOutputRequirements(found.outputRequirements);
    setStudioResult(found.defaultData);
    setSourceMode('baseline');
    setApiError(null);
  };

  const handleGenerateWithGemini = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isGenerating) return;
    setIsGenerating(true);
    setApiError(null);

    try {
      const response = await generatePromptStudioExamples({
        scenarioTitle,
        communicationType,
        audience,
        purpose,
        tone,
        outputRequirements,
      });
      setStudioResult(response.data);
      setSourceMode('gemini');
    } catch (err) {
      if (err instanceof ApiClientError) {
        setApiError(err.message);
      } else if (err instanceof Error) {
        setApiError(err.message);
      } else {
        setApiError('Unable to generate Prompt Studio examples.');
      }
    } finally {
      setIsGenerating(false);
    }
  };

  const copyPrompt = async (
    tier: 'basic' | 'contextual' | 'advanced',
    text: string
  ) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedTier(tier);
      setTimeout(() => setCopiedTier(null), 2000);
    } catch {
      setCopiedTier(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Scenario Selector + Customizer */}
      <section className="rounded-2xl border border-[#E6E9F0] bg-white p-5 sm:p-6 shadow-card space-y-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#E9E5FF] px-2.5 py-1 text-xs font-semibold text-[#17233D]">
              <Wand2 className="h-3.5 w-3.5 text-[#4169E1]" />
              Three-Tier Prompt Comparison
            </div>
            <h2 className="mt-2 text-lg font-bold text-[#17233D]">
              Select or Customize a Communication Scenario
            </h2>
          </div>

          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold self-start ${
              sourceMode === 'gemini'
                ? 'bg-[#C8F169]/60 text-[#17233D]'
                : 'bg-[#F8F9FC] border border-[#E6E9F0] text-[#778197]'
            }`}
          >
            {sourceMode === 'gemini'
              ? 'Live Gemini Generated'
              : 'Reference Template Loaded'}
          </span>
        </div>

        {/* Sample scenario pills */}
        <div className="flex flex-wrap gap-2">
          {PROMPT_STUDIO_SCENARIOS.map((sc) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => handleSelectScenario(sc.id)}
              className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${
                selectedScenarioId === sc.id
                  ? 'border-[#4169E1] bg-[#4169E1] text-white'
                  : 'border-[#E6E9F0] bg-[#F8F9FC] text-[#17233D] hover:bg-[#E9E5FF]/40'
              }`}
            >
              {sc.title}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => void handleGenerateWithGemini(e)}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2 border-t border-[#E6E9F0]"
        >
          <div>
            <label className="block text-xs font-semibold text-[#778197] mb-1">
              Communication Type
            </label>
            <input
              type="text"
              value={communicationType}
              onChange={(e) => setCommunicationType(e.target.value)}
              required
              className="w-full rounded-xl border border-[#E6E9F0] bg-[#F8F9FC] px-3 py-2 text-sm text-[#17233D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4169E1]/30"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#778197] mb-1">
              Intended Audience
            </label>
            <input
              type="text"
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
              required
              className="w-full rounded-xl border border-[#E6E9F0] bg-[#F8F9FC] px-3 py-2 text-sm text-[#17233D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4169E1]/30"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#778197] mb-1">
              Purpose
            </label>
            <input
              type="text"
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              required
              className="w-full rounded-xl border border-[#E6E9F0] bg-[#F8F9FC] px-3 py-2 text-sm text-[#17233D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4169E1]/30"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#778197] mb-1">
              Desired Tone
            </label>
            <input
              type="text"
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              className="w-full rounded-xl border border-[#E6E9F0] bg-[#F8F9FC] px-3 py-2 text-sm text-[#17233D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4169E1]/30"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#778197] mb-1">
              Output Requirements
            </label>
            <input
              type="text"
              value={outputRequirements}
              onChange={(e) => setOutputRequirements(e.target.value)}
              className="w-full rounded-xl border border-[#E6E9F0] bg-[#F8F9FC] px-3 py-2 text-sm text-[#17233D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4169E1]/30"
            />
          </div>
          <div className="flex items-end">
            <button
              type="submit"
              disabled={isGenerating}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#4169E1] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#3458c7] disabled:opacity-60 transition-colors"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Generating with Gemini...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  Generate 3 Prompts via Gemini
                </>
              )}
            </button>
          </div>
        </form>

        {apiError && (
          <div className="rounded-xl border border-amber-300 bg-amber-50 p-3.5 flex items-start gap-2.5 text-xs text-amber-900">
            <AlertTriangle className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Gemini Prompt Generation Unavailable</p>
              <p className="mt-0.5">{apiError}</p>
            </div>
          </div>
        )}
      </section>

      {/* Three Prompt Cards */}
      <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* 1. Basic Prompt */}
        <div className="rounded-2xl border border-[#E6E9F0] bg-white p-5 shadow-card flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-[#F8F9FC] border border-[#E6E9F0] px-2.5 py-1 text-xs font-bold text-[#778197]">
                Level 1 • Basic Prompt
              </span>
              <button
                type="button"
                onClick={() => void copyPrompt('basic', studioResult.basicPrompt.prompt)}
                className="inline-flex items-center gap-1 rounded-lg border border-[#E6E9F0] px-2.5 py-1 text-xs font-semibold text-[#17233D] hover:bg-[#F8F9FC]"
              >
                {copiedTier === 'basic' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" /> Copied
                  </>
                ) : (
                  <>
                    <ClipboardCopy className="h-3.5 w-3.5 text-[#4169E1]" /> Copy
                  </>
                )}
              </button>
            </div>
            <p className="text-xs text-[#778197]">
              Minimal instruction lacking audience, purpose, constraints, or format.
            </p>
            <div className="rounded-xl border border-[#E6E9F0] bg-[#F8F9FC] p-3.5 font-mono text-xs text-[#17233D] whitespace-pre-wrap">
              {studioResult.basicPrompt.prompt}
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#778197] mb-1.5">
                Resulting Output Preview
              </h4>
              <div className="rounded-xl border border-[#E6E9F0] bg-white p-3 text-xs text-[#17233D] whitespace-pre-wrap leading-relaxed">
                {studioResult.basicPrompt.sampleOutput}
              </div>
            </div>
          </div>

          <div className="border-t border-[#E6E9F0] pt-3">
            <h4 className="text-xs font-bold text-[#17233D] mb-1">Observations</h4>
            <ul className="space-y-1 text-xs text-[#778197]">
              {studioResult.basicPrompt.characteristics.map((c, idx) => (
                <li key={idx}>• {c}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* 2. Contextual Prompt */}
        <div className="rounded-2xl border border-[#4169E1]/25 bg-white p-5 shadow-card flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-[#E9E5FF] px-2.5 py-1 text-xs font-bold text-[#17233D]">
                Level 2 • Contextual Prompt
              </span>
              <button
                type="button"
                onClick={() =>
                  void copyPrompt('contextual', studioResult.contextualPrompt.prompt)
                }
                className="inline-flex items-center gap-1 rounded-lg border border-[#E6E9F0] px-2.5 py-1 text-xs font-semibold text-[#17233D] hover:bg-[#F8F9FC]"
              >
                {copiedTier === 'contextual' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" /> Copied
                  </>
                ) : (
                  <>
                    <ClipboardCopy className="h-3.5 w-3.5 text-[#4169E1]" /> Copy
                  </>
                )}
              </button>
            </div>
            <p className="text-xs text-[#778197]">
              Includes Communication Type, Audience, Purpose, Tone, and Output
              Requirements.
            </p>
            <div className="rounded-xl border border-[#E6E9F0] bg-[#F8F9FC] p-3.5 font-mono text-xs text-[#17233D] whitespace-pre-wrap">
              {studioResult.contextualPrompt.prompt}
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#778197] mb-1.5">
                Resulting Output Preview
              </h4>
              <div className="rounded-xl border border-[#E6E9F0] bg-white p-3 text-xs text-[#17233D] whitespace-pre-wrap leading-relaxed">
                {studioResult.contextualPrompt.sampleOutput}
              </div>
            </div>
          </div>

          <div className="border-t border-[#E6E9F0] pt-3 grid grid-cols-1 gap-1 text-xs">
            <p>
              <strong className="text-[#17233D]">Type:</strong>{' '}
              <span className="text-[#778197]">
                {studioResult.contextualPrompt.elementsIncluded.communicationType}
              </span>
            </p>
            <p>
              <strong className="text-[#17233D]">Audience:</strong>{' '}
              <span className="text-[#778197]">
                {studioResult.contextualPrompt.elementsIncluded.audience}
              </span>
            </p>
            <p>
              <strong className="text-[#17233D]">Purpose:</strong>{' '}
              <span className="text-[#778197]">
                {studioResult.contextualPrompt.elementsIncluded.purpose}
              </span>
            </p>
            <p>
              <strong className="text-[#17233D]">Tone:</strong>{' '}
              <span className="text-[#778197]">
                {studioResult.contextualPrompt.elementsIncluded.tone}
              </span>
            </p>
          </div>
        </div>

        {/* 3. Advanced Prompt */}
        <div className="rounded-2xl border-2 border-[#4169E1]/40 bg-gradient-to-b from-[#E9E5FF]/25 to-white p-5 shadow-elevated flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-[#C8F169] px-2.5 py-1 text-xs font-extrabold text-[#17233D]">
                Level 3 • Advanced (6 Elements)
              </span>
              <button
                type="button"
                onClick={() =>
                  void copyPrompt('advanced', studioResult.advancedPrompt.prompt)
                }
                className="inline-flex items-center gap-1 rounded-lg bg-[#4169E1] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#3458c7]"
              >
                {copiedTier === 'advanced' ? (
                  <>
                    <Check className="h-3.5 w-3.5" /> Copied
                  </>
                ) : (
                  <>
                    <ClipboardCopy className="h-3.5 w-3.5" /> Copy
                  </>
                )}
              </button>
            </div>
            <p className="text-xs text-[#778197]">
              Structures Role, Context, Task, Constraints, Examples, and Output Format.
            </p>
            <div className="rounded-xl border border-[#E6E9F0] bg-white p-3.5 font-mono text-xs text-[#17233D] whitespace-pre-wrap">
              {studioResult.advancedPrompt.prompt}
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#4169E1] mb-1.5">
                Resulting Output Preview
              </h4>
              <div className="rounded-xl border border-[#E6E9F0] bg-white p-3 text-xs text-[#17233D] whitespace-pre-wrap leading-relaxed">
                {studioResult.advancedPrompt.sampleOutput}
              </div>
            </div>
          </div>

          <div className="border-t border-[#E6E9F0] pt-3 space-y-1 text-xs">
            <p className="font-bold text-[#17233D] mb-1">6 Prompt Elements Breakdown:</p>
            {Object.entries(studioResult.advancedPrompt.sixElements).map(([k, v]) => (
              <p key={k} className="text-[#778197]">
                <strong className="capitalize text-[#17233D]">{k}:</strong> {v}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* Why Advanced Prompt is More Effective */}
      <section className="rounded-2xl border border-[#E6E9F0] bg-white p-5 sm:p-6 shadow-card">
        <div className="flex items-center gap-2 mb-3">
          <Layers className="h-4 w-4 text-[#4169E1]" />
          <h3 className="text-base font-bold text-[#17233D]">
            Why the Advanced Prompt Is More Effective
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {studioResult.whyAdvancedIsMoreEffective.map((point, idx) => (
            <div
              key={idx}
              className="flex items-start gap-2.5 rounded-xl border border-[#E6E9F0] bg-[#F8F9FC] p-3.5 text-sm text-[#17233D]"
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#4169E1] text-[11px] font-bold text-white mt-0.5">
                {idx + 1}
              </span>
              <span>{point}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
