import React from 'react';
import { CapabilityRating } from '../types';

export const CapabilityBadge: React.FC<{ rating: CapabilityRating }> = ({ rating }) => {
  const styles: Record<CapabilityRating, string> = {
    Strong: 'bg-[#C8F169]/45 text-[#17233D] border-[#C8F169]',
    Moderate: 'bg-[#E9E5FF] text-[#17233D] border-[#4169E1]/20',
    Limited: 'bg-[#F8F9FC] text-[#778197] border-[#E6E9F0]',
    'Needs Verification': 'bg-amber-50 text-amber-800 border-amber-200',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${styles[rating]}`}
    >
      {rating}
    </span>
  );
};

export const ConfidentialityBadge: React.FC<{ level: string }> = ({ level }) => {
  const styles: Record<string, string> = {
    Public: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    Internal: 'bg-blue-50 text-blue-700 border-blue-200',
    Confidential: 'bg-amber-50 text-amber-800 border-amber-200',
    'Highly Confidential': 'bg-orange-50 text-orange-800 border-orange-200',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
        styles[level] || 'bg-[#F8F9FC] text-[#17233D] border-[#E6E9F0]'
      }`}
    >
      {level}
    </span>
  );
};
