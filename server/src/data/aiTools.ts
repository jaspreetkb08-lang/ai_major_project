export interface AIToolCapability {
  name: string;
  mainCapabilities: string[];
  bestUseCases: string[];
  strengths: string[];
  limitations: string[];
  suitableCommunicationTasks: string[];
  outputCapabilities: string[];
  privacyConsiderations: string;
  officialWebsite: string;
}

export const AI_TOOLS_DATASET: AIToolCapability[] = [
  {
    name: 'ChatGPT',
    mainCapabilities: [
      'General-purpose conversational drafting, editing, and brainstorming',
      'Structured text formatting (emails, reports, summaries, outlines)',
      'Tone adaptation and iterative refinement',
    ],
    bestUseCases: [
      'Drafting business emails, proposals, and customer support templates',
      'Brainstorming communication angles and structuring long-form drafts',
      'Converting rough notes into polished prose',
    ],
    strengths: [
      'Strong versatility across business, academic, and creative writing',
      'Responsive to detailed role, tone, and formatting instructions',
      'Supports multi-turn refinement and structured output formats',
    ],
    limitations: [
      'Can produce plausible-sounding inaccuracies that require human verification',
      'Output quality depends heavily on prompt specificity and provided context',
      'Advanced workspace or export features depend on plan tier (Needs verification)',
    ],
    suitableCommunicationTasks: [
      'Email',
      'Business Report',
      'Customer Support Reply',
      'Formal Application / Letter',
      'Resume / Cover Letter',
      'Social Media Content',
      'Speech / Script',
    ],
    outputCapabilities: ['Plain Text', 'Email Format', 'Markdown', 'Structured Outlines', 'Drafts for DOCX/PDF'],
    privacyConsiderations:
      'Review organizational data policies and account privacy/training settings before pasting confidential or customer data. Avoid submitting sensitive PII or proprietary secrets to consumer tiers without verification.',
    officialWebsite: 'https://chatgpt.com',
  },
  {
    name: 'Google Gemini',
    mainCapabilities: [
      'Multimodal reasoning, drafting, and structured summarization',
      'Long-context synthesis and document/email drafting',
      'Integration capabilities within Google Workspace ecosystems (plan-dependent)',
    ],
    bestUseCases: [
      'Synthesizing long documents, meeting notes, and multi-source briefs',
      'Drafting emails, reports, and presentation outlines in Google Workspace workflows',
      'Structured communication analysis and multi-angle messaging',
    ],
    strengths: [
      'Handles broad context and multi-step instructions cleanly',
      'Well-suited for summarizing complex material into structured outputs',
      'Natural fit for teams already using Google Docs, Gmail, and Slides (Needs verification by plan)',
    ],
    limitations: [
      'Factual claims and citations require independent verification',
      'Direct workspace integrations depend on account licensing (Needs verification)',
      'May require explicit formatting constraints for strict templates',
    ],
    suitableCommunicationTasks: [
      'Email',
      'Business Report',
      'Meeting Summary',
      'Presentation',
      'Academic Communication',
      'Research / Documentation',
    ],
    outputCapabilities: ['Plain Text', 'Markdown', 'Email Format', 'Presentation Outlines', 'Structured Summaries'],
    privacyConsiderations:
      'Check whether you are using a consumer Google account or a Workspace enterprise plan with administrative data controls. Do not enter highly confidential records without organizational approval.',
    officialWebsite: 'https://gemini.google.com',
  },
  {
    name: 'Claude',
    mainCapabilities: [
      'Nuanced, natural-sounding long-form writing and careful tone control',
      'Deep analysis and synthesis of lengthy documents',
      'Thoughtful, empathetic, and structured professional communication',
    ],
    bestUseCases: [
      'Sensitive customer responses, executive memos, and policy communications',
      'Long-form reports, structured documentation, and academic writing',
      'Careful rewriting where tone, nuance, and clarity matter',
    ],
    strengths: [
      'Produces clear, less repetitive prose with strong sensitivity to tone',
      'Strong at following complex instructions and constraints',
      'Effective for synthesizing lengthy background context into coherent documents',
    ],
    limitations: [
      'Does not natively generate binary slide decks (PPTX) or graphic layouts directly',
      'Live web retrieval and workspace connectors depend on plan and configuration (Needs verification)',
      'Requires human review for factual accuracy and policy alignment',
    ],
    suitableCommunicationTasks: [
      'Business Report',
      'Customer Support Reply',
      'Formal Application / Letter',
      'Academic Communication',
      'Research / Documentation',
      'Proposal',
    ],
    outputCapabilities: ['Plain Text', 'Markdown', 'Email Format', 'Structured Reports', 'Drafts for DOCX/PDF'],
    privacyConsiderations:
      'Verify plan terms regarding data retention and model training before submitting confidential information. Avoid uploading regulated or highly confidential documents without enterprise approval.',
    officialWebsite: 'https://claude.ai',
  },
  {
    name: 'Microsoft Copilot',
    mainCapabilities: [
      'Productivity-focused drafting integrated across Microsoft 365 apps (license-dependent)',
      'Meeting recap, email drafting, Word document generation, and PowerPoint structuring',
      'Enterprise workflow assistance anchored in Microsoft ecosystems',
    ],
    bestUseCases: [
      'Internal business reports, executive updates, and Teams meeting summaries',
      'Creating Word documents and PowerPoint presentation drafts inside Microsoft 365',
      'Corporate communications where Microsoft ecosystem integration is already deployed',
    ],
    strengths: [
      'Direct workflow fit for organizations standardized on Outlook, Word, Excel, and PowerPoint (license-dependent)',
      'Helpful for turning internal documents into slide outlines or management briefs',
      'Enterprise administrative controls may apply under Microsoft 365 commercial licensing (Needs verification)',
    ],
    limitations: [
      'Full Microsoft 365 app integration requires paid organizational/add-on licensing (Needs verification)',
      'Creative and stylistic nuance may require manual editing',
      'Capabilities differ substantially between free web Copilot and Microsoft 365 Copilot',
    ],
    suitableCommunicationTasks: [
      'Business Report',
      'Presentation',
      'Meeting Summary',
      'Email',
      'Project Documentation',
      'Announcement / Notice',
    ],
    outputCapabilities: ['Email Format', 'DOCX Drafts', 'PPT / Presentation Outlines', 'Spreadsheet Summaries'],
    privacyConsiderations:
      'Commercial Microsoft 365 Copilot and consumer Copilot have different data handling boundaries. Confirm with IT/security whether enterprise data protection applies before entering confidential content.',
    officialWebsite: 'https://copilot.microsoft.com',
  },
  {
    name: 'Grammarly',
    mainCapabilities: [
      'Grammar, spelling, punctuation, clarity, and conciseness checking',
      'Tone detection and professional polishing of existing drafts',
      'Consistency checking across emails, applications, and documents',
    ],
    bestUseCases: [
      'Polishing formal emails to professors, managers, or clients',
      'Proofreading resumes, cover letters, and formal applications',
      'Ensuring empathetic, polite, and error-free customer support replies',
    ],
    strengths: [
      'Focused specifically on writing correctness, clarity, and tone refinement',
      'Works directly alongside browsers, email clients, and document editors',
      'Low friction for reviewing and tightening human-written text',
    ],
    limitations: [
      'Not designed for deep research, multi-source synthesis, or presentation slide design',
      'Generative rewriting features vary by tier (Needs verification)',
      'Best used as a refinement layer rather than a primary research or strategy generator',
    ],
    suitableCommunicationTasks: [
      'Email',
      'Formal Application / Letter',
      'Customer Support Reply',
      'Resume / Cover Letter',
      'Academic Communication',
    ],
    outputCapabilities: ['Plain Text', 'Email Format', 'Inline Grammar & Tone Edits'],
    privacyConsiderations:
      'Browser extensions and cloud-assisted grammar checkers process text externally. Disable or avoid use on highly confidential fields unless approved by organizational security policies.',
    officialWebsite: 'https://www.grammarly.com',
  },
  {
    name: 'Canva AI',
    mainCapabilities: [
      'AI-assisted visual presentation layout, slide design, and social graphics',
      'Magic Write copy generation paired with visual templates',
      'Brand-friendly formatting for decks, posters, invitations, and newsletters',
    ],
    bestUseCases: [
      'Investor pitch decks, visual presentations, and event invitations',
      'Social media posts, newsletters, and promotional announcements',
      'Turning a prepared outline into a visually polished slide deck or PDF',
    ],
    strengths: [
      'Combines text assistance with visual layouts, templates, and exportable design assets',
      'Strong for visual hierarchy and presentation readiness without dedicated design software',
      'Exports directly to presentation, PDF, and image formats',
    ],
    limitations: [
      'Less suited for deep analytical writing, complex research, or dense technical documentation',
      'AI copy often needs substantive refinement from a stronger writing/reasoning model first',
      'Certain templates and AI quotas depend on plan level (Needs verification)',
    ],
    suitableCommunicationTasks: [
      'Presentation',
      'Social Media Content',
      'Newsletter',
      'Event Invitation',
      'Announcement / Notice',
    ],
    outputCapabilities: ['PPT / Presentation', 'PDF', 'Visual Graphics', 'Social Templates'],
    privacyConsiderations:
      'Avoid placing confidential financial figures, unreleased IP, or private personal data into third-party design templates without verifying workspace sharing and privacy settings.',
    officialWebsite: 'https://www.canva.com',
  },
  {
    name: 'Notion AI',
    mainCapabilities: [
      'Workspace-native summarization, action-item extraction, and page drafting',
      'Organizing meeting notes, project documentation, and internal knowledge bases',
      'Q&A and synthesis over existing Notion workspace pages (plan-dependent)',
    ],
    bestUseCases: [
      'Summarizing internal team meetings and extracting structured action items',
      'Maintaining project documentation, SOPs, and internal announcements',
      'Drafting collaborative workspace docs and markdown notes',
    ],
    strengths: [
      'Seamless workflow when teams already store notes and docs inside Notion',
      'Effective for turning messy meeting transcripts into checklists and tables',
      'Supports structured Markdown-style blocks and task lists naturally',
    ],
    limitations: [
      'Limited utility outside the Notion workspace ecosystem',
      'Not designed for visual slide creation or deep external web research',
      'Workspace AI access and indexing rules depend on plan tier (Needs verification)',
    ],
    suitableCommunicationTasks: [
      'Meeting Summary',
      'Project Documentation',
      'Research / Documentation',
      'Announcement / Notice',
      'Business Report',
    ],
    outputCapabilities: ['Markdown', 'Structured Notes', 'Action Item Checklists', 'Workspace Pages'],
    privacyConsiderations:
      'Subject to your Notion workspace permissions and AI add-on terms. Verify workspace data policies before storing or processing confidential or regulated material.',
    officialWebsite: 'https://www.notion.so/product/ai',
  },
  {
    name: 'Perplexity',
    mainCapabilities: [
      'AI-powered web search with inline source citations',
      'Fact-finding, background research, and topic briefings',
      'Synthesizing current public information into concise summaries',
    ],
    bestUseCases: [
      'Gathering cited background facts before writing a business report or proposal',
      'Market, competitor, or academic topic exploration with source links',
      'Verifying public context and trends for presentations or newsletters',
    ],
    strengths: [
      'Provides source-linked answers that make fact-checking faster',
      'Strong for pre-writing research and current-topic discovery',
      'Reduces manual search overhead when building evidence-backed communications',
    ],
    limitations: [
      'Focused on search/research rather than polished personal email tone or visual slide layout',
      'Cited sources still require human verification for authority and accuracy',
      'Not intended for analyzing private internal documents unless appropriate enterprise controls are verified',
    ],
    suitableCommunicationTasks: [
      'Research / Documentation',
      'Business Report',
      'Academic Communication',
      'Presentation',
      'Proposal',
    ],
    outputCapabilities: ['Markdown', 'Plain Text', 'Cited Research Briefs'],
    privacyConsiderations:
      'Queries are oriented around web search. Never include confidential company data, client names, or private information inside search prompts.',
    officialWebsite: 'https://www.perplexity.ai',
  },
];
