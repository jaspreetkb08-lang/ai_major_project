import React from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  FileText,
  Lock,
  Sparkles,
  Target,
} from 'lucide-react';
import { WorkflowDiagram } from '../components/WorkflowDiagram';
import { PrivacyNoticeBanner } from '../components/PrivacyNoticeBanner';

const OUTCOMES = [
  'Understand AI assistants for professional productivity across varied communication tasks.',
  'Compare AI tools objectively based on verified qualitative capabilities, strengths, and limitations.',
  'Apply contextual and 6-element structured prompts for reliable AI tool selection and drafting.',
  'Evaluate recommendation reliability, confidentiality boundaries, and human validation outcomes.',
];

const DELIVERABLES = [
  'Working full-stack AI communication tool selector (React + Express + Gemini API).',
  'Three prompt tiers (Basic, Contextual, Advanced) with output comparisons in Prompt Studio.',
  'Interactive AI tool comparison matrix covering 8 leading AI platforms.',
  'Five benchmark test cases with human-in-the-loop validation tracking.',
  'End-to-end visual workflow diagram and automation pipeline.',
  'Exportable Markdown / printable PDF reports and demonstration readiness.',
];

export const AboutPage: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header Overview */}
      <section className="rounded-2xl border border-[#E6E9F0] bg-gradient-to-br from-white via-white to-[#E9E5FF]/40 p-6 sm:p-8 shadow-card">
        <div className="inline-flex items-center gap-2 rounded-full bg-[#E9E5FF] px-3 py-1 text-xs font-bold text-[#17233D]">
          <Sparkles className="h-3.5 w-3.5 text-[#4169E1]" />
          Case Study 13: AI-Based Business Communication Tool Selector
        </div>
        <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-[#17233D]">
          CommuniSelect
        </h2>
        <p className="mt-1 text-sm font-semibold text-[#4169E1]">
          The right AI tool for every conversation.
        </p>
        <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#778197] max-w-3xl">
          Different communication tasks require different AI capabilities. Whether
          drafting a formal academic email, preparing an investor pitch deck,
          responding to a frustrated customer, summarizing a team meeting, or
          handling a highly confidential executive report, CommuniSelect analyses the
          underlying communication requirements—not user stereotypes—and recommends
          the most suitable AI platforms with clear reasoning, limitations, and privacy
          guidance.
        </p>
      </section>

      {/* Outcomes & Deliverables */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-[#E6E9F0] bg-white p-6 shadow-card space-y-4">
          <div className="flex items-center gap-2">
            <Target className="h-5 w-5 text-[#4169E1]" />
            <h3 className="text-lg font-bold text-[#17233D]">Project Outcomes</h3>
          </div>
          <ul className="space-y-3">
            {OUTCOMES.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm text-[#17233D] leading-relaxed"
              >
                <CheckCircle2 className="h-4 w-4 text-[#4169E1] shrink-0 mt-1" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-[#E6E9F0] bg-white p-6 shadow-card space-y-4">
          <div className="flex items-center gap-2">
            <FileText className="h-5 w-5 text-[#4169E1]" />
            <h3 className="text-lg font-bold text-[#17233D]">Key Deliverables</h3>
          </div>
          <ul className="space-y-3">
            {DELIVERABLES.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm text-[#17233D] leading-relaxed"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#C8F169] text-[11px] font-bold text-[#17233D] mt-0.5">
                  {idx + 1}
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Full Visual Workflow Diagram */}
      <WorkflowDiagram />

      {/* Architecture & Security */}
      <section className="rounded-2xl border border-[#E6E9F0] bg-white p-6 shadow-card space-y-4">
        <div className="flex items-center gap-2">
          <Lock className="h-5 w-5 text-[#4169E1]" />
          <h3 className="text-lg font-bold text-[#17233D]">
            Security, Privacy &amp; Storage Design
          </h3>
        </div>
        <p className="text-sm text-[#778197] leading-relaxed">
          All Gemini API calls are routed strictly through the Node.js / Express
          backend using server-side environment variables (
          <code className="rounded bg-[#F8F9FC] px-1.5 py-0.5 text-xs border border-[#E6E9F0]">
            GEMINI_API_KEY
          </code>
          ), ensuring API credentials are never exposed in frontend code. Client-side
          persistence uses browser LocalStorage for saved reports and test validation
          logs.
        </p>
        <PrivacyNoticeBanner variant="storage" />

        <div className="pt-2 flex flex-wrap gap-3">
          <Link
            to="/analyze"
            className="inline-flex items-center gap-2 rounded-xl bg-[#4169E1] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#3458c7]"
          >
            Open Communication Analyzer
          </Link>
          <Link
            to="/test-cases"
            className="inline-flex items-center gap-2 rounded-xl border border-[#E6E9F0] bg-white px-4 py-2.5 text-xs font-semibold text-[#17233D] hover:bg-[#F8F9FC]"
          >
            Inspect 5 Test Scenarios
          </Link>
        </div>
      </section>
    </div>
  );
};
