import React from 'react';
import { ShieldAlert, Info } from 'lucide-react';

interface PrivacyNoticeBannerProps {
  variant?: 'storage' | 'confidentiality';
  level?: string;
  customMessage?: string;
}

export const PrivacyNoticeBanner: React.FC<PrivacyNoticeBannerProps> = ({
  variant = 'storage',
  level,
  customMessage,
}) => {
  if (variant === 'confidentiality') {
    const isHigh = level === 'Highly Confidential' || level === 'Confidential';
    return (
      <div
        className={`rounded-xl border p-4 flex items-start gap-3 ${
          isHigh
            ? 'border-amber-300 bg-amber-50/80 text-amber-950'
            : 'border-[#E6E9F0] bg-[#F8F9FC] text-[#17233D]'
        }`}
      >
        <ShieldAlert
          className={`h-5 w-5 shrink-0 mt-0.5 ${
            isHigh ? 'text-amber-700' : 'text-[#4169E1]'
          }`}
        />
        <div className="text-sm leading-relaxed">
          <p className="font-semibold">
            {level ? `Confidentiality Guidance (${level})` : 'Confidentiality & Privacy Guidance'}
          </p>
          <p className="mt-1 text-xs sm:text-sm opacity-90">
            {customMessage ||
              'Never submit sensitive, personal, or proprietary details to an external AI platform without checking organizational policies, platform terms, and applicable privacy requirements.'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-[#E6E9F0] bg-[#E9E5FF]/35 p-3.5 flex items-start gap-3 text-[#17233D]">
      <Info className="h-4 w-4 text-[#4169E1] shrink-0 mt-0.5" />
      <p className="text-xs leading-relaxed text-[#778197]">
        <span className="font-semibold text-[#17233D]">Browser Storage Notice:</span> Saved
        reports and history are stored in your browser&apos;s{' '}
        <code className="rounded bg-white px-1 py-0.5 text-[11px] border border-[#E6E9F0]">
          LocalStorage
        </code>
        . Browser LocalStorage is not an encrypted or secure store for sensitive or highly
        confidential information—avoid saving restricted raw data locally.
      </p>
    </div>
  );
};
