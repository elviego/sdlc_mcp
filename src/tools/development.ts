import { Tool } from "@modelcontextprotocol/sdk/types.js";

export const developmentTools: Tool[] = [
  {
    name: "generate_pr_description",
    description:
      "Generate a comprehensive pull request description with summary, changes, testing notes, and checklist",
    inputSchema: {
      type: "object",
      properties: {
        title: {
          type: "string",
          description: "PR title or brief description of the change",
        },
        change_type: {
          type: "string",
          enum: [
            "feature",
            "bugfix",
            "refactor",
            "hotfix",
            "chore",
            "docs",
            "performance",
            "security",
          ],
          description: "Type of change",
        },
        description: {
          type: "string",
          description: "What was changed and why",
        },
        ticket_id: {
          type: "string",
          description: "Jira/Linear ticket ID (optional)",
        },
        breaking_changes: {
          type: "boolean",
          description: "Whether this PR contains breaking changes",
        },
        affected_areas: {
          type: "string",
          description: "Comma-separated list of affected areas/services",
        },
      },
      required: ["title", "change_type", "description"],
    },
  },
  {
    name: "suggest_branch_name",
    description:
      "Suggest a branch name following Git Flow or trunk-based development conventions",
    inputSchema: {
      type: "object",
      properties: {
        description: {
          type: "string",
          description: "Brief description of the work",
        },
        type: {
          type: "string",
          enum: [
            "feature",
            "bugfix",
            "hotfix",
            "release",
            "chore",
            "refactor",
            "docs",
          ],
          description: "Branch type",
        },
        ticket_id: {
          type: "string",
          description: "Ticket ID (e.g., PROJ-123)",
        },
        convention: {
          type: "string",
          enum: ["gitflow", "trunk", "github"],
          description: "Branching convention (default: gitflow)",
        },
      },
      required: ["description", "type"],
    },
  },
  {
    name: "generate_commit_message",
    description:
      "Generate a Conventional Commits compliant commit message with optional body and breaking change footer",
    inputSchema: {
      type: "object",
      properties: {
        type: {
          type: "string",
          enum: [
            "feat",
            "fix",
            "docs",
            "style",
            "refactor",
            "test",
            "chore",
            "perf",
            "ci",
            "build",
            "revert",
          ],
          description: "Commit type following Conventional Commits",
        },
        scope: {
          type: "string",
          description: "Component or module scope (optional)",
        },
        description: {
          type: "string",
          description: "Short description of the change",
        },
        body: {
          type: "string",
          description: "Longer explanation of what and why (optional)",
        },
        breaking_change: {
          type: "string",
          description:
            "Description of breaking change if applicable (optional)",
        },
        issue_ref: {
          type: "string",
          description: "Issue reference (e.g., 'Closes #123')",
        },
      },
      required: ["type", "description"],
    },
  },
  {
    name: "generate_code_review_checklist",
    description:
      "Generate a tailored code review checklist based on the language and change type",
    inputSchema: {
      type: "object",
      properties: {
        language: {
          type: "string",
          enum: [
            "typescript",
            "javascript",
            "python",
            "java",
            "go",
            "rust",
            "generic",
          ],
          description: "Programming language",
        },
        change_type: {
          type: "string",
          enum: [
            "feature",
            "bugfix",
            "refactor",
            "performance",
            "security",
            "api",
            "database",
          ],
          description: "Type of change being reviewed",
        },
        focus_areas: {
          type: "string",
          description:
            "Additional focus areas (e.g., 'security, performance, accessibility')",
        },
      },
      required: ["change_type"],
    },
  },
  {
    name: "generate_changelog_entry",
    description:
      "Generate a Keep a Changelog-formatted changelog entry for a release",
    inputSchema: {
      type: "object",
      properties: {
        version: {
          type: "string",
          description: "Release version (e.g., '2.1.0')",
        },
        changes: {
          type: "string",
          description:
            "Comma-separated list of changes (prefix with type: 'feat:', 'fix:', 'breaking:')",
        },
        release_date: {
          type: "string",
          description: "Release date in YYYY-MM-DD format (defaults to today)",
        },
      },
      required: ["version", "changes"],
    },
  },
];

export function handleDevelopmentTool(
  name: string,
  args: Record<string, unknown>
): string {
  switch (name) {
    case "generate_pr_description":
      return generatePrDescription(args);
    case "suggest_branch_name":
      return suggestBranchName(args);
    case "generate_commit_message":
      return generateCommitMessage(args);
    case "generate_code_review_checklist":
      return generateCodeReviewChecklist(args);
    case "generate_changelog_entry":
      return generateChangelogEntry(args);
    default:
      throw new Error(`Unknown development tool: ${name}`);
  }
}

function generatePrDescription(args: Record<string, unknown>): string {
  const title = args.title as string;
  const type = args.change_type as string;
  const description = args.description as string;
  const ticketId = args.ticket_id as string | undefined;
  const breakingChanges = args.breaking_changes === true;
  const affectedAreas = args.affected_areas as string | undefined;

  const typeEmoji: Record<string, string> = {
    feature: "✨",
    bugfix: "🐛",
    refactor: "♻️",
    hotfix: "🚑",
    chore: "🔧",
    docs: "📝",
    performance: "⚡",
    security: "🔒",
  };

  let output = `## ${typeEmoji[type] || "🔄"} ${title}\n\n`;

  if (ticketId) {
    output += `**Ticket:** [${ticketId}](https://your-tracker/issues/${ticketId})\n`;
  }
  output += `**Type:** ${type}\n`;
  if (breakingChanges) {
    output += `**⚠️ Breaking Changes:** Yes — see below\n`;
  }
  output += `\n`;

  output += `## Summary\n${description}\n\n`;

  if (affectedAreas) {
    output += `## Affected Areas\n`;
    affectedAreas.split(",").forEach((area) => {
      output += `- ${area.trim()}\n`;
    });
    output += `\n`;
  }

  output += `## Changes Made\n`;
  output += `- [Describe specific change 1]\n`;
  output += `- [Describe specific change 2]\n`;
  output += `- [Describe specific change 3]\n\n`;

  if (breakingChanges) {
    output += `## ⚠️ Breaking Changes\n`;
    output += `[Describe what breaks and migration steps for consumers]\n\n`;
  }

  output += `## Testing\n`;
  output += `- [ ] Unit tests added/updated\n`;
  output += `- [ ] Integration tests passing\n`;
  output += `- [ ] Manual testing steps:\n`;
  output += `  1. [Step 1 to reproduce and verify]\n`;
  output += `  2. [Step 2]\n\n`;

  output += `## Screenshots / Recordings\n`;
  output += `[Attach screenshots or screen recordings for UI changes]\n\n`;

  output += `## Deployment Notes\n`;
  output += `- [ ] No special deployment steps required\n`;
  output += `- [ ] Database migration required: [describe]\n`;
  output += `- [ ] Feature flag: [name / on by default?]\n`;
  output += `- [ ] Config/env changes: [describe]\n\n`;

  output += `## PR Checklist\n`;
  output += `- [ ] Code follows project style guidelines\n`;
  output += `- [ ] Self-reviewed the diff\n`;
  output += `- [ ] Tests added for new code (coverage maintained)\n`;
  output += `- [ ] Documentation updated (if applicable)\n`;
  output += `- [ ] No console logs or debug code left in\n`;
  output += `- [ ] Dependency changes justified and reviewed\n`;
  if (breakingChanges) {
    output += `- [ ] Breaking changes documented in CHANGELOG.md\n`;
    output += `- [ ] Version bumped appropriately (semver)\n`;
  }

  return output;
}

function suggestBranchName(args: Record<string, unknown>): string {
  const description = args.description as string;
  const type = args.type as string;
  const ticketId = args.ticket_id as string | undefined;
  const convention = (args.convention as string) || "gitflow";

  const slugify = (s: string): string =>
    s
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .slice(0, 50)
      .replace(/-$/, "");

  const slug = slugify(description);
  const ticket = ticketId ? ticketId.toLowerCase().replace(/\s+/g, "-") : null;

  let branches: string[] = [];

  if (convention === "gitflow") {
    if (ticket) {
      branches = [
        `${type}/${ticket}-${slug}`,
        `${type}/${ticket}`,
        `${type}/${slug}`,
      ];
    } else {
      branches = [`${type}/${slug}`, `${type}/${slug}-[your-name]`];
    }
  } else if (convention === "trunk") {
    const prefix = ticket ? `${ticket}/` : "";
    branches = [`${prefix}${slug}`, `${prefix}${type}-${slug}`];
  } else if (convention === "github") {
    const prefix = ticket ? `${ticket}-` : "";
    branches = [
      `${prefix}${type}-${slug}`,
      `${prefix}${slug}`,
    ];
  }

  let output = `# Branch Name Suggestions\n\n`;
  output += `**Convention:** ${convention} | **Type:** ${type}\n\n`;
  output += `## Recommended\n`;
  output += `\`\`\`\n${branches[0]}\n\`\`\`\n\n`;

  output += `## Alternatives\n`;
  branches.slice(1).forEach((b) => {
    output += `- \`${b}\`\n`;
  });

  output += `\n## Naming Rules Used\n`;
  output += `- Lowercase with hyphens\n`;
  output += `- Type prefix: \`${type}/\`\n`;
  if (ticket) output += `- Ticket ID included: \`${ticketId}\`\n`;
  output += `- Max length: ~60 characters\n`;
  output += `- No special characters\n`;

  return output;
}

function generateCommitMessage(args: Record<string, unknown>): string {
  const type = args.type as string;
  const scope = args.scope as string | undefined;
  const description = args.description as string;
  const body = args.body as string | undefined;
  const breakingChange = args.breaking_change as string | undefined;
  const issueRef = args.issue_ref as string | undefined;

  const scopePart = scope ? `(${scope})` : "";
  const breakingBang = breakingChange ? "!" : "";
  const subject = `${type}${scopePart}${breakingBang}: ${description}`;

  let output = `# Conventional Commit Message\n\n`;
  output += `\`\`\`\n${subject}\n`;

  if (body || breakingChange || issueRef) {
    output += `\n`;
    if (body) output += `${body}\n`;
    if (breakingChange) {
      if (body) output += `\n`;
      output += `BREAKING CHANGE: ${breakingChange}\n`;
    }
    if (issueRef) {
      output += `\n${issueRef}\n`;
    }
  }
  output += `\`\`\`\n\n`;

  output += `## Subject Line Analysis\n`;
  output += `- **Type:** \`${type}\`\n`;
  if (scope) output += `- **Scope:** \`${scope}\`\n`;
  output += `- **Length:** ${subject.length} chars ${subject.length > 72 ? "⚠️ (over 72 char limit)" : "✅"}\n`;
  if (breakingChange) output += `- **Breaking:** ✅ BREAKING CHANGE footer included\n`;
  output += `\n`;

  output += `## Commit Types Reference\n`;
  output += `| Type | Use When |\n|------|----------|\n`;
  output += `| \`feat\` | New feature |\n`;
  output += `| \`fix\` | Bug fix |\n`;
  output += `| \`docs\` | Documentation only |\n`;
  output += `| \`style\` | Formatting, no logic change |\n`;
  output += `| \`refactor\` | Refactor, no new feature or fix |\n`;
  output += `| \`test\` | Adding/updating tests |\n`;
  output += `| \`chore\` | Build, tooling, deps |\n`;
  output += `| \`perf\` | Performance improvement |\n`;
  output += `| \`ci\` | CI/CD pipeline changes |\n`;

  return output;
}

function generateCodeReviewChecklist(args: Record<string, unknown>): string {
  const language = (args.language as string) || "generic";
  const changeType = args.change_type as string;
  const focusAreas = args.focus_areas as string | undefined;

  let output = `# Code Review Checklist\n`;
  output += `**Language:** ${language} | **Change Type:** ${changeType}\n\n`;

  output += `## ✅ General\n`;
  output += `- [ ] Code is readable and self-documenting\n`;
  output += `- [ ] Variable and function names are clear and consistent\n`;
  output += `- [ ] No dead code, TODOs, or commented-out code left in\n`;
  output += `- [ ] No hardcoded secrets, credentials, or config values\n`;
  output += `- [ ] DRY principle: no unnecessary duplication\n`;
  output += `- [ ] SOLID principles followed where applicable\n`;
  output += `- [ ] Error handling is adequate and meaningful\n\n`;

  output += `## 🧪 Testing\n`;
  output += `- [ ] New code has unit tests\n`;
  output += `- [ ] Edge cases are tested\n`;
  output += `- [ ] Tests are meaningful (not just coverage padding)\n`;
  output += `- [ ] Test descriptions clearly describe what is being tested\n`;
  output += `- [ ] Mocks/stubs are appropriate and not overly broad\n\n`;

  if (changeType === "feature" || changeType === "api") {
    output += `## 🔌 API / Interface\n`;
    output += `- [ ] API contract is clear and documented\n`;
    output += `- [ ] Backward compatibility maintained (or breaking changes documented)\n`;
    output += `- [ ] Request validation is thorough\n`;
    output += `- [ ] Response shapes are consistent\n`;
    output += `- [ ] HTTP status codes are used correctly\n`;
    output += `- [ ] Pagination implemented for list endpoints\n\n`;
  }

  if (changeType === "database") {
    output += `## 🗄️ Database\n`;
    output += `- [ ] Migration is reversible (down migration exists)\n`;
    output += `- [ ] New indexes are justified and won't degrade write performance\n`;
    output += `- [ ] No N+1 query issues\n`;
    output += `- [ ] Large table migrations are safe (non-blocking ALTER)\n`;
    output += `- [ ] Transactions used where appropriate\n`;
    output += `- [ ] No raw SQL with unsanitized inputs\n\n`;
  }

  if (changeType === "security" || focusAreas?.includes("security")) {
    output += `## 🔒 Security\n`;
    output += `- [ ] No SQL injection vulnerabilities (parameterized queries used)\n`;
    output += `- [ ] No XSS vulnerabilities (output sanitized)\n`;
    output += `- [ ] Authentication and authorization checks in place\n`;
    output += `- [ ] Sensitive data not logged\n`;
    output += `- [ ] Dependencies checked for known vulnerabilities\n`;
    output += `- [ ] CORS policy is appropriate\n`;
    output += `- [ ] Rate limiting considered for public endpoints\n\n`;
  }

  if (changeType === "performance" || focusAreas?.includes("performance")) {
    output += `## ⚡ Performance\n`;
    output += `- [ ] No obvious performance regressions\n`;
    output += `- [ ] Expensive operations are async/non-blocking\n`;
    output += `- [ ] Caching used where appropriate\n`;
    output += `- [ ] Database queries optimized\n`;
    output += `- [ ] Memory allocations are reasonable\n\n`;
  }

  if (language === "typescript" || language === "javascript") {
    output += `## 🟦 TypeScript / JavaScript Specific\n`;
    output += `- [ ] No \`any\` types without justification\n`;
    output += `- [ ] Type assertions (\`as\`) used sparingly and safely\n`;
    output += `- [ ] Async/await used consistently (no mixed Promise chains)\n`;
    output += `- [ ] No unhandled promise rejections\n`;
    output += `- [ ] No direct DOM mutation without proper lifecycle hooks\n\n`;
  }

  if (language === "python") {
    output += `## 🐍 Python Specific\n`;
    output += `- [ ] Type hints used throughout\n`;
    output += `- [ ] PEP 8 compliance\n`;
    output += `- [ ] No mutable default arguments\n`;
    output += `- [ ] Context managers used for resource handling\n`;
    output += `- [ ] Requirements pinned with hashes in production\n\n`;
  }

  output += `## 📋 Final Check\n`;
  output += `- [ ] PR description is clear and complete\n`;
  output += `- [ ] Linked ticket is updated\n`;
  output += `- [ ] CI/CD is passing\n`;
  output += `- [ ] Documentation updated (README, API docs, etc.)\n`;
  output += `- [ ] Reviewer has sufficient context to approve\n\n`;

  output += `**Review Verdict:** [ ] Approve ✅  [ ] Request Changes 🔄  [ ] Comment 💬\n`;

  return output;
}

function generateChangelogEntry(args: Record<string, unknown>): string {
  const version = args.version as string;
  const changesRaw = args.changes as string;
  const releaseDate =
    (args.release_date as string) || new Date().toISOString().split("T")[0];

  const changes = changesRaw.split(",").map((c) => c.trim());

  const categorized: Record<string, string[]> = {
    added: [],
    changed: [],
    fixed: [],
    security: [],
    breaking: [],
    deprecated: [],
    removed: [],
  };

  changes.forEach((change) => {
    const lower = change.toLowerCase();
    if (lower.startsWith("feat:") || lower.startsWith("add:")) {
      categorized.added.push(change.replace(/^(feat|add):/i, "").trim());
    } else if (lower.startsWith("fix:") || lower.startsWith("bugfix:")) {
      categorized.fixed.push(change.replace(/^(fix|bugfix):/i, "").trim());
    } else if (lower.startsWith("breaking:")) {
      categorized.breaking.push(change.replace(/^breaking:/i, "").trim());
    } else if (lower.startsWith("security:")) {
      categorized.security.push(change.replace(/^security:/i, "").trim());
    } else if (lower.startsWith("removed:") || lower.startsWith("remove:")) {
      categorized.removed.push(change.replace(/^remove[d]?:/i, "").trim());
    } else if (lower.startsWith("deprecated:") || lower.startsWith("deprecate:")) {
      categorized.deprecated.push(change.replace(/^deprecate[d]?:/i, "").trim());
    } else {
      categorized.changed.push(change);
    }
  });

  let output = `# Changelog\n\nAll notable changes to this project will be documented in this file.\n\n`;
  output += `The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),\n`;
  output += `and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).\n\n`;
  output += `---\n\n`;
  output += `## [${version}] - ${releaseDate}\n\n`;

  const sectionLabels: Record<string, string> = {
    breaking: "### ⚠️ Breaking Changes",
    added: "### Added",
    changed: "### Changed",
    fixed: "### Fixed",
    security: "### Security",
    deprecated: "### Deprecated",
    removed: "### Removed",
  };

  Object.entries(sectionLabels).forEach(([key, label]) => {
    if (categorized[key].length > 0) {
      output += `${label}\n`;
      categorized[key].forEach((item) => {
        output += `- ${item}\n`;
      });
      output += `\n`;
    }
  });

  output += `---\n`;
  output += `[${version}]: https://github.com/your-org/your-repo/compare/v[PREVIOUS]...v${version}\n`;

  return output;
}
