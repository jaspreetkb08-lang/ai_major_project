import { TestCaseScenario } from '../types';

export const FIVE_TEST_CASES: TestCaseScenario[] = [
  {
    id: 'tc-1-academic-extension',
    number: 1,
    title: 'Student Formal Email to Professor (Extension Request)',
    summary:
      'Student writing a formal email to a professor requesting an assignment extension due to unexpected circumstances.',
    formState: {
      communicationType: 'Email',
      otherCommunicationType: '',
      customCommunicationType: '',
      audience: 'Teachers / Professors',
      customAudience: '',
      purpose: 'To request something',
      customPurpose: '',
      confidentialityLevel: 'Internal',
      outputFormat: 'Email Format',
      customOutputFormat: '',
      additionalInstructions:
        'Requesting a 3-day extension on an upcoming coursework submission. Tone must be respectful, accountable, concise, and avoid sounding demanding or overly casual.',
    },
    expectedRecommendedTools: ['Claude', 'ChatGPT', 'Grammarly'],
    expectedOutput:
      'Should prioritize nuanced professional drafting and tone control (Claude or ChatGPT) paired with Grammarly for final proofreading, producing a polite, concise email template with clear subject line and proposed new deadline.',
  },
  {
    id: 'tc-2-investor-pitch',
    number: 2,
    title: 'Business Owner Investor Presentation',
    summary:
      'Business owner creating a persuasive presentation deck for potential seed/angel investors.',
    formState: {
      communicationType: 'Presentation',
      otherCommunicationType: '',
      customCommunicationType: '',
      audience: 'Business Partners',
      customAudience: '',
      purpose: 'To present an idea or proposal',
      customPurpose: '',
      confidentialityLevel: 'Confidential',
      outputFormat: 'PPT / Presentation',
      customOutputFormat: '',
      additionalInstructions:
        'Creating a 10-slide pitch deck for potential investors covering problem, solution, market opportunity, traction summary, and funding ask. Needs clear narrative flow and visual slide readiness; avoid pasting sensitive cap-table details.',
    },
    expectedRecommendedTools: ['Canva AI', 'Microsoft Copilot', 'Google Gemini', 'ChatGPT'],
    expectedOutput:
      'Should recommend combining narrative structuring (ChatGPT/Gemini/Claude) with presentation design tools (Canva AI or Microsoft Copilot for PowerPoint), plus a confidentiality reminder before uploading sensitive financials.',
  },
  {
    id: 'tc-3-customer-support-delay',
    number: 3,
    title: 'Customer Support Reply (Unhappy Customer / Delayed Order)',
    summary:
      'Customer support team replying to an unhappy customer regarding a delayed shipment.',
    formState: {
      communicationType: 'Customer Support Reply',
      otherCommunicationType: '',
      customCommunicationType: '',
      audience: 'Clients / Customers',
      customAudience: '',
      purpose: 'To respond to a query or complaint',
      customPurpose: '',
      confidentialityLevel: 'Confidential',
      outputFormat: 'Email Format',
      customOutputFormat: '',
      additionalInstructions:
        'Customer is frustrated about a 5-day shipping delay. Need an empathetic, calm, solution-oriented reply acknowledging the inconvenience, providing next steps, and maintaining brand trust without exposing raw customer PII to AI.',
    },
    expectedRecommendedTools: ['Claude', 'ChatGPT', 'Grammarly'],
    expectedOutput:
      'Should prioritize empathetic tone calibration (Claude / ChatGPT) and Grammarly for clarity/politeness checking, while warning against pasting customer names, order numbers, or addresses into external tools.',
  },
  {
    id: 'tc-4-meeting-summary',
    number: 4,
    title: 'Employee Internal Meeting Summary & Action Items',
    summary:
      'Employee summarising an internal team meeting and extracting owners and action items.',
    formState: {
      communicationType: 'Meeting Summary',
      otherCommunicationType: '',
      customCommunicationType: '',
      audience: 'Colleagues / Team Members',
      customAudience: '',
      purpose: 'To summarize information',
      customPurpose: '',
      confidentialityLevel: 'Internal',
      outputFormat: 'Markdown',
      customOutputFormat: '',
      additionalInstructions:
        'Transform rough internal meeting notes into a structured summary containing key decisions, open questions, and an action-item checklist with owners and target dates.',
    },
    expectedRecommendedTools: ['Notion AI', 'Microsoft Copilot', 'Google Gemini'],
    expectedOutput:
      'Should favor workspace-native summarizers (Notion AI for Markdown/checklists, Microsoft Copilot if in Teams/Word, or Google Gemini for long-context transcript synthesis) and output a clean Markdown structure.',
  },
  {
    id: 'tc-5-highly-confidential-report',
    number: 5,
    title: 'Highly Confidential Senior Management Report',
    summary:
      'Preparing a highly confidential management report containing sensitive strategic and organizational details.',
    formState: {
      communicationType: 'Business Report',
      otherCommunicationType: '',
      customCommunicationType: '',
      audience: 'Manager / Senior Management',
      customAudience: '',
      purpose: 'To inform / share information',
      customPurpose: '',
      confidentialityLevel: 'Highly Confidential',
      outputFormat: 'DOCX',
      customOutputFormat: '',
      additionalInstructions:
        'Executive quarterly risk and restructuring report for senior leadership. Must preserve strict confidentiality, avoid external data exposure, and follow formal executive reporting structure.',
    },
    expectedRecommendedTools: ['Microsoft Copilot', 'Claude', 'Google Gemini'],
    expectedOutput:
      'Should prominently issue a Highly Confidential warning advising users NOT to submit sensitive data to external AI tools without verifying organizational policies, enterprise licensing, and privacy terms, and suggest anonymization or approved enterprise environments.',
  },
];
