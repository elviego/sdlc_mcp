import { Tool } from "@modelcontextprotocol/sdk/types.js";

export const requirementsTools: Tool[] = [
  {
    name: "generate_user_story",
    description:
      "Generate a well-structured user story with acceptance criteria in Gherkin or bullet format",
    inputSchema: {
      type: "object",
      properties: {
        role: {
          type: "string",
          description: "The user role (e.g., 'admin', 'customer', 'developer')",
        },
        goal: {
          type: "string",
          description: "What the user wants to accomplish",
        },
        benefit: {
          type: "string",
          description: "The business value or reason for the feature",
        },
        context: {
          type: "string",
          description: "Additional context, constraints, or edge cases",
        },
        format: {
          type: "string",
          enum: ["gherkin", "bullet", "both"],
          description: "Format for acceptance criteria (default: gherkin)",
        },
      },
      required: ["role", "goal", "benefit"],
    },
  },
  {
    name: "generate_epic",
    description:
      "Generate an epic document with goals, scope, success metrics, and a breakdown of child stories",
    inputSchema: {
      type: "object",
      properties: {
        title: {
          type: "string",
          description: "Epic title",
        },
        business_objective: {
          type: "string",
          description: "The high-level business goal this epic addresses",
        },
        stakeholders: {
          type: "string",
          description: "Comma-separated list of stakeholders or user personas",
        },
        constraints: {
          type: "string",
          description: "Known constraints, dependencies, or out-of-scope items",
        },
        timeline: {
          type: "string",
          description: "Target timeline or sprint count (optional)",
        },
      },
      required: ["title", "business_objective"],
    },
  },
  {
    name: "generate_prd",
    description:
      "Generate a Product Requirements Document (PRD) with overview, goals, user personas, functional/non-functional requirements, and success metrics",
    inputSchema: {
      type: "object",
      properties: {
        product_name: {
          type: "string",
          description: "Name of the product or feature",
        },
        problem_statement: {
          type: "string",
          description: "The problem this product solves",
        },
        target_users: {
          type: "string",
          description: "Description of the target users",
        },
        key_features: {
          type: "string",
          description: "Comma-separated list of key features to include",
        },
        out_of_scope: {
          type: "string",
          description: "What is explicitly out of scope",
        },
        success_metrics: {
          type: "string",
          description: "KPIs or success criteria",
        },
      },
      required: ["product_name", "problem_statement", "target_users"],
    },
  },
  {
    name: "generate_meeting_agenda",
    description:
      "Generate a structured agenda for SDLC meetings: sprint planning, grooming, retrospective, or kickoff",
    inputSchema: {
      type: "object",
      properties: {
        meeting_type: {
          type: "string",
          enum: [
            "sprint_planning",
            "backlog_grooming",
            "retrospective",
            "project_kickoff",
            "design_review",
            "post_mortem",
          ],
          description: "Type of SDLC meeting",
        },
        team_size: {
          type: "number",
          description: "Number of participants",
        },
        duration_minutes: {
          type: "number",
          description: "Meeting duration in minutes",
        },
        context: {
          type: "string",
          description: "Optional context (sprint number, project name, etc.)",
        },
      },
      required: ["meeting_type", "duration_minutes"],
    },
  },
];

export function handleRequirementsTool(
  name: string,
  args: Record<string, unknown>
): string {
  switch (name) {
    case "generate_user_story":
      return generateUserStory(args);
    case "generate_epic":
      return generateEpic(args);
    case "generate_prd":
      return generatePrd(args);
    case "generate_meeting_agenda":
      return generateMeetingAgenda(args);
    default:
      throw new Error(`Unknown requirements tool: ${name}`);
  }
}

function generateUserStory(args: Record<string, unknown>): string {
  const role = args.role as string;
  const goal = args.goal as string;
  const benefit = args.benefit as string;
  const context = args.context as string | undefined;
  const format = (args.format as string) || "gherkin";

  let output = `# User Story\n\n`;
  output += `**As a** ${role},\n`;
  output += `**I want to** ${goal},\n`;
  output += `**So that** ${benefit}.\n\n`;

  if (context) {
    output += `## Context & Constraints\n${context}\n\n`;
  }

  if (format === "gherkin" || format === "both") {
    output += `## Acceptance Criteria (Gherkin)\n\n`;
    output += `\`\`\`gherkin\n`;
    output += `Feature: ${goal}\n\n`;
    output += `  Scenario: Happy path - ${role} successfully ${goal}\n`;
    output += `    Given the ${role} is logged in and on the relevant page\n`;
    output += `    When the ${role} performs the action to ${goal}\n`;
    output += `    Then the system should complete the request successfully\n`;
    output += `    And the ${role} should see a success confirmation\n\n`;
    output += `  Scenario: Validation - missing or invalid input\n`;
    output += `    Given the ${role} is on the relevant page\n`;
    output += `    When the ${role} submits without required fields\n`;
    output += `    Then the system should display appropriate validation errors\n`;
    output += `    And no changes should be persisted\n\n`;
    output += `  Scenario: Error handling - system or permission error\n`;
    output += `    Given the ${role} attempts to ${goal}\n`;
    output += `    When an unexpected error or permission issue occurs\n`;
    output += `    Then the system should display a user-friendly error message\n`;
    output += `    And the ${role} should be guided on next steps\n`;
    output += `\`\`\`\n\n`;
  }

  if (format === "bullet" || format === "both") {
    output += `## Acceptance Criteria (Checklist)\n\n`;
    output += `- [ ] ${role} can successfully ${goal} when all required inputs are valid\n`;
    output += `- [ ] System validates input and shows errors for missing/invalid fields\n`;
    output += `- [ ] Success state is clearly communicated to the user\n`;
    output += `- [ ] Error states are handled gracefully with actionable messages\n`;
    output += `- [ ] Action is logged/audited where required\n`;
    output += `- [ ] Feature is accessible (WCAG 2.1 AA) if applicable\n`;
    output += `- [ ] Feature works across supported browsers/devices\n\n`;
  }

  output += `## Story Points Estimate\n`;
  output += `- **Complexity**: [ ] XS (1) [ ] S (2) [ ] M (3) [ ] L (5) [ ] XL (8)\n`;
  output += `- **Estimated by**: ___________\n\n`;
  output += `## Definition of Done\n`;
  output += `- [ ] Code reviewed and approved\n`;
  output += `- [ ] Unit tests written and passing\n`;
  output += `- [ ] Integration tests passing\n`;
  output += `- [ ] Product Owner sign-off\n`;
  output += `- [ ] Deployed to staging and verified\n`;

  return output;
}

function generateEpic(args: Record<string, unknown>): string {
  const title = args.title as string;
  const objective = args.business_objective as string;
  const stakeholders = args.stakeholders as string | undefined;
  const constraints = args.constraints as string | undefined;
  const timeline = args.timeline as string | undefined;

  let output = `# Epic: ${title}\n\n`;
  output += `## Business Objective\n${objective}\n\n`;

  output += `## Stakeholders\n`;
  if (stakeholders) {
    stakeholders.split(",").forEach((s) => {
      output += `- ${s.trim()}\n`;
    });
  } else {
    output += `- Product Owner\n- Engineering Lead\n- Key Users\n`;
  }
  output += `\n`;

  if (timeline) {
    output += `## Timeline\n${timeline}\n\n`;
  }

  output += `## Scope\n`;
  output += `### In Scope\n`;
  output += `- [ ] Core functionality to achieve: ${objective}\n`;
  output += `- [ ] UI/UX flows for primary personas\n`;
  output += `- [ ] API contracts and data models\n`;
  output += `- [ ] Integration with existing systems\n\n`;

  output += `### Out of Scope\n`;
  if (constraints) {
    output += `${constraints}\n\n`;
  } else {
    output += `- [ ] Define exclusions here\n\n`;
  }

  output += `## Success Metrics\n`;
  output += `| Metric | Baseline | Target | Measurement Method |\n`;
  output += `|--------|----------|--------|--------------------|\n`;
  output += `| User adoption | - | - | Analytics |\n`;
  output += `| Error rate | - | < 1% | Monitoring |\n`;
  output += `| Performance | - | < 200ms p95 | APM |\n\n`;

  output += `## Child Stories (Suggested Breakdown)\n`;
  output += `1. [ ] Story 1: Discovery & design for ${title}\n`;
  output += `2. [ ] Story 2: Core backend implementation\n`;
  output += `3. [ ] Story 3: Frontend/UI implementation\n`;
  output += `4. [ ] Story 4: Integration & API wiring\n`;
  output += `5. [ ] Story 5: Testing & QA pass\n`;
  output += `6. [ ] Story 6: Documentation & release prep\n\n`;

  output += `## Risks & Dependencies\n`;
  output += `| Risk | Probability | Impact | Mitigation |\n`;
  output += `|------|-------------|--------|------------|\n`;
  output += `| Third-party API dependency | Medium | High | Early integration testing |\n`;
  output += `| Scope creep | Medium | Medium | Weekly PO review |\n`;

  return output;
}

function generatePrd(args: Record<string, unknown>): string {
  const name = args.product_name as string;
  const problem = args.problem_statement as string;
  const users = args.target_users as string;
  const features = args.key_features as string | undefined;
  const outOfScope = args.out_of_scope as string | undefined;
  const metrics = args.success_metrics as string | undefined;

  const date = new Date().toISOString().split("T")[0];

  let output = `# Product Requirements Document\n\n`;
  output += `**Product:** ${name}\n`;
  output += `**Date:** ${date}\n`;
  output += `**Status:** Draft\n\n`;
  output += `---\n\n`;

  output += `## 1. Executive Summary\n`;
  output += `${name} addresses the following problem:\n\n> ${problem}\n\n`;

  output += `## 2. Problem Statement\n${problem}\n\n`;

  output += `## 3. Target Users & Personas\n${users}\n\n`;
  output += `| Persona | Goals | Pain Points | Technical Proficiency |\n`;
  output += `|---------|-------|-------------|----------------------|\n`;
  output += `| Primary User | [Define] | [Define] | [Low/Medium/High] |\n`;
  output += `| Secondary User | [Define] | [Define] | [Low/Medium/High] |\n\n`;

  output += `## 4. Goals & Objectives\n`;
  output += `- Solve: ${problem}\n`;
  output += `- Serve: ${users}\n`;
  output += `- Deliver measurable value by [target date]\n\n`;

  output += `## 5. Functional Requirements\n`;
  if (features) {
    features.split(",").forEach((f, i) => {
      output += `### 5.${i + 1} ${f.trim()}\n`;
      output += `- **Description:** [Detail the feature]\n`;
      output += `- **Priority:** [ ] Must Have [ ] Should Have [ ] Nice to Have\n`;
      output += `- **Acceptance Criteria:** [Define criteria]\n\n`;
    });
  } else {
    output += `### 5.1 Core Feature\n`;
    output += `- **Description:** [Detail the feature]\n`;
    output += `- **Priority:** Must Have\n`;
    output += `- **Acceptance Criteria:** [Define criteria]\n\n`;
  }

  output += `## 6. Non-Functional Requirements\n`;
  output += `| Category | Requirement | Priority |\n`;
  output += `|----------|-------------|----------|\n`;
  output += `| Performance | API response < 200ms p95 | Must Have |\n`;
  output += `| Availability | 99.9% uptime SLA | Must Have |\n`;
  output += `| Security | OWASP Top 10 compliance | Must Have |\n`;
  output += `| Scalability | Support 10x current load | Should Have |\n`;
  output += `| Accessibility | WCAG 2.1 AA | Should Have |\n\n`;

  output += `## 7. Out of Scope\n`;
  if (outOfScope) {
    output += `${outOfScope}\n\n`;
  } else {
    output += `- [Define what is explicitly excluded]\n\n`;
  }

  output += `## 8. Success Metrics\n`;
  if (metrics) {
    output += `${metrics}\n\n`;
  } else {
    output += `| Metric | Baseline | Target | Timeframe |\n`;
    output += `|--------|----------|--------|----------|\n`;
    output += `| [KPI 1] | - | - | 30 days post-launch |\n`;
    output += `| [KPI 2] | - | - | 90 days post-launch |\n\n`;
  }

  output += `## 9. Dependencies & Risks\n`;
  output += `- **Dependencies:** [List internal/external dependencies]\n`;
  output += `- **Key Risks:** [Identify top 3 risks]\n\n`;

  output += `## 10. Open Questions\n`;
  output += `- [ ] [Question 1 to resolve]\n`;
  output += `- [ ] [Question 2 to resolve]\n\n`;

  output += `---\n`;
  output += `*Document Owner: [Name] | Last Updated: ${date}*\n`;

  return output;
}

function generateMeetingAgenda(args: Record<string, unknown>): string {
  const type = args.meeting_type as string;
  const duration = args.duration_minutes as number;
  const teamSize = args.team_size as number | undefined;
  const context = args.context as string | undefined;

  const date = new Date().toISOString().split("T")[0];

  const agendas: Record<string, string> = {
    sprint_planning: generateSprintPlanningAgenda(duration, context, date),
    backlog_grooming: generateGroomingAgenda(duration, context, date),
    retrospective: generateRetroAgenda(duration, context, date),
    project_kickoff: generateKickoffAgenda(duration, context, date, teamSize),
    design_review: generateDesignReviewAgenda(duration, context, date),
    post_mortem: generatePostMortemAgenda(duration, context, date),
  };

  return agendas[type] || `Unknown meeting type: ${type}`;
}

function generateSprintPlanningAgenda(
  duration: number,
  context: string | undefined,
  date: string
): string {
  const t1 = Math.round(duration * 0.1);
  const t2 = Math.round(duration * 0.2);
  const t3 = Math.round(duration * 0.5);
  const t4 = Math.round(duration * 0.2);

  return `# Sprint Planning Agenda\n**Date:** ${date} | **Duration:** ${duration} min${context ? ` | **Context:** ${context}` : ""}\n\n` +
    `## Pre-meeting\n- [ ] PO has groomed and prioritized backlog\n- [ ] Team velocity from last sprint is available\n- [ ] Sprint goal draft is prepared\n\n` +
    `## Agenda\n\n` +
    `### 1. Sprint Review & Velocity Check (${t1} min)\n- Review previous sprint velocity\n- Confirm team capacity (PTO, holidays)\n- Calculate available story points\n\n` +
    `### 2. Sprint Goal (${t2} min)\n- PO presents proposed sprint goal\n- Team aligns on achievability\n- Sprint goal is finalized\n\n` +
    `### 3. Backlog Selection & Breakdown (${t3} min)\n- PO walks through top backlog items\n- Team discusses, asks questions, and estimates\n- Stories are committed to the sprint\n- Tasks broken down for Day 1\n\n` +
    `### 4. Wrap-up & Commitments (${t4} min)\n- Confirm sprint board is set up\n- Identify blockers and dependencies\n- Team confirms commitment\n\n` +
    `## Outputs\n- [ ] Sprint goal documented\n- [ ] Sprint board populated\n- [ ] Blockers logged\n`;
}

function generateGroomingAgenda(
  duration: number,
  context: string | undefined,
  date: string
): string {
  return `# Backlog Grooming Agenda\n**Date:** ${date} | **Duration:** ${duration} min${context ? ` | **Context:** ${context}` : ""}\n\n` +
    `## Agenda\n\n` +
    `### 1. Opening (${Math.round(duration * 0.05)} min)\n- Review agenda and objectives\n\n` +
    `### 2. Story Review (${Math.round(duration * 0.6)} min)\n- Walk through top N backlog items\n- Clarify requirements and acceptance criteria\n- Split oversized stories\n- Identify technical dependencies\n\n` +
    `### 3. Estimation (${Math.round(duration * 0.25)} min)\n- Planning poker or T-shirt sizing\n- Re-estimate previously unclear stories\n\n` +
    `### 4. Prioritization Check (${Math.round(duration * 0.1)} min)\n- Confirm backlog order with PO\n- Flag any upcoming deadline items\n\n` +
    `## Outputs\n- [ ] Top 2 sprints worth of backlog estimated\n- [ ] Stories clarified and acceptance criteria updated\n- [ ] Oversized stories split\n`;
}

function generateRetroAgenda(
  duration: number,
  context: string | undefined,
  date: string
): string {
  return `# Sprint Retrospective Agenda\n**Date:** ${date} | **Duration:** ${duration} min${context ? ` | **Context:** ${context}` : ""}\n\n` +
    `## Format: Start / Stop / Continue\n\n` +
    `### 1. Set the Stage (${Math.round(duration * 0.1)} min)\n- Retrospective prime directive\n- Remind team: safe space, blameless\n\n` +
    `### 2. Gather Data (${Math.round(duration * 0.3)} min)\n- Team writes stickies: What should we **Start** doing?\n- Team writes stickies: What should we **Stop** doing?\n- Team writes stickies: What should we **Continue** doing?\n\n` +
    `### 3. Generate Insights (${Math.round(duration * 0.3)} min)\n- Group themes\n- Dot vote on top items\n- Discuss the top voted items\n\n` +
    `### 4. Decide on Actions (${Math.round(duration * 0.2)} min)\n- Identify 2-3 concrete action items\n- Assign owner and due date to each\n\n` +
    `### 5. Close (${Math.round(duration * 0.1)} min)\n- Review action items\n- Quick team health check\n\n` +
    `## Action Items Template\n| Action | Owner | Due | Status |\n|--------|-------|-----|--------|\n| [Action] | [Name] | [Date] | Open |\n`;
}

function generateKickoffAgenda(
  duration: number,
  context: string | undefined,
  date: string,
  teamSize: number | undefined
): string {
  return `# Project Kickoff Agenda\n**Date:** ${date} | **Duration:** ${duration} min${context ? ` | **Project:** ${context}` : ""}${teamSize ? ` | **Attendees:** ${teamSize}` : ""}\n\n` +
    `### 1. Welcome & Introductions (${Math.round(duration * 0.1)} min)\n- Team introductions (name, role, experience)\n- Meeting objectives\n\n` +
    `### 2. Project Overview (${Math.round(duration * 0.2)} min)\n- Problem statement and business case\n- Goals and success metrics\n- High-level timeline and milestones\n\n` +
    `### 3. Scope & Requirements (${Math.round(duration * 0.2)} min)\n- In-scope features walkthrough\n- Out-of-scope clarification\n- Known constraints\n\n` +
    `### 4. Architecture & Tech Stack (${Math.round(duration * 0.15)} min)\n- Proposed architecture overview\n- Technology decisions and rationale\n- Key integrations\n\n` +
    `### 5. Team & Processes (${Math.round(duration * 0.2)} min)\n- Team structure and RACI\n- Sprint cadence and ceremonies\n- Communication channels\n- Definition of Done\n\n` +
    `### 6. Risks & Open Questions (${Math.round(duration * 0.1)} min)\n- Known risks\n- Open questions and owners\n\n` +
    `### 7. Next Steps (${Math.round(duration * 0.05)} min)\n- Immediate action items\n- Date for next sync\n\n` +
    `## Outputs\n- [ ] Team contact list shared\n- [ ] Project repo/workspace created\n- [ ] First sprint planning scheduled\n`;
}

function generateDesignReviewAgenda(
  duration: number,
  context: string | undefined,
  date: string
): string {
  return `# Design Review Agenda\n**Date:** ${date} | **Duration:** ${duration} min${context ? ` | **Feature:** ${context}` : ""}\n\n` +
    `### 1. Context & Goals (${Math.round(duration * 0.1)} min)\n- Feature background\n- Review objectives\n\n` +
    `### 2. Design Walkthrough (${Math.round(duration * 0.4)} min)\n- Presenter walks through design doc/ADR\n- Architecture diagrams reviewed\n- API contracts reviewed\n\n` +
    `### 3. Q&A & Discussion (${Math.round(duration * 0.3)} min)\n- Open questions and concerns\n- Security and compliance considerations\n- Performance and scalability review\n\n` +
    `### 4. Feedback & Action Items (${Math.round(duration * 0.2)} min)\n- Collect feedback items\n- Assign owners for follow-up\n- Decision: Approve / Approve with changes / Revise & re-review\n\n` +
    `## Outputs\n- [ ] Design approved / revision requested\n- [ ] Action items logged with owners\n- [ ] ADR updated\n`;
}

function generatePostMortemAgenda(
  duration: number,
  context: string | undefined,
  date: string
): string {
  return `# Post-Mortem / Incident Review Agenda\n**Date:** ${date} | **Duration:** ${duration} min${context ? ` | **Incident:** ${context}` : ""}\n\n` +
    `> **Reminder:** This is a blameless review. The goal is systemic improvement, not individual blame.\n\n` +
    `### 1. Incident Overview (${Math.round(duration * 0.15)} min)\n- Timeline of events\n- Impact summary (users affected, duration, severity)\n\n` +
    `### 2. Root Cause Analysis (${Math.round(duration * 0.3)} min)\n- 5 Whys exercise\n- Contributing factors (technical, process, human)\n\n` +
    `### 3. What Went Well (${Math.round(duration * 0.15)} min)\n- Detection mechanisms that worked\n- Response process highlights\n\n` +
    `### 4. What Went Poorly (${Math.round(duration * 0.15)} min)\n- Gaps in monitoring/alerting\n- Communication breakdowns\n- Process failures\n\n` +
    `### 5. Action Items (${Math.round(duration * 0.25)} min)\n- Preventive measures\n- Detection improvements\n- Process improvements\n\n` +
    `## Action Items\n| Action | Owner | Priority | Due Date |\n|--------|-------|----------|----------|\n| [Action] | [Name] | P0/P1/P2 | [Date] |\n`;
}
