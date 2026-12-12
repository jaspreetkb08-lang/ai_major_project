import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Archive,
  Download,
  ExternalLink,
  PlusCircle,
  Search,
  Trash2,
} from 'lucide-react';
import { useAnalysisContext } from '../hooks/useAnalysisContext';
import { ConfidentialityBadge } from '../components/ToolBadge';
import { PrivacyNoticeBanner } from '../components/PrivacyNoticeBanner';
import { downloadReportAsMarkdown } from '../utils/storage';

export const SavedReportsPage: React.FC = () => {
  const navigate = useNavigate();
  const { savedReports, openSavedReport, deleteSavedReport } = useAnalysisContext();

  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [confidentialityFilter, setConfidentialityFilter] = useState('all');

  const uniqueTypes = useMemo(() => {
    const set = new Set<string>();
    savedReports.forEach((r) => set.add(r.result.communicationType));
    return Array.from(set).sort();
  }, [savedReports]);

  const filteredReports = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return savedReports.filter((rep) => {
      const matchesType =
        typeFilter === 'all' || rep.result.communicationType === typeFilter;
      const matchesConf =
        confidentialityFilter === 'all' ||
        rep.result.confidentialityLevel === confidentialityFilter;

      if (!matchesType || !matchesConf) return false;
      if (!q) return true;

      const topTool = rep.result.recommendedTools[0]?.toolName || '';
      return (
        rep.result.communicationType.toLowerCase().includes(q) ||
        rep.result.audience.toLowerCase().includes(q) ||
        rep.result.purpose.toLowerCase().includes(q) ||
        topTool.toLowerCase().includes(q) ||
        rep.result.requestSummary.toLowerCase().includes(q)
      );
    });
  }, [savedReports, searchQuery, typeFilter, confidentialityFilter]);

  return (
    <div className="space-y-6">
      <PrivacyNoticeBanner variant="storage" />

      {/* Search & Filters */}
      <section className="rounded-2xl border border-[#E6E9F0] bg-white p-4 sm:p-5 shadow-card flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <div className="relative flex-1">
          <Search className="h-4 w-4 text-[#778197] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search saved reports by communication type, audience, purpose, or recommended tool..."
            className="w-full rounded-xl border border-[#E6E9F0] bg-[#F8F9FC] pl-10 pr-4 py-2.5 text-sm text-[#17233D] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4169E1]/30"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            aria-label="Filter by communication type"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="rounded-xl border border-[#E6E9F0] bg-white px-3 py-2 text-xs font-semibold text-[#17233D]"
          >
            <option value="all">All Types</option>
            {uniqueTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by confidentiality level"
            value={confidentialityFilter}
            onChange={(e) => setConfidentialityFilter(e.target.value)}
            className="rounded-xl border border-[#E6E9F0] bg-white px-3 py-2 text-xs font-semibold text-[#17233D]"
          >
            <option value="all">All Confidentiality Levels</option>
            <option value="Public">Public</option>
            <option value="Internal">Internal</option>
            <option value="Confidential">Confidential</option>
            <option value="Highly Confidential">Highly Confidential</option>
          </select>
        </div>
      </section>

      {/* Reports List */}
      {savedReports.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#E6E9F0] bg-white p-10 text-center shadow-card">
          <Archive className="h-10 w-10 text-[#778197] mx-auto mb-3" />
          <h2 className="text-lg font-bold text-[#17233D]">No Saved Reports Yet</h2>
          <p className="mt-1 text-sm text-[#778197] max-w-md mx-auto">
            Run a communication analysis and click &quot;Save Report&quot; on the results
            page to keep it accessible here.
          </p>
          <Link
            to="/analyze"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#4169E1] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#3458c7]"
          >
            <PlusCircle className="h-4 w-4" />
            Start New Analysis
          </Link>
        </div>
      ) : filteredReports.length === 0 ? (
        <div className="rounded-2xl border border-[#E6E9F0] bg-white p-8 text-center text-sm text-[#778197]">
          No saved reports match your current search or filter settings.
        </div>
      ) : (
        <div className="space-y-4">
          {filteredReports.map((report) => {
            const topTool = report.result.recommendedTools[0];
            return (
              <div
                key={report.id}
                className="rounded-2xl border border-[#E6E9F0] bg-white p-5 shadow-card flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-base font-bold text-[#17233D]">
                      {report.result.communicationType}
                    </span>
                    <span className="text-xs text-[#778197]">
                      • Audience: {report.result.audience}
                    </span>
                    <ConfidentialityBadge level={report.result.confidentialityLevel} />
                    {topTool && (
                      <span className="rounded-full bg-[#C8F169]/60 px-2.5 py-0.5 text-xs font-bold text-[#17233D]">
                        Top: {topTool.toolName} ({topTool.suitabilityScore}/100)
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-[#17233D]">
                    <span className="font-semibold">Purpose:</span> {report.result.purpose}
                  </p>
                  <p className="text-xs text-[#778197] line-clamp-2">
                    {report.result.requestSummary}
                  </p>
                  <p className="text-[11px] text-[#778197]">
                    Saved {new Date(report.createdAt).toLocaleString()} • Format:{' '}
                    {report.result.outputFormat}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      openSavedReport(report);
                      navigate('/results');
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#4169E1] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#3458c7]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Open Report
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      downloadReportAsMarkdown(report.result, {
                        createdAt: report.createdAt,
                        model: report.model,
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E9F0] bg-white px-3.5 py-2 text-xs font-semibold text-[#17233D] hover:bg-[#F8F9FC]"
                  >
                    <Download className="h-3.5 w-3.5 text-[#4169E1]" />
                    Download
                  </button>

                  <button
                    type="button"
                    onClick={() => deleteSavedReport(report.id)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#E6E9F0] bg-white px-3 py-2 text-xs font-semibold text-[#778197] hover:border-amber-300 hover:bg-amber-50 hover:text-amber-800"
                    aria-label={`Delete report ${report.result.communicationType}`}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
