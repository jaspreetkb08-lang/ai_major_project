import { PromptStudioScenario } from '../types';

export const PROMPT_STUDIO_SCENARIOS: PromptStudioScenario[] = [
  {
    id: 'ps-extension-email',
    title: 'Student Formal Extension Request Email',
    communicationType: 'Email',
    audience: 'Teachers / Professors',
    purpose: 'To request a 3-day coursework deadline extension',
    tone: 'Respectful, accountable, concise, and formal',
    outputRequirements: 'Email with clear subject line, under 160 words, with placeholder brackets',
    defaultData: {
      scenarioTitle: 'Student Formal Extension Request Email',
      basicPrompt: {
        prompt: 'Write an email to my professor asking for an extension on my assignment.',
        sampleOutput:
          'Subject: Assignment Extension\n\nDear Professor,\n\nI hope you are doing well. I am writing to ask if I could get an extension on the assignment due this week because I have been dealing with a lot lately. Please let me know if that is okay.\n\nThanks,\n[Your Name]',
        characteristics: [
          'Vague about course context, exact deadline, and proposed new submission date',
          'Generic tone that can appear unprepared or overly informal',
          'Misses length constraints and specific academic accountability cues',
        ],
      },
      contextualPrompt: {
        prompt:
          'Write a formal email to my university professor requesting a 3-day extension on my Business Communication assignment. My purpose is to explain an unexpected personal conflict respectfully while showing commitment to submitting quality work. Use a polite, concise tone and format it as a ready-to-send email under 160 words.',
        sampleOutput:
          'Subject: Extension Request — Business Communication Assignment\n\nDear Professor [Last Name],\n\nI am writing to respectfully request a 3-day extension for the Business Communication assignment currently due on [Original Date]. Due to an unexpected personal commitment, I want to ensure my submission meets the course standards rather than rushing the final analysis.\n\nIf approved, I will submit the completed work by [Proposed Date]. Thank you for considering my request.\n\nSincerely,\n[Your Name]\n[Student ID]',
        elementsIncluded: {
          communicationType: 'Formal Email',
          audience: 'University Professor',
          purpose: 'Request a 3-day assignment extension',
          tone: 'Polite, respectful, and concise',
          outputRequirements: 'Ready-to-send email under 160 words',
        },
      },
      advancedPrompt: {
        prompt: `Role: You are an academic communication advisor helping a university student draft clear, respectful correspondence with faculty.

Context: The student has completed most of the research for their Case Study report in [Course Name] but experienced an unexpected medical/family scheduling disruption this week. They have not requested an extension previously this semester.

Task: Draft a formal email requesting a 3-day extension from [Original Deadline] to [Proposed New Deadline].

Constraints:
- Keep the email between 110 and 150 words.
- Do not include overly dramatic excuses or casual phrasing ("Hey", "Sorry to bother you").
- Acknowledge the syllabus deadline, state the exact proposed submission date, and offer to share a progress outline if helpful.
- Use placeholders like [Course Name] and [Professor Last Name] so no private data is invented.

Examples of desired phrasing style:
- "I am writing to respectfully request..." rather than "I really need more time..."
- "If approved, I will submit the completed assignment by..."

Output Format: Provide a Subject Line, Email Body, and a 2-bullet pre-send checklist.`,
        sampleOutput:
          'Subject: Extension Request: [Course Name] Case Study Submission ([Student ID])\n\nDear Professor [Last Name],\n\nI am writing to respectfully request a three-day extension on the [Course Name] Case Study report, moving the submission from [Original Deadline] to [Proposed New Deadline].\n\nI have completed the primary research and initial structure, but an unexpected scheduling disruption this week has affected my final editing timeline. I would appreciate the opportunity to submit work that reflects the course standards, and I would be glad to share my current outline if helpful.\n\nThank you for your time and consideration.\n\nSincerely,\n[Your Full Name]\n[Student ID]\n\nPre-Send Checklist:\n- Verify course policy on late submissions before sending.\n- Confirm [Proposed New Deadline] aligns with your realistic schedule.',
        sixElements: {
          role: 'Academic communication advisor specializing in clear, respectful faculty correspondence',
          context: 'Most research is done; unexpected disruption; first extension request this term',
          task: 'Draft a formal email requesting a specific 3-day deadline extension',
          constraints: '110–150 words, no casual phrasing, no dramatic excuses, use placeholders',
          examples: 'Preferred formal openings and decisive closing commitments',
          outputFormat: 'Subject line + Email Body + 2-bullet pre-send checklist',
        },
      },
      whyAdvancedIsMoreEffective: [
        'Eliminates ambiguity by grounding the AI in realistic academic norms (Role + Context).',
        'Prevents awkward or overly apologetic language through explicit negative Constraints and style Examples.',
        'Enforces length and placeholder boundaries so sensitive personal details do not need to be shared.',
        'Produces a structured Output Format including a verification checklist alongside the ready-to-send email.',
      ],
    },
  },
  {
    id: 'ps-customer-apology',
    title: 'Customer Support Reply for Delayed Order',
    communicationType: 'Customer Support Reply',
    audience: 'Clients / Customers',
    purpose: 'To acknowledge a delayed order, apologize empathetically, and offer next steps',
    tone: 'Empathetic, calm, accountable, solution-focused',
    outputRequirements: 'Support email reply with clear timeline and next-step options',
    defaultData: {
      scenarioTitle: 'Customer Support Reply for Delayed Order',
      basicPrompt: {
        prompt: 'Reply to an angry customer whose order is delayed.',
        sampleOutput:
          'Dear Customer,\n\nSorry your order is delayed. We are experiencing high volume right now. Your package should arrive soon. Thank you for your patience.\n\nBest,\nSupport Team',
        characteristics: [
          'Dismissive and generic ("should arrive soon") without acknowledging frustration',
          'Offers no concrete resolution, tracking step, or compensation/alternative',
          'Sounds robotic and fails to rebuild customer trust',
        ],
      },
      contextualPrompt: {
        prompt:
          'Draft a customer support email replying to a frustrated customer whose order is delayed by 5 days. My audience is a paying customer expecting reliable delivery. Use an empathetic, calm, and accountable tone. Include an apology, an explanation placeholder, a revised delivery window, and a clear next step.',
        sampleOutput:
          'Subject: Update on Your Order [Order #] — Revised Delivery Window\n\nHi [Customer Name],\n\nThank you for reaching out, and I sincerely apologize for the 5-day delay on your order [Order #]. I completely understand how frustrating it is to wait longer than expected.\n\nOur carrier experienced a transit delay, and your package is now scheduled to arrive between [Date 1] and [Date 2]. You can follow live updates here: [Tracking Link]. Please reply directly if you would like us to explore an alternative option.\n\nBest regards,\n[Agent Name]',
        elementsIncluded: {
          communicationType: 'Customer Support Reply',
          audience: 'Frustrated Customer',
          purpose: 'Respond to complaint and restore confidence',
          tone: 'Empathetic, calm, accountable',
          outputRequirements: 'Apology, revised delivery window, tracking/next step',
        },
      },
      advancedPrompt: {
        prompt: `Role: You are a senior customer experience specialist skilled in de-escalating delivery complaints while protecting brand trust.

Context: A customer ordered a gift item that is now 5 days behind schedule due to a regional carrier bottleneck. The customer sent a frustrated message asking where their package is.

Task: Write a warm, accountable customer support email response that validates their frustration, shares the updated delivery timeline, and provides clear resolution choices.

Constraints:
- Do not blame the customer or use defensive phrases like "As stated in our policy" or "Delays happen".
- Keep paragraphs short (2-3 sentences max) for easy scanning.
- Use placeholders ([Customer Name], [Order ID], [Updated Date]) — never invent tracking numbers or unapproved refunds.
- End with a direct human point of contact.

Examples of tone:
- Empathetic validation: "Waiting past your expected delivery date is understandably frustrating, especially when you are counting on timely arrival."

Output Format: Subject line, Scannable Email Body, and an internal agent note suggesting what to verify before sending.`,
        sampleOutput:
          'Subject: Priority Update on Order [Order ID] & Next Steps\n\nHi [Customer Name],\n\nWaiting past your expected delivery date is understandably frustrating, and I am truly sorry that your order [Order ID] has been delayed by five days.\n\nThe shipment encountered a regional carrier bottleneck and is now projected for delivery by [Updated Date]. You can monitor movement directly via [Tracking Link], and I have flagged your order for priority monitoring on our end.\n\nIf [Updated Date] no longer works for your plans, please reply to this email and I will personally walk through available options with you.\n\nWarm regards,\n[Agent Name]\nCustomer Experience Team\n\nInternal Agent Check:\n- Confirm [Updated Date] matches current carrier scan before sending.\n- Check whether goodwill shipping credit applies under current team guidelines.',
        sixElements: {
          role: 'Senior customer experience specialist skilled in complaint de-escalation',
          context: 'Gift order delayed 5 days by carrier bottleneck; customer is frustrated',
          task: 'Write a warm, accountable reply with updated timeline and resolution options',
          constraints: 'No defensive policy language, short paragraphs, placeholders only',
          examples: 'Sample empathetic validation sentence showing non-defensive phrasing',
          outputFormat: 'Subject line + Scannable Email Body + Internal Agent Verification Note',
        },
      },
      whyAdvancedIsMoreEffective: [
        'Prevents defensive customer service clichés through explicit negative Constraints.',
        'Balances empathy with actionable clarity while protecting customer privacy via placeholders.',
        'Enforces scannable paragraph structure suited to frustrated readers.',
        'Adds an internal verification note so the agent confirms real logistics data before replying.',
      ],
    },
  },
  {
    id: 'ps-investor-pitch',
    title: 'Investor Presentation Narrative Outline',
    communicationType: 'Presentation',
    audience: 'Business Partners / Investors',
    purpose: 'To present a business proposal and secure investor interest',
    tone: 'Confident, evidence-oriented, crisp, persuasive',
    outputRequirements: '8-slide outline with slide titles, key bullets, and speaker cue',
    defaultData: {
      scenarioTitle: 'Investor Presentation Narrative Outline',
      basicPrompt: {
        prompt: 'Make a pitch deck outline for investors.',
        sampleOutput:
          'Slide 1: Title\nSlide 2: Problem\nSlide 3: Solution\nSlide 4: Market\nSlide 5: Team\nSlide 6: Financials\nSlide 7: Ask',
        characteristics: [
          'Generic list of slide headings with no narrative thread or persuasive framing',
          'Gives no guidance on slide density, metrics placeholders, or investor concerns',
          'Cannot be handed directly to a presentation tool without heavy rewriting',
        ],
      },
      contextualPrompt: {
        prompt:
          'Create an 8-slide investor presentation outline for a B2B SaaS productivity startup pitching angel investors. The purpose is to persuade investors of market traction and product differentiation. Use a confident, concise tone and include slide titles with 3 bullet points per slide.',
        sampleOutput:
          'Slide 1: Company & Vision — [Product Name]: AI workflow clarity for mid-sized teams.\nSlide 2: The Problem — Teams waste hours choosing tools and rewriting prompts...\nSlide 3: Our Solution — Unified recommendation & governance layer...\n(continued for 8 slides with 3 bullets each)',
        elementsIncluded: {
          communicationType: 'Investor Presentation Outline',
          audience: 'Angel Investors / Business Partners',
          purpose: 'Persuade investors on problem, traction, and opportunity',
          tone: 'Confident, concise, credible',
          outputRequirements: '8 slides, titles + 3 bullets per slide',
        },
      },
      advancedPrompt: {
        prompt: `Role: You are a venture pitch strategist who coaches early-stage founders on concise, credible investor storytelling.

Context: A B2B productivity startup is preparing a 10-minute seed pitch for angel investors. They have early pilot users and want to avoid hype-driven AI buzzwords.

Task: Design an 8-slide presentation blueprint that builds a logical case from customer pain to traction and funding use.

Constraints:
- Maximum 3 short bullet points per slide (under 12 words per bullet).
- Avoid hype words ("revolutionary", "disruptive", "guaranteed").
- Use bracketed placeholders for proprietary financials ([ARR], [Pilot Count], [Runway Months]) so confidential data is not exposed prematurely.
- Include one visual suggestion per slide suitable for Canva AI or PowerPoint.

Examples of slide framing:
- Weak: "Huge $100B AI market"
- Strong: "Bottom-up target: [X] mid-market teams spending [Y]/year on workflow tools"

Output Format: Numbered slides (1–8), each with Slide Title, 3 Bullet Points, Visual Suggestion, and 1-sentence Speaker Cue.`,
        sampleOutput:
          'Slide 1: [Company Name] — Decision Clarity for Enterprise AI\n• Built for teams navigating fragmented AI communication tools\n• Early traction: [Pilot Count] active pilot teams\n• Raising [Target Amount] to expand enterprise workflows\nVisual: Clean title card with product workflow schematic.\nSpeaker Cue: Anchor the room with the specific coordination problem teams face daily.\n\nSlide 2: The Cost of Unstructured AI Adoption\n• Employees guess which AI platform fits each task\n• Sensitive data risks increase without confidentiality guardrails\n• Inconsistent prompting degrades output quality across teams\nVisual: 3-column pain-point comparison graphic.\nSpeaker Cue: Frame the problem around wasted time and compliance risk, not abstract AI trends.\n\n(Slides 3–8 continue in the same structured blueprint format)',
        sixElements: {
          role: 'Venture pitch strategist coaching early-stage founders',
          context: '10-minute seed pitch with pilot traction; wants credible, hype-free narrative',
          task: 'Build an 8-slide blueprint from customer pain through traction and funding ask',
          constraints: 'Max 3 short bullets/slide, no hype buzzwords, confidential placeholders',
          examples: 'Contrasts generic market claims with bottom-up investor framing',
          outputFormat: '8 numbered slides with Title, 3 Bullets, Visual Suggestion, and Speaker Cue',
        },
      },
      whyAdvancedIsMoreEffective: [
        'Enforces slide brevity (<12 words/bullet) so slides stay readable rather than walls of text.',
        'Strips out empty buzzwords that undermine investor credibility.',
        'Protects confidential financial metrics using structured placeholders.',
        'Pairs text directly with visual layout suggestions ready for Canva AI or PowerPoint.',
      ],
    },
  },
];
