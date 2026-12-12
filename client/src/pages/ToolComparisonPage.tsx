import React, { useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  CheckSquare,
  ExternalLink,
  Filter,
  GitCompare,
  Search,
  Square,
  X,
} from 'lucide-react';
import { AI_TOOLS_PROFILES } from '../data/aiToolsData';
import { CapabilityBadge } from '../components/ToolBadge';
import { AIToolProfile, CapabilityRating } from '../types';

type CapabilityKey = keyof AIToolProfile['capabilities'];

const CAPABILITY_LABELS: Array<{ key: CapabilityKey; label: string }> = [
  { key: 'writing', label: 'Writing' },
  { key: 'research', label: 'Research' },
  { key: 'presentations', label: 'Presentations' },
  { key: 'summarisation', label: 'Summarisation' },
  { key: 'editingAndGrammar', label: 'Editing & Grammar' },
  { key: 'productivity', label: 'Productivity' },
];

export const ToolComparisonPage: React.FC = () => {
  const location = useLocation();
  const routeState = location.state as { preselectedTools?: string[] } | null;

  const initialSelected = useMemo(() => {
    if (routeState?.preselectedTools && routeState.preselectedTools.length > 0) {
      const matched = AI_TOOLS_PROFILES.filter((t) =>
        routeState.preselectedTools!.some(
          (name) =>
            name.toLowerCase() === t.name.toLowerCase() ||
            name.toLowerCase().includes(t.name.toLowerCase())
        )
      ).map((t) => t.name);
      if (matched.length > 0) return matched;
    }
    return ['ChatGPT', 'Google Gemini', 'Claude'];
  }, [routeState]);

  const [searchQuery, setSearchQuery] = useState('');
  const [strongFilter, setStrongFilter] = useState<CapabilityKey | 'all'>('all');
  const [ratingFilter, setRatingFilter] = useState<CapabilityRating | 'all'>('all');
  const [selectedTools, setSelectedTools] = useState<string[]>(initialSelected);

  const filteredTools = useMemo(() => {
    return AI_TOOLS_PROFILES.filter((tool) => {
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        tool.name.toLowerCase().includes(q) ||
        tool.tagline.toLowerCase().includes(q) ||
        tool.bestUseCases.some((b) => b.toLowerCase().includes(q)) ||
        tool.suitableCommunicationTasks.some((t) => t.toLowerCase().includes(q));

      if (!matchesSearch) return false;

      if (strongFilter !== 'all') {
        const rating = tool.capabilities[strongFilter];
        if (ratingFilter !== 'all') {
          return rating === ratingFilter;
        }
        return rating === 'Strong';
      }

      if (ratingFilter !== 'all') {
        return Object.values(tool.capabilities).includes(ratingFilter);
      }

      return true;
    });
  }, [searchQuery, strongFilter, ratingFilter]);

  const toggleToolSelection = (toolName: string) => {
    setSelectedTools((prev) =>
      prev.includes(toolName)
        ? prev.filter((name) => name !== toolName)
        : [...prev, toolName]
    );
  };

  const comparedTools = useMemo(
    () => AI_TOOLS_PROFILES.filter((t) => selectedTools.includes(t.name)),
    [selectedTools]
  );

  return (
    <div className="space-y-6">
      {/* Search & Filters */}
      <section className="rounded-2xl border border-[#E6E9F0] bg-white p-5 shadow-card space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="relative flex-1">
            <Search className="h-4 w-4 text-[#778197] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tools, capabilities, or communication tasks (e.g., Email, Presentation, Research)..."
              className="w-full rounded-xl border border-[#E6E9F0] bg-[#F8F9FC] pl-10 pr-4 py-2.5 text-sm text-[#17233D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4169E1]/30"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-[#778197]" />
              <select
                aria-label="Filter by capability dimension"
                value={strongFilter}
                onChange={(e) =>
                  setStrongFilter(e.target.value as CapabilityKey | 'all')
                }
                className="rounded-xl border border-[#E6E9F0] bg-white px-3 py-2 text-xs font-semibold text-[#17233D]"
              >
                <option value="all">All Capability Areas</option>
                {CAPABILITY_LABELS.map((c) => (
                  <option key={c.key} value={c.key}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            <select
              aria-label="Filter by qualitative rating"
              value={ratingFilter}
              onChange={(e) =>
                setRatingFilter(e.target.value as CapabilityRating | 'all')
              }
              className="rounded-xl border border-[#E6E9F0] bg-white px-3 py-2 text-xs font-semibold text-[#17233D]"
            >
              <option value="all">Any Capability Level</option>
              <option value="Strong">Strong</option>
              <option value="Moderate">Moderate</option>
              <option value="Limited">Limited</option>
              <option value="Needs Verification">Needs Verification</option>
            </select>

            {(searchQuery || strongFilter !== 'all' || ratingFilter !== 'all') && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setStrongFilter('all');
                  setRatingFilter('all');
                }}
                className="inline-flex items-center gap-1 rounded-xl border border-[#E6E9F0] px-3 py-2 text-xs font-semibold text-[#778197] hover:text-[#17233D]"
              >
                <X className="h-3.5 w-3.5" />
                Clear
              </button>
            )}
          </div>
        </div>

        <p className="text-xs text-[#778197]">
          Qualitative ratings (<strong>Strong</strong>, <strong>Moderate</strong>,{' '}
          <strong>Limited</strong>, <strong>Needs Verification</strong>) evaluate general
          communication fit without unsupported numerical performance claims. Select tools
          in the table below to compare them side-by-side.
        </p>
      </section>

      {/* Interactive Comparison Matrix */}
      <section className="rounded-2xl border border-[#E6E9F0] bg-white shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[960px]">
            <thead>
              <tr className="border-b border-[#E6E9F0] bg-[#F8F9FC] text-[11px] font-bold uppercase tracking-wider text-[#778197]">
                <th className="py-3.5 px-4">Compare</th>
                <th className="py-3.5 px-4">AI Tool</th>
                <th className="py-3.5 px-3">Writing</th>
                <th className="py-3.5 px-3">Research</th>
                <th className="py-3.5 px-3">Presentations</th>
                <th className="py-3.5 px-3">Summarisation</th>
                <th className="py-3.5 px-3">Editing &amp; Grammar</th>
                <th className="py-3.5 px-3">Productivity</th>
                <th className="py-3.5 px-4">Best Use Cases</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6E9F0] text-sm">
              {filteredTools.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-10 text-center text-sm text-[#778197]">
                    No AI tools match your current search or filter criteria.
                  </td>
                </tr>
              ) : (
                filteredTools.map((tool) => {
                  const isSelected = selectedTools.includes(tool.name);
                  return (
                    <tr
                      key={tool.name}
                      className={`transition-colors ${
                        isSelected ? 'bg-[#E9E5FF]/25' : 'hover:bg-[#F8F9FC]/80'
                      }`}
                    >
                      <td className="py-4 px-4 align-top">
                        <button
                          type="button"
                          onClick={() => toggleToolSelection(tool.name)}
                          aria-label={`Select ${tool.name} for side-by-side comparison`}
                          className="text-[#4169E1] hover:opacity-80"
                        >
                          {isSelected ? (
                            <CheckSquare className="h-5 w-5" />
                          ) : (
                            <Square className="h-5 w-5 text-[#778197]" />
                          )}
                        </button>
                      </td>
                      <td className="py-4 px-4 align-top max-w-[200px]">
                        <div className="font-bold text-[#17233D]">{tool.name}</div>
                        <div className="text-xs text-[#778197] mt-0.5">{tool.category}</div>
                        <a
                          href={tool.officialWebsite}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#4169E1] hover:underline"
                        >
                          Website <ExternalLink className="h-3 w-3" />
                        </a>
                      </td>
                      <td className="py-4 px-3 align-top">
                        <CapabilityBadge rating={tool.capabilities.writing} />
                      </td>
                      <td className="py-4 px-3 align-top">
                        <CapabilityBadge rating={tool.capabilities.research} />
                      </td>
                      <td className="py-4 px-3 align-top">
                        <CapabilityBadge rating={tool.capabilities.presentations} />
                      </td>
                      <td className="py-4 px-3 align-top">
                        <CapabilityBadge rating={tool.capabilities.summarisation} />
                      </td>
                      <td className="py-4 px-3 align-top">
                        <CapabilityBadge rating={tool.capabilities.editingAndGrammar} />
                      </td>
                      <td className="py-4 px-3 align-top">
                        <CapabilityBadge rating={tool.capabilities.productivity} />
                      </td>
                      <td className="py-4 px-4 align-top max-w-[250px]">
                        <ul className="space-y-1 text-xs text-[#17233D]">
                          {tool.bestUseCases.slice(0, 2).map((u, idx) => (
                            <li key={idx}>• {u}</li>
                          ))}
                        </ul>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Side-by-Side Comparison Cards */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <GitCompare className="h-5 w-5 text-[#4169E1]" />
            <h2 className="text-lg font-bold text-[#17233D]">
              Side-by-Side Detailed Comparison ({comparedTools.length} Selected)
            </h2>
          </div>
          {selectedTools.length > 0 && (
            <button
              type="button"
              onClick={() => setSelectedTools([])}
              className="text-xs font-semibold text-[#778197] hover:text-[#17233D]"
            >
              Deselect All
            </button>
          )}
        </div>

        {comparedTools.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#E6E9F0] bg-white p-8 text-center text-sm text-[#778197]">
            Select one or more tools using the checkboxes in the table above to inspect
            strengths, limitations, privacy considerations, and best use cases side by
            side.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {comparedTools.map((tool) => (
              <div
                key={tool.name}
                className="rounded-2xl border border-[#E6E9F0] bg-white p-5 shadow-card flex flex-col justify-between space-y-4"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-2 border-b border-[#E6E9F0] pb-3">
                    <div>
                      <h3 className="text-lg font-bold text-[#17233D]">{tool.name}</h3>
                      <p className="text-xs text-[#778197] mt-0.5">{tool.tagline}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleToolSelection(tool.name)}
                      className="rounded-lg p-1 text-[#778197] hover:bg-[#F8F9FC]"
                      title="Remove from comparison"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#4169E1]">
                      Strengths
                    </h4>
                    <ul className="mt-1.5 space-y-1 text-xs text-[#17233D]">
                      {tool.strengths.map((s, idx) => (
                        <li key={idx}>• {s}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#778197]">
                      Limitations
                    </h4>
                    <ul className="mt-1.5 space-y-1 text-xs text-[#778197]">
                      {tool.limitations.map((l, idx) => (
                        <li key={idx}>• {l}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#778197]">
                      Best Use Cases
                    </h4>
                    <ul className="mt-1.5 space-y-1 text-xs text-[#17233D]">
                      {tool.bestUseCases.map((b, idx) => (
                        <li key={idx}>• {b}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-[#E6E9F0] bg-[#F8F9FC] p-3">
                    <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#17233D]">
                      Privacy Considerations
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#778197]">
                      {tool.privacyConsiderations}
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#E6E9F0] flex flex-wrap gap-1.5">
                  {tool.outputCapabilities.map((out) => (
                    <span
                      key={out}
                      className="rounded-md bg-[#E9E5FF]/50 px-2 py-0.5 text-[11px] font-medium text-[#17233D]"
                    >
                      {out}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
