import { CommunicationFormState, ConfidentialityLevel } from '../types';

export const COMMUNICATION_TYPE_OPTIONS = [
  'Email',
  'Business Report',
  'Presentation',
  'Meeting Summary',
  'Customer Support Reply',
  'Formal Application / Letter',
  'Academic Communication',
  'Social Media Content',
  'Research / Documentation',
  'Resume / Cover Letter',
  'Other',
] as const;

export const OTHER_COMMUNICATION_TYPE_OPTIONS = [
  'Newsletter',
  'Proposal',
  'Project Documentation',
  'Announcement / Notice',
  'Speech / Script',
  'Personal Message',
  'Event Invitation',
  'Other (Custom)',
] as const;

export const AUDIENCE_OPTIONS = [
  'Students',
  'Teachers / Professors',
  'Clients / Customers',
  'Manager / Senior Management',
  'Colleagues / Team Members',
  'Business Partners',
  'General Public',
  'Friends / Family',
  'Parents',
  'Other',
] as const;

export const PURPOSE_OPTIONS = [
  'To inform / share information',
  'To request something',
  'To persuade / convince',
  'To explain / educate',
  'To respond to a query or complaint',
  'To present an idea or proposal',
  'To summarize information',
  'To announce something',
  'To promote a product or service',
  'To apply for something',
  'To communicate an update',
  'Other',
] as const;

export const CONFIDENTIALITY_OPTIONS: Array<{
  value: ConfidentialityLevel;
  description: string;
  badgeTone: string;
}> = [
  {
    value: 'Public',
    description:
      'Safe for external sharing or public release (e.g., social posts, public announcements, marketing copy).',
    badgeTone: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  {
    value: 'Internal',
    description:
      'Intended for internal teams, colleagues, or academic peers; avoid unnecessary external exposure.',
    badgeTone: 'bg-blue-50 text-blue-700 border-blue-200',
  },
  {
    value: 'Confidential',
    description:
      'Contains client, business, financial, or personal details requiring strict handling and anonymization.',
    badgeTone: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  {
    value: 'Highly Confidential',
    description:
      'Sensitive executive, legal, HR, or regulated material; do not paste raw data into external AI tools without policy approval.',
    badgeTone: 'bg-orange-50 text-orange-800 border-orange-200',
  },
];

export const OUTPUT_FORMAT_OPTIONS = [
  'PDF',
  'DOCX',
  'PPT / Presentation',
  'Plain Text',
  'Email Format',
  'Spreadsheet',
  'Markdown',
  'Other',
] as const;

export const EMPTY_FORM_STATE: CommunicationFormState = {
  communicationType: '',
  otherCommunicationType: '',
  customCommunicationType: '',
  audience: '',
  customAudience: '',
  purpose: '',
  customPurpose: '',
  confidentialityLevel: '',
  outputFormat: '',
  customOutputFormat: '',
  additionalInstructions: '',
};
