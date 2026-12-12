import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Download,
  FileCheck2,
  GitCompare,
  Layers,
  MessageSquarePlus,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';

interface WorkflowStep {
  number: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  highlight?: boolean;
}

const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: '01',
    title: 'User Input',
    description: 'Capture type, audience, purpose, confidentiality, format & notes.',
    icon: MessageSquarePlus,
  },
  {
    number: '02',
    title: 'Form Validation',
    description: 'Verify mandatory fields and custom "Other" inputs client & server side.',
    icon: CheckCircle2,
  },
  {
    number: '03',
    title: 'Communication Classification',
    description: 'Normalize task intent, audience sensitivity, and output constraints.',
    icon: Layers,
  },
  {
    number: '04',
    title: 'Gemini AI Analysis',
    description: 'Evaluate complete context via backend Gemini API with structured JSON.',
    icon: Cpu,
    highlight: true,
  },
  {
    number: '05',
    title: 'Tool Capability Comparison',
    description: 'Match requirements against 8 verified AI platform capability profiles.',
    icon: GitCompare,
  },
  {
    number: '06',
    title: 'Recommendation Generation',
    description: 'Rank suitable tools with reasons, limitations, and tailored prompts.',
    icon: Sparkles,
  },
  {
    number: '07',
    title: 'Privacy Evaluation',
    description: 'Apply confidentiality guardrails and enterprise policy warnings.',
    icon: ShieldAlert,
  },
  {
    number: '08',
    title: 'Results Display',
    description: 'Present interactive recommendations, workflow steps, and checklists.',
    icon: FileCheck2,
  },
  {
    number: '09',
    title: 'Save / Download Report',
    description: 'Persist locally in browser storage or export clean Markdown report.',
    icon: Download,
  },
];

interface WorkflowDiagramProps {
  compact?: boolean;
}

export const WorkflowDiagram: React.FC<WorkflowDiagramProps> = ({ compact = false }) => {
  return (
    <div className="rounded-2xl border border-[#E6E9F0] bg-white p-5 sm:p-6 shadow-card">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E9E5FF] px-2.5 py-1 text-xs font-semibold text-[#17233D]">
            System Pipeline
          </span>
          <h3 className="mt-2 text-lg font-bold text-[#17233D]">
            CommuniSelect End-to-End Decision Workflow
          </h3>
          <p className="text-sm text-[#778197]">
            How communication requirements move from structured intake to verified AI tool recommendations.
          </p>
        </div>
      </div>

      <div
        className={`grid gap-3 ${
          compact
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
            : 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3'
        }`}
      >
        {WORKFLOW_STEPS.map((step, index) => {
          const Icon = step.icon;
          const isLast = index === WORKFLOW_STEPS.length - 1;
          return (
            <div key={step.number} className="relative flex items-stretch">
              <div
                className={`flex-1 rounded-xl border p-4 transition-all duration-200 hover:shadow-sm ${
                  step.highlight
                    ? 'border-[#4169E1]/40 bg-gradient-to-br from-[#E9E5FF]/55 to-white'
                    : 'border-[#E6E9F0] bg-[#F8F9FC]/60 hover:bg-white'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                        step.highlight
                          ? 'bg-[#4169E1] text-white'
                          : 'bg-white border border-[#E6E9F0] text-[#4169E1]'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#778197]">
                        Step {step.number}
                      </span>
                      <h4 className="text-sm font-semibold text-[#17233D] leading-snug">
                        {step.title}
                      </h4>
                    </div>
                  </div>
                  {!isLast && (
                    <ArrowRight className="h-4 w-4 text-[#778197]/60 shrink-0 mt-1 hidden sm:block" />
                  )}
                </div>
                {!compact && (
                  <p className="mt-2.5 text-xs leading-relaxed text-[#778197]">
                    {step.description}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
