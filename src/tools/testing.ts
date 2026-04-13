import { Tool } from "@modelcontextprotocol/sdk/types.js";

export const testingTools: Tool[] = [
  {
    name: "generate_test_plan",
    description:
      "Generate a comprehensive test plan for a feature or release, covering scope, approach, types, environments, and exit criteria",
    inputSchema: {
      type: "object",
      properties: {
        feature_name: {
          type: "string",
          description: "Feature or release being tested",
        },
        description: {
          type: "string",
          description: "Brief description of what the feature does",
        },
        test_types: {
          type: "string",
          description:
            "Comma-separated test types to include (e.g., 'unit, integration, e2e, performance, security')",
        },
        risk_level: {
          type: "string",
          enum: ["low", "medium", "high", "critical"],
          description: "Risk level of the feature",
        },
        team_size: {
          type: "number",
          description: "Number of QA engineers",
        },
      },
      required: ["feature_name", "description"],
    },
  },
  {
    name: "generate_test_cases",
    description:
      "Generate detailed test cases for a specific functionality, including happy paths, edge cases, and negative scenarios",
    inputSchema: {
      type: "object",
      properties: {
        functionality: {
          type: "string",
          description:
            "The specific functionality to test (e.g., 'user login', 'payment checkout')",
        },
        test_level: {
          type: "string",
          enum: ["unit", "integration", "e2e", "api"],
          description: "Level of testing",
        },
        include_negative: {
          type: "boolean",
          description: "Include negative/failure test cases",
        },
        include_edge_cases: {
          type: "boolean",
          description: "Include edge cases",
        },
        framework: {
          type: "string",
          enum: ["jest", "pytest", "junit", "cypress", "playwright", "generic"],
          description: "Test framework to use for code examples",
        },
      },
      required: ["functionality"],
    },
  },
  {
    name: "generate_release_notes",
    description:
      "Generate customer-facing release notes for a product version, from technical change lists",
    inputSchema: {
      type: "object",
      properties: {
        version: {
          type: "string",
          description: "Release version (e.g., '3.2.0')",
        },
        product_name: {
          type: "string",
          description: "Product name",
        },
        changes: {
          type: "string",
          description:
            "Comma-separated list of changes (can be technical, will be translated to user-friendly language)",
        },
        audience: {
          type: "string",
          enum: ["technical", "end_user", "executive"],
          description: "Target audience for the release notes",
        },
        release_date: {
          type: "string",
          description: "Release date (defaults to today)",
        },
      },
      required: ["version", "product_name", "changes"],
    },
  },
  {
    name: "generate_deployment_checklist",
    description:
      "Generate a pre/post-deployment checklist for production releases",
    inputSchema: {
      type: "object",
      properties: {
        service_name: {
          type: "string",
          description: "Name of the service or application being deployed",
        },
        deployment_type: {
          type: "string",
          enum: [
            "rolling",
            "blue_green",
            "canary",
            "feature_flag",
            "big_bang",
          ],
          description: "Deployment strategy",
        },
        has_db_migration: {
          type: "boolean",
          description: "Whether this deployment includes database migrations",
        },
        has_config_changes: {
          type: "boolean",
          description:
            "Whether environment variables or configs are changing",
        },
        has_third_party_deps: {
          type: "boolean",
          description: "Whether new third-party integrations are being added",
        },
        environment: {
          type: "string",
          enum: ["staging", "production", "both"],
          description: "Target environment",
        },
      },
      required: ["service_name", "deployment_type"],
    },
  },
];

export function handleTestingTool(
  name: string,
  args: Record<string, unknown>
): string {
  switch (name) {
    case "generate_test_plan":
      return generateTestPlan(args);
    case "generate_test_cases":
      return generateTestCases(args);
    case "generate_release_notes":
      return generateReleaseNotes(args);
    case "generate_deployment_checklist":
      return generateDeploymentChecklist(args);
    default:
      throw new Error(`Unknown testing tool: ${name}`);
  }
}

function generateTestPlan(args: Record<string, unknown>): string {
  const feature = args.feature_name as string;
  const description = args.description as string;
  const testTypes = ((args.test_types as string) || "unit,integration,e2e")
    .split(",")
    .map((t) => t.trim());
  const riskLevel = (args.risk_level as string) || "medium";
  const teamSize = (args.team_size as number) || 1;
  const date = new Date().toISOString().split("T")[0];

  const riskMatrix: Record<string, { coverage: string; automationTarget: string }> = {
    low: { coverage: "70%", automationTarget: "60%" },
    medium: { coverage: "80%", automationTarget: "75%" },
    high: { coverage: "90%", automationTarget: "85%" },
    critical: { coverage: "95%", automationTarget: "90%" },
  };

  const risk = riskMatrix[riskLevel];

  let output = `# Test Plan: ${feature}\n\n`;
  output += `| | |\n|---|---|\n`;
  output += `| **Date** | ${date} |\n`;
  output += `| **Risk Level** | ${riskLevel.toUpperCase()} |\n`;
  output += `| **QA Team Size** | ${teamSize} |\n`;
  output += `| **Coverage Target** | ${risk.coverage} |\n`;
  output += `| **Automation Target** | ${risk.automationTarget} |\n\n`;
  output += `---\n\n`;

  output += `## 1. Overview\n${description}\n\n`;

  output += `## 2. Test Scope\n\n`;
  output += `### In Scope\n`;
  testTypes.forEach((t) => {
    output += `- ${t.charAt(0).toUpperCase() + t.slice(1)} testing for ${feature}\n`;
  });
  output += `\n### Out of Scope\n`;
  output += `- Regression of unrelated features\n`;
  output += `- Load testing beyond defined performance targets\n\n`;

  output += `## 3. Test Approach\n\n`;
  const testTypeDetails: Record<string, string> = {
    unit: "Isolated tests for individual functions and classes. Target: all business logic.",
    integration:
      "Tests covering interactions between modules and services. Target: all integration points.",
    e2e: "End-to-end browser/API flows covering critical user journeys.",
    performance:
      "Load tests to validate response times under expected and peak traffic.",
    security:
      "SAST/DAST scans, manual penetration testing of new attack surfaces.",
    accessibility: "WCAG 2.1 AA compliance using axe-core and manual testing.",
  };

  testTypes.forEach((t) => {
    output += `### ${t.charAt(0).toUpperCase() + t.slice(1)}\n`;
    output += `${testTypeDetails[t] || `Testing approach for ${t}.`}\n\n`;
  });

  output += `## 4. Test Environments\n\n`;
  output += `| Environment | Purpose | Data | Access |\n`;
  output += `|-------------|---------|------|--------|\n`;
  output += `| Local | Unit/Integration dev testing | Mocked | Developer |\n`;
  output += `| CI | Automated gate | Seeded test data | Pipeline |\n`;
  output += `| Staging | Pre-production validation | Anonymized prod-like | QA + PO |\n`;
  output += `| Production | Post-deploy smoke test | Live | On-call |\n\n`;

  output += `## 5. Test Schedule\n\n`;
  output += `| Phase | Activity | Owner | Duration |\n`;
  output += `|-------|----------|-------|----------|\n`;
  output += `| Dev | Unit & integration tests | Dev team | During sprint |\n`;
  output += `| QA | Feature testing in staging | QA | 2-3 days |\n`;
  output += `| UAT | Product Owner sign-off | PO | 1 day |\n`;
  output += `| Regression | Automated regression run | CI/CD | Pre-release |\n`;
  output += `| Production | Smoke tests post-deploy | On-call | 30 min |\n\n`;

  output += `## 6. Entry & Exit Criteria\n\n`;
  output += `### Entry Criteria\n`;
  output += `- [ ] Feature code complete and deployed to staging\n`;
  output += `- [ ] Unit tests passing in CI\n`;
  output += `- [ ] Test data prepared\n`;
  output += `- [ ] Test cases reviewed and approved\n\n`;

  output += `### Exit Criteria\n`;
  output += `- [ ] ${risk.coverage} code coverage achieved\n`;
  output += `- [ ] All P0/P1 bugs resolved\n`;
  output += `- [ ] No open blockers\n`;
  output += `- [ ] Product Owner sign-off obtained\n`;
  output += `- [ ] Regression suite passing\n\n`;

  output += `## 7. Defect Management\n\n`;
  output += `| Severity | Response Time | Resolution SLA |\n`;
  output += `|----------|--------------|----------------|\n`;
  output += `| P0 - Blocker | Immediate | Same day |\n`;
  output += `| P1 - Critical | 4 hours | Within sprint |\n`;
  output += `| P2 - Major | Next business day | Next sprint |\n`;
  output += `| P3 - Minor | 3 business days | Backlog |\n\n`;

  output += `## 8. Risks & Mitigation\n\n`;
  output += `| Risk | Probability | Mitigation |\n`;
  output += `|------|-------------|------------|\n`;
  output += `| Unstable test environment | Medium | Environment health checks in CI |\n`;
  output += `| Insufficient test data | Low | Data factory / seeding scripts |\n`;
  output += `| Late feature delivery | Medium | Parallel test prep during dev |\n`;

  return output;
}

function generateTestCases(args: Record<string, unknown>): string {
  const functionality = args.functionality as string;
  const testLevel = (args.test_level as string) || "integration";
  const includeNegative = args.include_negative !== false;
  const includeEdge = args.include_edge_cases !== false;
  const framework = (args.framework as string) || "generic";

  let output = `# Test Cases: ${functionality}\n\n`;
  output += `**Level:** ${testLevel} | **Framework:** ${framework}\n\n`;

  output += `## Happy Path Test Cases\n\n`;

  if (framework === "jest" || framework === "generic") {
    output += `\`\`\`typescript\ndescribe('${functionality}', () => {\n`;
    output += `  describe('Happy Path', () => {\n`;
    output += `    it('should successfully complete ${functionality} with valid inputs', async () => {\n`;
    output += `      // Arrange\n      const input = { /* valid test data */ };\n\n`;
    output += `      // Act\n      const result = await /* call the function/API */;\n\n`;
    output += `      // Assert\n      expect(result).toBeDefined();\n      expect(result.status).toBe('success');\n`;
    output += `    });\n\n`;
    output += `    it('should return correct data shape for ${functionality}', async () => {\n`;
    output += `      // Arrange + Act\n      const result = await /* call */;\n\n`;
    output += `      // Assert\n      expect(result).toMatchObject({\n        id: expect.any(String),\n        // ...expected shape\n      });\n`;
    output += `    });\n  });\n\n`;

    if (includeNegative) {
      output += `  describe('Negative Cases', () => {\n`;
      output += `    it('should reject invalid input for ${functionality}', async () => {\n`;
      output += `      const invalidInput = { /* missing required fields */ };\n`;
      output += `      await expect(/* call with invalid input */).rejects.toThrow();\n`;
      output += `    });\n\n`;
      output += `    it('should return 401 when unauthenticated', async () => {\n`;
      output += `      // Remove auth token\n`;
      output += `      const response = await /* call without auth */;\n`;
      output += `      expect(response.status).toBe(401);\n`;
      output += `    });\n\n`;
      output += `    it('should return 403 when unauthorized', async () => {\n`;
      output += `      // Use low-privilege user\n`;
      output += `      const response = await /* call with insufficient permissions */;\n`;
      output += `      expect(response.status).toBe(403);\n`;
      output += `    });\n  });\n\n`;
    }

    if (includeEdge) {
      output += `  describe('Edge Cases', () => {\n`;
      output += `    it('should handle empty input gracefully', async () => { /* ... */ });\n`;
      output += `    it('should handle maximum payload size', async () => { /* ... */ });\n`;
      output += `    it('should handle special characters in string fields', async () => { /* ... */ });\n`;
      output += `    it('should handle concurrent requests without race conditions', async () => { /* ... */ });\n`;
      output += `    it('should be idempotent (safe to call twice)', async () => { /* ... */ });\n`;
      output += `  });\n`;
    }

    output += `});\n\`\`\`\n\n`;
  } else if (framework === "pytest") {
    output += `\`\`\`python\nimport pytest\n\n`;
    output += `class Test${functionality.replace(/\s+/g, "")}:\n`;
    output += `    def test_happy_path(self, client):\n`;
    output += `        """Should successfully complete ${functionality} with valid inputs"""\n`;
    output += `        # Arrange\n        payload = {}  # valid test data\n\n`;
    output += `        # Act\n        response = client.post('/api/endpoint', json=payload)\n\n`;
    output += `        # Assert\n        assert response.status_code == 200\n        assert response.json()['status'] == 'success'\n\n`;

    if (includeNegative) {
      output += `    def test_invalid_input_returns_400(self, client):\n`;
      output += `        """Should return 400 for invalid input"""\n`;
      output += `        response = client.post('/api/endpoint', json={})\n`;
      output += `        assert response.status_code == 400\n\n`;

      output += `    def test_unauthenticated_returns_401(self, client):\n`;
      output += `        """Should return 401 when not authenticated"""\n`;
      output += `        response = client.post('/api/endpoint')  # no auth\n`;
      output += `        assert response.status_code == 401\n\n`;
    }

    if (includeEdge) {
      output += `    @pytest.mark.parametrize('edge_input', [\n`;
      output += `        {},  # empty\n        {'field': ''},  # empty string\n        {'field': 'a' * 10000},  # max length\n`;
      output += `    ])\n    def test_edge_cases(self, client, edge_input):\n`;
      output += `        response = client.post('/api/endpoint', json=edge_input)\n`;
      output += `        assert response.status_code in [200, 400]  # no 500s\n`;
    }
    output += `\`\`\`\n\n`;
  }

  output += `## Test Case Matrix\n\n`;
  output += `| ID | Description | Input | Expected Output | Priority |\n`;
  output += `|----|-------------|-------|-----------------|----------|\n`;
  output += `| TC-001 | Happy path: valid ${functionality} | Valid data | Success (200) | P0 |\n`;
  output += `| TC-002 | Response shape validation | Valid data | Correct schema | P0 |\n`;

  if (includeNegative) {
    output += `| TC-003 | Missing required fields | Empty body | 400 Validation Error | P0 |\n`;
    output += `| TC-004 | Unauthenticated request | No auth token | 401 Unauthorized | P0 |\n`;
    output += `| TC-005 | Unauthorized role | Low-privilege user | 403 Forbidden | P1 |\n`;
    output += `| TC-006 | Duplicate/conflict | Existing record | 409 Conflict | P1 |\n`;
  }

  if (includeEdge) {
    output += `| TC-007 | Empty payload | \`{}\` | Graceful 400 | P1 |\n`;
    output += `| TC-008 | Max payload size | 10MB payload | 413 or graceful error | P2 |\n`;
    output += `| TC-009 | Special characters | \`<script>\` in fields | Escaped/sanitized | P1 |\n`;
    output += `| TC-010 | Concurrent requests | 10 parallel requests | No race condition | P2 |\n`;
  }

  return output;
}

function generateReleaseNotes(args: Record<string, unknown>): string {
  const version = args.version as string;
  const product = args.product_name as string;
  const changesRaw = args.changes as string;
  const audience = (args.audience as string) || "end_user";
  const date =
    (args.release_date as string) || new Date().toISOString().split("T")[0];

  const changes = changesRaw.split(",").map((c) => c.trim());

  const features = changes.filter(
    (c) => c.toLowerCase().startsWith("feat:") || c.toLowerCase().startsWith("add:")
  ).map((c) => c.replace(/^(feat|add):/i, "").trim());

  const fixes = changes.filter(
    (c) => c.toLowerCase().startsWith("fix:") || c.toLowerCase().startsWith("bugfix:")
  ).map((c) => c.replace(/^(fix|bugfix):/i, "").trim());

  const improvements = changes.filter(
    (c) =>
      !c.toLowerCase().startsWith("feat:") &&
      !c.toLowerCase().startsWith("add:") &&
      !c.toLowerCase().startsWith("fix:") &&
      !c.toLowerCase().startsWith("bugfix:")
  );

  let output = `# ${product} — Release Notes v${version}\n`;
  output += `**Released:** ${date}\n\n`;

  if (audience === "executive") {
    output += `## Executive Summary\n`;
    output += `Version ${version} of ${product} delivers ${features.length} new capabilities, resolves ${fixes.length} issues, and includes ${improvements.length} quality improvements. `;
    output += `This release advances our product roadmap objectives and addresses key customer feedback.\n\n`;
  }

  if (features.length > 0) {
    output += `## ✨ What's New\n\n`;
    features.forEach((f) => {
      if (audience === "technical") {
        output += `- ${f}\n`;
      } else {
        output += `- **${f}** — [Explain the customer benefit in plain language]\n`;
      }
    });
    output += `\n`;
  }

  if (improvements.length > 0) {
    output += `## 🔧 Improvements\n\n`;
    improvements.forEach((i) => {
      output += `- ${i}\n`;
    });
    output += `\n`;
  }

  if (fixes.length > 0) {
    output += `## 🐛 Bug Fixes\n\n`;
    fixes.forEach((f) => {
      if (audience === "technical") {
        output += `- Fixed: ${f}\n`;
      } else {
        output += `- Resolved an issue where ${f.toLowerCase()}\n`;
      }
    });
    output += `\n`;
  }

  if (audience === "technical") {
    output += `## 🔄 Migration Guide\n\n`;
    output += `### Breaking Changes\n`;
    output += `[List any breaking API or config changes here]\n\n`;
    output += `### Upgrade Steps\n`;
    output += `1. Update your dependency to \`${version}\`\n`;
    output += `2. [Additional migration steps]\n\n`;
    output += `### Deprecations\n`;
    output += `[List deprecated features]\n\n`;
  }

  output += `## 📬 Feedback\n`;
  output += `We'd love to hear your thoughts on this release. `;
  output += `Please [open an issue](https://github.com/your-org/your-repo/issues) or contact support.\n\n`;
  output += `---\n`;
  output += `[View full changelog](CHANGELOG.md) | [Previous releases](https://github.com/your-org/your-repo/releases)\n`;

  return output;
}

function generateDeploymentChecklist(args: Record<string, unknown>): string {
  const service = args.service_name as string;
  const deployType = args.deployment_type as string;
  const hasDbMigration = args.has_db_migration === true;
  const hasConfigChanges = args.has_config_changes === true;
  const hasThirdParty = args.has_third_party_deps === true;
  const environment = (args.environment as string) || "production";

  const date = new Date().toISOString().split("T")[0];

  let output = `# Deployment Checklist: ${service}\n\n`;
  output += `| | |\n|---|---|\n`;
  output += `| **Date** | ${date} |\n`;
  output += `| **Service** | ${service} |\n`;
  output += `| **Strategy** | ${deployType.replace("_", " ")} |\n`;
  output += `| **Environment** | ${environment} |\n`;
  output += `| **Deployer** | [Your name] |\n`;
  output += `| **Approver** | [Engineering lead] |\n\n`;
  output += `---\n\n`;

  output += `## 📋 Pre-Deployment (T-24h)\n\n`;
  output += `- [ ] Change request approved and documented\n`;
  output += `- [ ] Deployment window communicated to stakeholders\n`;
  output += `- [ ] Rollback plan documented and tested\n`;
  output += `- [ ] On-call engineer notified\n`;
  output += `- [ ] CI/CD pipeline passing on main branch\n`;
  output += `- [ ] Staging deployment validated\n`;
  output += `- [ ] QA sign-off received\n`;

  if (hasDbMigration) {
    output += `\n### 🗄️ Database Migration Pre-checks\n`;
    output += `- [ ] Migration script tested on staging with production-sized dataset\n`;
    output += `- [ ] Estimated migration duration documented: ___\n`;
    output += `- [ ] Migration is backward-compatible (old code can run during migration)\n`;
    output += `- [ ] Rollback migration (down script) prepared and tested\n`;
    output += `- [ ] Database backup taken within the last 24h\n`;
    output += `- [ ] DBA approval obtained (for large tables > 1M rows)\n`;
  }

  if (hasConfigChanges) {
    output += `\n### ⚙️ Config / Environment Variables\n`;
    output += `- [ ] All new env vars added to secrets manager / vault\n`;
    output += `- [ ] Config diff reviewed and approved\n`;
    output += `- [ ] No secrets committed to version control\n`;
    output += `- [ ] Downstream services notified of config changes\n`;
  }

  if (hasThirdParty) {
    output += `\n### 🔌 Third-Party Integrations\n`;
    output += `- [ ] API keys rotated and stored securely\n`;
    output += `- [ ] Integration tested in staging against real provider\n`;
    output += `- [ ] Rate limits and quotas verified\n`;
    output += `- [ ] Fallback behavior tested for provider downtime\n`;
  }

  output += `\n## 🚀 Deployment Steps\n\n`;

  if (deployType === "blue_green") {
    output += `1. [ ] Deploy to **Green** environment (currently idle)\n`;
    output += `2. [ ] Run smoke tests against Green\n`;
    output += `3. [ ] Switch load balancer to Green (0% → 10% → 100%)\n`;
    output += `4. [ ] Monitor error rates and latency for 15 minutes\n`;
    output += `5. [ ] Keep Blue environment alive for 30 minutes (rollback target)\n`;
    output += `6. [ ] Decommission Blue after confidence period\n`;
  } else if (deployType === "canary") {
    output += `1. [ ] Deploy canary to 1% of traffic\n`;
    output += `2. [ ] Monitor for 15 minutes — check error rate, latency, logs\n`;
    output += `3. [ ] Increase to 10% — monitor for 30 minutes\n`;
    output += `4. [ ] Increase to 50% — monitor for 30 minutes\n`;
    output += `5. [ ] Full rollout to 100%\n`;
    output += `6. [ ] Keep old version available for quick rollback\n`;
  } else if (deployType === "rolling") {
    output += `1. [ ] Trigger rolling deployment in orchestrator (k8s/ECS)\n`;
    output += `2. [ ] Monitor pods/tasks coming up healthy\n`;
    output += `3. [ ] Verify health checks passing before proceeding\n`;
    output += `4. [ ] Confirm all instances updated\n`;
  } else if (deployType === "feature_flag") {
    output += `1. [ ] Deploy code to 100% of instances (flag OFF)\n`;
    output += `2. [ ] Verify deployment health\n`;
    output += `3. [ ] Enable feature flag for internal users\n`;
    output += `4. [ ] Monitor for issues — gradual rollout\n`;
    output += `5. [ ] Enable for all users when confident\n`;
  } else {
    output += `1. [ ] Take system out of rotation (maintenance mode if needed)\n`;
    output += `2. [ ] Run deployment\n`;
    output += `3. [ ] Restore system to rotation\n`;
    output += `4. [ ] Monitor\n`;
  }

  if (hasDbMigration) {
    output += `\n### Database Migration\n`;
    output += `- [ ] Run migration: \`[migration command]\`\n`;
    output += `- [ ] Verify migration completed successfully\n`;
    output += `- [ ] Spot-check data integrity\n`;
  }

  output += `\n## ✅ Post-Deployment Verification (T+30min)\n\n`;
  output += `- [ ] Smoke tests passing\n`;
  output += `- [ ] Error rate normal (< baseline + 1%)\n`;
  output += `- [ ] Latency normal (p95 within SLA)\n`;
  output += `- [ ] No spike in 5xx errors in APM\n`;
  output += `- [ ] Key user journeys working in production\n`;
  output += `- [ ] Alerts not firing\n`;
  output += `- [ ] Deployment marked complete in change log\n\n`;

  output += `## 🚨 Rollback Plan\n\n`;
  if (deployType === "blue_green") {
    output += `**Rollback:** Switch load balancer back to Blue environment.\n`;
    output += `**ETA:** < 2 minutes\n\n`;
  } else if (deployType === "canary") {
    output += `**Rollback:** Reduce canary to 0% traffic.\n`;
    output += `**ETA:** < 5 minutes\n\n`;
  } else if (deployType === "feature_flag") {
    output += `**Rollback:** Disable feature flag immediately.\n`;
    output += `**ETA:** < 1 minute\n\n`;
  } else {
    output += `**Rollback:** Redeploy previous image tag: \`[previous-version]\`\n`;
    output += `**ETA:** [Estimated time]\n\n`;
  }

  if (hasDbMigration) {
    output += `**DB Rollback:** Run down migration: \`[rollback command]\`\n`;
    output += `⚠️ Note: Data written after migration may be lost if schema rollback is needed.\n\n`;
  }

  output += `## 📊 Monitoring Links\n`;
  output += `- Dashboard: [Link to service dashboard]\n`;
  output += `- Logs: [Link to log aggregator query]\n`;
  output += `- Alerts: [Link to alerting dashboard]\n`;
  output += `- Error tracking: [Link to Sentry/Datadog]\n`;

  return output;
}
