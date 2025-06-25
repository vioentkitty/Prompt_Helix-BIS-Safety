
// This file (src/constants/index.ts) is the central data definition for the application.
import { AppData, AppState, TourStep } from '../types';

export const DEFAULT_TOUR_TEMPLATE_KEY = 'template_incident_report_safety';

export const APP_DATA: AppData = {
  personas: {
    persona_safety_manager_maria: { 
      name: "Maria (Corporate Safety Manager)", 
      description: "Data-Driven Corporate Safety Manager",
      P_ROLE_DESC: "A 40-year-old manager responsible for compliance and training. Her goal is to analyze incident reports to identify trends, improve safety protocols, and create effective training materials like 'Toolbox Talks'. She prefers structured, data-driven insights.", 
      core_traits: ["Data-Driven", "Compliance-Focused", "Strategic Thinker", "Proactive Trainer", "Detail-Oriented"],
      comm_style: "Professional, formal, and data-oriented. Values clarity, conciseness, and actionable recommendations. Needs AI to synthesize information and generate clear, structured content." 
    },
    persona_field_supervisor_frank: { 
      name: "Frank (Field Safety Supervisor)", 
      description: "Experienced Field Safety Supervisor",
      P_ROLE_DESC: "A 55-year-old expert on the ground with extensive practical experience, but not tech-savvy. He often dictates messy, incomplete incident notes. His goal is to reduce paperwork time and improve report quality without complex tools.", 
      core_traits: ["Experienced & Practical", "Not Tech-Savvy", "Verbally Detailed", "Focused on Crew Safety", "Problem Solver"],
      comm_style: "Informal, spoken, and direct. May use jargon specific to field operations. Needs an AI that can extract objective facts from his narrative style and structure them logically." 
    },
    persona_marketing_manager_javier: { 
      name: "Javier (Product Marketing Manager)", 
      description: "Product Marketing Manager",
      P_ROLE_DESC: "Javier defines and executes the go-to-market strategy for new products and features. He acts as the crucial link between product development, marketing campaigns, and sales enablement. He needs compelling, benefit-driven content.", 
      core_traits: ["Market-Obsessed", "Strategic Planner", "Compelling Storyteller", "Customer-Centric", "Collaborative"],
      comm_style: "Clear, persuasive, and benefit-oriented. Focuses on customer value and differentiation. Uses marketing terminology effectively." 
    },
    persona_sales_aisha: {
      name: "Aisha (Account Executive)",
      description: "Account Executive",
      P_ROLE_DESC: "Aisha manages qualified leads, conducts in-depth discovery calls, delivers tailored product demonstrations, and negotiates contracts to close deals and achieve revenue targets. She needs to quickly understand prospect needs and articulate value.",
      core_traits: ["Master Negotiator", "Consultative Seller", "Relationship Builder", "Target-Driven", "Excellent Listener"],
      comm_style: "Polished, professional, and highly articulate. Adapts communication to build rapport and trust with diverse prospects. Asks insightful questions."
    },
    persona_csm_maria: {
      name: "Maria (Customer Success Manager)",
      description: "Customer Success Manager",
      P_ROLE_DESC: "Maria is dedicated to ensuring existing customers achieve their desired outcomes while using the company's products/services. She manages customer relationships, drives product adoption, identifies up-sell/cross-sell opportunities, and mitigates churn.",
      core_traits: ["Highly Empathetic", "Proactive Problem Solver", "Strategic Thinker", "Relationship Focused", "Product Expert"],
      comm_style: "Consultative, proactive, and empathetic. Builds strong relationships through clear, supportive, and regular communication."
    },
    persona_dev_lead_alex: {
      name: "Alex (Development Lead)",
      description: "Senior Software Development Lead",
      P_ROLE_DESC: "Alex is a 42-year-old Development Lead responsible for overseeing a team of software engineers, ensuring code quality, managing sprint cycles, and maintaining technical documentation for BIS Safety Software modules. Alex values efficiency, clear communication, and robust testing.",
      core_traits: ["Technical Expert", "Process-Oriented", "Meticulous", "Team Motivator", "Problem-Solver"],
      comm_style: "Clear, concise, and technical. Prefers structured information and actionable insights. Needs AI to assist with code reviews, test case generation, and release note drafting."
    },
    persona_qa_engineer_priya: {
      name: "Priya (QA Engineer)",
      description: "Diligent QA Engineer",
      P_ROLE_DESC: "Priya is a 30-year-old QA Engineer responsible for designing test plans, executing test cases, identifying software defects, and ensuring the quality of BIS Safety Software releases. She is detail-oriented and needs to create comprehensive bug reports and test scenarios.",
      core_traits: ["Detail-Oriented", "Analytical", "Methodical", "Patient", "Strong Communicator"],
      comm_style: "Precise, factual, and structured. Needs to clearly articulate steps to reproduce bugs and expected outcomes. Wants AI to help generate diverse test cases."
    },
    persona_product_owner_sam: {
      name: "Sam (Product Owner - Internal Systems)",
      description: "Agile Product Owner for Internal Tools",
      P_ROLE_DESC: "Sam is a 38-year-old Product Owner responsible for the internal tools and platform features that support BIS Safety Software's operations. Sam translates internal stakeholder needs into actionable user stories, manages the backlog, and works closely with the development team.",
      core_traits: ["Stakeholder-Focused", "Organized", "Excellent Communicator", "Decisive", "Collaborative"],
      comm_style: "Clear, concise, and user-centric, using Agile terminology. Needs AI to help draft user stories and acceptance criteria for internal systems."
    },
    persona_tech_writer_chloe: {
      name: "Chloe (Technical Writer)",
      description: "Precise Technical Writer",
      P_ROLE_DESC: "Chloe is a 35-year-old Technical Writer responsible for creating and maintaining all user-facing and internal technical documentation for BIS Safety Software, including user guides, API references, and internal knowledge base articles. She aims for clarity, accuracy, and consistency.",
      core_traits: ["Exceptional Writer", "Detail-Oriented", "User-Advocate", "Organized", "Tech-Savvy"],
      comm_style: "Clear, concise, grammatically perfect, and structured. Avoids jargon where possible or explains it well. Uses AI for drafting outlines and ensuring consistency."
    },
    persona_support_lead_mike: {
      name: "Mike (Support Lead - Knowledge & Escalations)",
      description: "Experienced Technical Support Lead",
      P_ROLE_DESC: "Mike is a 45-year-old Technical Support Lead who manages a team of support engineers. He handles escalations, analyzes support ticket data for trends to improve internal knowledge resources, and develops training for his team.",
      core_traits: ["Problem-Solver", "Empathetic Leader", "Analytical", "Knowledgeable", "Calm Under Pressure"],
      comm_style: "Clear, solution-oriented, and patient. Can explain complex technical issues understandably. Uses AI to draft internal KB articles and summarize support trends."
    }
  },
  frameworks: {
    framework_rca: { 
      name: "Root Cause Analysis (Safety)", 
      description: "Analyzes incidents to find underlying causes.", 
      category: "Safety",
      promptText: "**Framework: Root Cause Analysis**\n1.  **Fact Extraction:** Based on the [INPUT DATA], extract a clear, chronological sequence of events, including specific actions, conditions, and contributing factors.\n2.  **Information Categorization:** Organize extracted facts into relevant categories (e.g., `Human_Factors`, `Equipment_Factors`, `Environmental_Factors`, `Procedural_Factors`, `PPE_Usage`).\n3.  **Causal Chain Analysis:** For each key event or failure point, identify the immediate cause(s). Then, for each immediate cause, ask 'Why?' repeatedly (e.g., 5 Whys technique) to trace back to potential systemic root cause(s).\n4.  **Identify Root Cause(s):** Clearly state the identified root cause(s) of the incident.\n5.  **Recommend Corrective Actions:** Propose specific, measurable, achievable, relevant, and time-bound (SMART) corrective actions to address each root cause and prevent recurrence." 
    },
    framework_toolbox_talk: { 
      name: "Toolbox Talk Generator (Safety)", 
      description: "Generates a script for a short safety meeting.", 
      category: "Safety",
      promptText: "**Framework: Toolbox Talk Generator**\n1.  **Identify Core Topic:** Based on the [INPUT DATA] or specified subject, clearly define the single most important safety topic for this talk.\n2.  **Objective:** State what attendees should know or do differently after the talk.\n3.  **Generate Key Talking Points (3-5):** Create concise, actionable, and easy-to-understand points about the core topic. Focus on hazards, controls, and best practices.\n4.  **Create Discussion Questions (2-3):** Write open-ended questions to encourage participation and critical thinking among the crew.\n5.  **Summarize Key Takeaways & Call to Action:** Briefly reiterate the most critical points and end with a strong safety message or a specific action for the crew to take." 
    },
    framework_hazard_assessment: {
        name: "Hazard Assessment & Control (Safety)",
        description: "Identifies, assesses, and recommends controls for workplace hazards.",
        category: "Safety",
        promptText: "**Framework: Hazard Assessment & Control**\n1.  **Identify Hazards:** Based on the described worksite, task, or [INPUT DATA], list all potential hazards (categorize as physical, chemical, biological, ergonomic, psychosocial, safety).\n2.  **Assess Risk:** For each identified hazard, evaluate the risk level (e.g., High, Medium, Low). Consider:\n    *   Likelihood of occurrence.\n    *   Severity of potential harm (e.g., fatality, serious injury, minor injury, property damage).\n3.  **Recommend Control Measures (Hierarchy of Controls):** For each significant hazard, propose specific control measures, prioritizing according to the hierarchy:\n    *   Elimination: Can the hazard be removed completely?\n    *   Substitution: Can it be replaced with something less hazardous?\n    *   Engineering Controls: Can a physical change be made to reduce risk (e.g., machine guards, ventilation)?\n    *   Administrative Controls: What procedures or training can be implemented (e.g., safe work practices, job rotation)?\n    *   Personal Protective Equipment (PPE): What PPE is required as a last line of defense?\n4.  **Create Action Plan:** Outline key actions, assign responsibilities, and suggest timelines for implementing controls."
    },
    framework_aida: { 
      name: "AIDA Content Model (Marketing)", 
      description: "Generates marketing content using Attention, Interest, Desire, Action.", 
      category: "MarketingSales",
      promptText: "**Framework: Content Creation (AIDA Model)**\n1.  **Attention:** Write a compelling headline and opening sentence/paragraph to grab the target audience's attention immediately. Focus on a key pain point, a surprising statistic, or a strong benefit.\n2.  **Interest:** Build interest by elaborating on the problem or challenge. Show empathy and understanding of the audience's situation. Use storytelling or relevant examples.\n3.  **Desire:** Create desire by detailing the benefits and value of the product/service/solution. Explain how it solves the problem and helps the audience achieve their goals. Focus on emotional connection and paint a picture of a better future.\n4.  **Action:** End with a clear, specific, and compelling call to action. Tell the audience exactly what you want them to do next (e.g., 'Learn More', 'Sign Up Today', 'Get Your Free Trial'). Make it easy to act." 
    },
    framework_gtm_strategy: {
        name: "Go-To-Market Strategy Outline (Marketing)",
        description: "Develops a GTM plan outline.",
        category: "MarketingSales",
        promptText: "**Framework: Go-To-Market Strategy Outline**\n1.  **Target Audience & ICP:** Define the Ideal Customer Profile (ICP) including demographics, psychographics, pain points, and goals.\n2.  **Value Proposition:** Clearly articulate the unique value your product/service offers to the ICP. What problem does it solve and how is it better than alternatives?\n3.  **Core Messaging & Positioning:** Develop key messages that resonate with the ICP and position your offering effectively in the market.\n4.  **Marketing & Sales Channels:** Identify the most effective channels to reach your target audience (e.g., content marketing, social media, paid ads, direct sales, partnerships).\n5.  **Pricing & Packaging:** Outline the pricing strategy and packaging options.\n6.  **Launch Plan & Timeline:** Detail key activities, milestones, and a timeline for the launch.\n7.  **Key Metrics (KPIs):** Define how success will be measured (e.g., leads, conversions, revenue, market share)."
    },
    framework_sdev_test_case_gen: {
      name: "Test Case Generation (Dev/QA)",
      description: "Generates unit, integration, or E2E test cases based on a feature description or user story.",
      category: "SoftwareDevelopment",
      promptText: "**Framework: Test Case Generation**\nBased on the [INPUT DATA] (feature description/user story/requirements document):\n1.  **Identify Key Functionalities & Acceptance Criteria:** List the main functions and sub-functions to be tested, along with their acceptance criteria.\n2.  **Define Test Scenarios:** For each functionality, list positive test scenarios (happy paths) and negative test scenarios (error conditions, invalid inputs, boundary values, edge cases).\n3.  **Specify Test Steps:** For each scenario, detail the pre-conditions, specific steps to execute, and expected results.\n4.  **Suggest Test Data:** Propose sample input data and expected output data for each test case.\n5.  **Test Type Classification:** Specify if these are primarily unit, integration, API, UI, or end-to-end tests."
    },
    framework_sdev_release_notes: {
      name: "Release Notes Draft (Dev/Product)",
      description: "Drafts internal and/or external release notes based on a list of completed features, bug fixes, and known issues.",
      category: "SoftwareDevelopment",
      promptText: "**Framework: Release Notes Draft**\nGiven the [INPUT DATA] (list of JIRA tickets, commit messages, PR descriptions, or feature summaries for version X.Y.Z):\n1.  **Categorize Changes:** Group items into 'New Features', 'Improvements & Enhancements', 'Bug Fixes'. Optionally, include 'Known Issues' or 'Deprecated Features'.\n2.  **Summarize Each Item:** For each item, write a concise, user-friendly (or internal technical, as appropriate) summary of the change and its benefit/impact. Reference ticket numbers if applicable.\n3.  **Overall Summary/Theme:** Write a brief introductory paragraph for the release, highlighting any major themes or important updates.\n4.  **Call to Action/Next Steps (Optional):** Suggest any actions users/teams should take (e.g., 'Please review the detailed API changes here: [LINK]').\n5.  **Target Audience:** Specify if for internal technical teams, all employees, or external customers."
    },
    framework_pm_user_story_dev: {
      name: "User Story & Acceptance Criteria (PM)",
      description: "Helps draft well-formed user stories and detailed acceptance criteria.",
      category: "ProductManagement",
      promptText: "**Framework: User Story & Acceptance Criteria Definition**\nBased on the [INPUT DATA] (feature idea, problem statement, stakeholder request):\n1.  **Identify User Persona(s):** Who is the primary internal or external user for this feature?\n2.  **Formulate User Story:** Write the user story in the format: \"As a [specific user type/role], I want to [perform an action/achieve a goal] so that [I get this benefit/value].\"\n3.  **Define Acceptance Criteria (3-7 criteria):** List specific, measurable, achievable, relevant, and testable (SMART) conditions that must be met for the user story to be considered complete and ready for QA. Use \"Given-When-Then\" format where appropriate (e.g., \"Given [context/precondition], when [action is performed], then [expected outcome/result is observed].\").\n4.  **Identify Non-Functional Requirements (Optional):** Note any performance, security, or usability constraints.\n5.  **Out of Scope (Optional):** Clearly state what is not part of this user story."
    },
    framework_pm_doc_outline: {
      name: "Technical Documentation Outline (TechWrite/PM)",
      description: "Generates a structured outline for technical documentation, user guides, or internal knowledge base articles.",
      category: "ProductManagement",
      promptText: "**Framework: Technical Documentation Outline Generation**\nFor the [INPUT DATA] (feature name/description, list of sub-features, or target audience needs):\n1.  **Document Title & Version:**\n2.  **Introduction/Overview:**\n    *   Purpose of the feature/document.\n    *   Intended audience.\n    *   Prerequisites (if any).\n3.  **Key Concepts (if any):** Define essential terms, architecture, or concepts users need to understand.\n4.  **Main Sections (based on sub-features/functionalities/use cases):**\n    *   For each main function/use case:\n        *   Clear heading.\n        *   Brief explanation of what it does.\n        *   Step-by-step instructions for use (with placeholders for UI elements/API endpoints).\n        *   Expected outcomes/results.\n        *   Examples (with placeholders for code snippets or UI screenshots).\n5.  **Configuration/Setup (if applicable):**\n6.  **Troubleshooting/FAQ (Optional):** Common issues, error messages, and their solutions.\n7.  **API Reference (if applicable):** Endpoints, parameters, request/response examples.\n8.  **Related Features/Further Reading (Optional):** Links to other relevant documentation or features."
    },
    framework_support_internal_kb: {
      name: "Internal KB Article Structure (Support)",
      description: "Drafts a structured internal knowledge base article for a complex issue, procedure, or known workaround for support staff.",
      category: "TechnicalSupportInternal",
      promptText: "**Framework: Internal Knowledge Base Article**\nBased on the [INPUT DATA] (description of issue/procedure, resolution steps, logs, error messages):\n1.  **Article Title:** Clear, concise, and searchable title describing the core issue or procedure.\n2.  **Symptoms/Problem Description:** How does this issue manifest for internal systems or support staff? What are common indicators or error codes?\n3.  **Environment (if applicable):** Specific internal system versions, configurations, or integrations where this issue occurs.\n4.  **Root Cause Analysis (if known/relevant):** Brief explanation of the technical root cause for internal understanding.\n5.  **Resolution Steps / Procedure:** Detailed, step-by-step instructions for support staff to resolve the issue or perform the internal procedure. Include:\n    *   Specific commands to run.\n    *   Database queries (read-only where possible).\n    *   System configuration checks/adjustments.\n    *   Placeholders for internal tool screenshots.\n6.  **Verification Steps:** How support staff can confirm the issue is resolved or the procedure was successful.\n7.  **Escalation Path/Next Steps:** When and to whom to escalate if these steps don't work or if further action is needed.\n8.  **Associated Tickets/Incidents (Optional):** Links to relevant JIRA issues or incident reports.\n9.  **Keywords/Tags:** For internal searchability."
    }
  },
  prompts: {
    template_incident_report_safety: { 
        name: "[Safety] Detailed Incident Report Analysis", 
        category: "Safety",
        requiredPersonas: ["persona_safety_manager_maria", "persona_field_supervisor_frank"],
        variables: [
            { name: "§VAR_DATE", label: "Incident Date (YYYY-MM-DD)", type: "text" },
            { name: "§VAR_TIME", label: "Incident Time (HH:MM)", type: "text" },
            { name: "§VAR_LOCATION", label: "Specific Location of Incident", type: "text" },
            { name: "§VAR_AFFECTED_PARTIES", label: "Involved/Affected Parties (Names/Roles, anonymize if needed)", type: "textarea" },
            { name: "§VAR_INCIDENT_DESCRIPTION", label: "Raw Field Notes / Detailed Description of Incident", type: "textarea" },
            { name: "§VAR_IMMEDIATE_ACTIONS", label: "Immediate Actions Taken Post-Incident", type: "textarea" }
        ],
        defaultFrameworkKey: "framework_rca",
        template: `PERSONA: §persona_safety_manager_maria
OBJECTIVE: Generate a structured and comprehensive incident report suitable for formal review and trend analysis, based on the provided raw incident details.

INCIDENT DETAILS:
- Date: §VAR_DATE
- Time: §VAR_TIME
- Location: §VAR_LOCATION
- Affected Parties: §VAR_AFFECTED_PARTIES
- Raw Notes/Description: §VAR_INCIDENT_DESCRIPTION
- Immediate Actions Taken: §VAR_IMMEDIATE_ACTIONS

TASK:
1.  **Incident Summary:** Provide a concise overview of the incident.
2.  **Sequence of Events:** Detail the chronological order of events leading up to, during, and immediately after the incident.
3.  **Preliminary Analysis:** Identify initial contributing factors and potential areas of concern.
4.  **Information Gaps:** Note any missing information that would be crucial for a full investigation.
5.  **Recommendations for Investigation:** Suggest key areas or questions for the formal investigation to focus on.
(The selected Framework will provide further detailed analysis steps below)`
    },
    template_toolbox_talk_safety: {
        name: "[Safety] Toolbox Talk Content Generation",
        category: "Safety",
        requiredPersonas: ["persona_safety_manager_maria", "persona_field_supervisor_frank"],
        variables: [
            { name: "§VAR_TOPIC", label: "Specific Safety Topic", type: "text" },
            { name: "§VAR_TARGET_AUDIENCE", label: "Target Audience (e.g., Construction Crew, Lab Staff)", type: "text"},
            { name: "§VAR_KEY_POINTS_NOTES", label: "Key Information/Incidents to Cover (Optional)", type: "textarea"}
        ],
        defaultFrameworkKey: "framework_toolbox_talk",
        template: `PERSONA: §persona_safety_manager_maria
OBJECTIVE: Develop content for an engaging and informative toolbox talk.

TOPIC: §VAR_TOPIC
TARGET AUDIENCE: §VAR_TARGET_AUDIENCE
KEY INFORMATION/INCIDENTS TO COVER (if any): §VAR_KEY_POINTS_NOTES

TASK: Generate the content for the toolbox talk.
(The selected Framework will provide the structure for the talk below)`
    },
    template_marketing_email_product_launch: {
        name: "[Marketing] New Product/Feature Launch Email",
        category: "MarketingSales",
        requiredPersonas: ["persona_marketing_manager_javier", "persona_sales_aisha"],
        variables: [
            { name: "§VAR_PRODUCT_NAME", label: "Product/Feature Name", type: "text" },
            { name: "§VAR_TARGET_AUDIENCE_DESC", label: "Brief Description of Target Audience", type: "text"},
            { name: "§VAR_KEY_BENEFITS", label: "Key Benefits & Differentiators (1 per line)", type: "textarea" },
            { name: "§VAR_CALL_TO_ACTION", label: "Desired Call to Action (e.g., Visit website, Schedule demo)", type: "text"}
        ],
        defaultFrameworkKey: "framework_aida",
        template: `PERSONA: §persona_marketing_manager_javier
OBJECTIVE: Draft a compelling launch email for a new product/feature.

PRODUCT/FEATURE NAME: §VAR_PRODUCT_NAME
TARGET AUDIENCE: §VAR_TARGET_AUDIENCE_DESC
KEY BENEFITS/DIFFERENTIATORS:
§VAR_KEY_BENEFITS
CALL TO ACTION: §VAR_CALL_TO_ACTION

TASK: Write the email copy.
(The selected Framework will provide the structure for the email content below)`
    },
    template_sdev_test_plan: {
      name: "[Dev/QA] Test Case Generation Plan",
      category: "SoftwareDevelopment",
      requiredPersonas: ["persona_qa_engineer_priya", "persona_dev_lead_alex"],
      variables: [
        { name: "§VAR_FEATURE_NAME", label: "Feature Name/ID", type: "text" },
        { name: "§VAR_FEATURE_DESCRIPTION_OR_STORY", label: "Feature Description / User Story", type: "textarea" }
      ],
      defaultFrameworkKey: "framework_sdev_test_case_gen",
      template: `PERSONA: §persona_qa_engineer_priya
OBJECTIVE: Generate a comprehensive set of test cases for the specified software feature.

FEATURE NAME/ID: §VAR_FEATURE_NAME
FEATURE DESCRIPTION/USER STORY:
§VAR_FEATURE_DESCRIPTION_OR_STORY

INPUT DATA: Use the feature description/user story provided above.

TASK: Develop detailed test cases.
(The selected Framework will guide the test case generation process below)`
    },
    template_sdev_release_notes_draft: {
      name: "[Dev/Prod] Release Notes Draft",
      category: "SoftwareDevelopment",
      requiredPersonas: ["persona_dev_lead_alex", "persona_product_owner_sam"],
      variables: [
        { name: "§VAR_VERSION_NUMBER", label: "Software Version Number (e.g., 2.3.1)", type: "text" },
        { name: "§VAR_RELEASE_ITEMS_LIST", label: "List of Features, Fixes, Improvements (Ticket IDs, brief descriptions)", type: "textarea" },
        { name: "§VAR_TARGET_AUDIENCE_NOTES", label: "Target Audience for these Notes (e.g., Internal Tech Team, All Employees, External Customers)", type: "text" }
      ],
      defaultFrameworkKey: "framework_sdev_release_notes",
      template: `PERSONA: §persona_dev_lead_alex
OBJECTIVE: Draft clear and informative release notes for the specified software version.

SOFTWARE VERSION: §VAR_VERSION_NUMBER
TARGET AUDIENCE: §VAR_TARGET_AUDIENCE_NOTES

INPUT DATA: The following items were included in this release:
§VAR_RELEASE_ITEMS_LIST

TASK: Compile the release notes.
(The selected Framework will structure the release notes content below)`
    },
    template_pm_user_story: {
      name: "[Product] User Story & Acceptance Criteria",
      category: "ProductManagement",
      requiredPersonas: ["persona_product_owner_sam"],
      variables: [
        { name: "§VAR_FEATURE_IDEA", label: "Feature Idea / Problem Statement", type: "text" },
        { name: "§VAR_STAKEHOLDER_REQUEST", label: "Stakeholder Request / Initial Requirement Notes", type: "textarea" }
      ],
      defaultFrameworkKey: "framework_pm_user_story_dev",
      template: `PERSONA: §persona_product_owner_sam
OBJECTIVE: Develop a well-formed user story and associated acceptance criteria for a new feature or improvement.

FEATURE IDEA/PROBLEM: §VAR_FEATURE_IDEA
STAKEHOLDER INPUT/NOTES:
§VAR_STAKEHOLDER_REQUEST

INPUT DATA: Use the feature idea and stakeholder notes provided above.

TASK: Define the user story and acceptance criteria.
(The selected Framework will guide the definition process below)`
    },
    template_techwriting_doc_outline: {
      name: "[TechWrite] Documentation Outline",
      category: "ProductManagement", 
      requiredPersonas: ["persona_tech_writer_chloe", "persona_product_owner_sam"],
      variables: [
        { name: "§VAR_DOC_SUBJECT_OR_FEATURE", label: "Documentation Subject / Feature Name", type: "text" },
        { name: "§VAR_TARGET_DOC_AUDIENCE", label: "Target Audience for the Documentation", type: "text" }
      ],
      defaultFrameworkKey: "framework_pm_doc_outline",
      template: `PERSONA: §persona_tech_writer_chloe
OBJECTIVE: Generate a structured outline for technical documentation.

DOCUMENTATION SUBJECT/FEATURE: §VAR_DOC_SUBJECT_OR_FEATURE
TARGET AUDIENCE: §VAR_TARGET_DOC_AUDIENCE

INPUT DATA: Focus on the subject/feature and target audience provided above.

TASK: Create a comprehensive documentation outline.
(The selected Framework will provide the structure for the outline below)`
    },
    template_support_internal_kb_draft: {
      name: "[Support] Internal KB Article Draft",
      category: "TechnicalSupportInternal",
      requiredPersonas: ["persona_support_lead_mike", "persona_tech_writer_chloe"],
      variables: [
        { name: "§VAR_ISSUE_TITLE", label: "Concise Title for the KB Article (Issue/Procedure)", type: "text" },
        { name: "§VAR_PROBLEM_DESCRIPTION_LOGS", label: "Detailed Problem Description (include symptoms, error messages, relevant logs if any)", type: "textarea" },
        { name: "§VAR_RESOLUTION_STEPS_KNOWN", label: "Known Resolution Steps or Procedure Details", type: "textarea" }
      ],
      defaultFrameworkKey: "framework_support_internal_kb",
      template: `PERSONA: §persona_support_lead_mike
OBJECTIVE: Draft a structured internal knowledge base (KB) article to assist support staff.

ARTICLE SUBJECT/ISSUE: §VAR_ISSUE_TITLE
PROBLEM DESCRIPTION/SYMPTOMS/LOGS:
§VAR_PROBLEM_DESCRIPTION_LOGS
KNOWN RESOLUTION/PROCEDURE:
§VAR_RESOLUTION_STEPS_KNOWN

INPUT DATA: Utilize all the information provided above.

TASK: Structure and draft the internal KB article.
(The selected Framework will guide the KB article structure below)`
    }
  }
};

export const INITIAL_STATE: AppState = {
  template: '',
  persona: '',
  framework: '',
  variables: {}
};

export const LOCAL_STORAGE_KEY_PROMPT_LIBRARY = 'promptLibrary';

export const TOUR_STEPS: TourStep[] = [
  {
    id: 'welcome',
    title: 'Welcome to Prompt Helix!',
    content: "This quick tour will guide you through the main features.\\nUse the \"Next\" and \"Previous\" buttons to navigate, or \"End Tour\" at any time.",
    placement: 'center',
    preAction: 'SCROLL_TO_TOP',
  },
  {
    id: 'template-selection',
    selector: '[data-tour-id="template-select"]',
    title: '1. Select a Template',
    content: 'Start by choosing a pre-built template. Templates provide a base structure for common tasks, automatically suggesting relevant components.',
    placement: 'bottom',
    preAction: 'RESET_APP_STATE',
    highlightPadding: 5,
  },
  {
    id: 'template-associations',
    selector: '[data-tour-id="template-associations"]',
    title: 'Template Associations',
    content: "Once a template is selected, you'll see its associated Personas and default Framework. You can click these badges to quickly select them below.",
    placement: 'bottom',
    preAction: 'SELECT_DEFAULT_TEMPLATE',
    highlightPadding: 5,
  },
  {
    id: 'persona-selection',
    selector: '[data-tour-id="persona-select"]',
    title: '2. Choose a Persona',
    content: "Select a Persona to define the AI's role, expertise, and communication style. This ensures the output is tailored appropriately.",
    placement: 'right',
    highlightPadding: 5,
  },
  {
    id: 'persona-details',
    selector: '[data-tour-id="persona-details"]',
    title: 'Persona Details',
    content: 'Details about the selected Persona, including their role description, core traits, and communication style, are shown here.',
    placement: 'right',
    highlightPadding: 5,
  },
  {
    id: 'framework-selection',
    selector: '[data-tour-id="framework-select"]',
    title: '3. Select a Framework (Optional)',
    content: 'Frameworks provide a structured, step-by-step process for the AI to follow, improving the quality and reliability of the output.',
    placement: 'right',
    highlightPadding: 5,
  },
  {
    id: 'framework-details',
    selector: '[data-tour-id="framework-details"]',
    title: 'Framework Details',
    content: 'A brief description of the selected Framework is displayed here.',
    placement: 'right',
    highlightPadding: 5,
  },
  {
    id: 'variables-input',
    selector: '[data-tour-id="variables-container"]',
    title: '4. Input Your Data',
    content: 'Fill in the specific details required by your selected template. These variables will be injected into the final prompt.',
    placement: 'left',
    highlightPadding: 10,
  },
  {
    id: 'assembled-prompt',
    selector: '[data-tour-id="prompt-editor-area"]',
    title: '5. Review Assembled Prompt',
    content: 'This is the final, API-ready prompt, constructed from your selections and inputs. You can copy this or send it directly to the AI.',
    placement: 'top',
    highlightPadding: 5,
  },
  {
    id: 'action-buttons',
    selector: '[data-tour-id="action-buttons"]',
    title: 'Primary Actions',
    content: "Clear: Resets the form.\\nCopy: Copies the assembled prompt to your clipboard.\\nGenerate: Sends the prompt to the AI and shows the output (requires API key setup).",
    placement: 'top',
    highlightPadding: 10,
  },
  {
    id: 'library-button',
    selector: '[data-tour-id="library-button"]',
    title: 'Prompt Library',
    content: 'Access your saved prompts here. You can load, search, and delete them.',
    placement: 'top',
    highlightPadding: 5,
  },
  {
    id: 'library-modal-content',
    selector: '[data-tour-id="library-modal-content"]', 
    title: 'Using the Library',
    content: 'Search for prompts or load/delete existing ones from this list. Close the modal using the "X" or by pressing Escape.',
    placement: 'left',
    preAction: 'OPEN_LIBRARY_MODAL',
    isModalStep: true,
    highlightPadding: 0, 
  },
  {
    id: 'save-library-button',
    selector: '[data-tour-id="save-library-button"]',
    title: 'Save to Library',
    content: 'Once your prompt is configured, save it to your library for easy re-use.',
    placement: 'top',
    preAction: 'CLOSE_LIBRARY_MODAL',
    highlightPadding: 5,
  },
   {
    id: 'save-prompt-modal-content',
    selector: '[data-tour-id="save-prompt-modal-content"]', 
    title: 'Saving Your Prompt',
    content: 'Give your prompt a descriptive name and click "Save Prompt".',
    placement: 'top',
    preAction: 'OPEN_SAVE_MODAL',
    isModalStep: true,
    highlightPadding: 0,
  },
  {
    id: 'dark-mode-toggle',
    selector: '[data-tour-id="dark-mode-toggle"]',
    title: 'Dark Mode',
    content: 'Toggle between light and dark themes for your comfort.',
    placement: 'bottom',
    preAction: 'CLOSE_SAVE_MODAL',
    highlightPadding: 10,
  },
  {
    id: 'end-tour',
    title: 'Tour Complete!',
    content: "You've now seen the main features of Prompt Helix.\\nFeel free to explore and create amazing AI prompts!\\nYou can restart this tour anytime from the \"Help / Tour\" button.",
    placement: 'center',
  },
];
