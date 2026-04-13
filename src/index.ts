#!/usr/bin/env node
/**
 * SDLC MCP Server
 * A Model Context Protocol server for Software Development Life Cycle workflows.
 *
 * Covers:
 *  - Requirements & Planning (user stories, epics, PRDs, meeting agendas)
 *  - Design & Architecture (arch docs, technical specs, API design, DB schema)
 *  - Development Workflows (PR descriptions, branch names, commit messages, code review)
 *  - Testing & Deployment (test plans, test cases, release notes, deployment checklists)
 */

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
  Tool,
} from "@modelcontextprotocol/sdk/types.js";

import {
  requirementsTools,
  handleRequirementsTool,
} from "./tools/requirements.js";
import { designTools, handleDesignTool } from "./tools/design.js";
import { developmentTools, handleDevelopmentTool } from "./tools/development.js";
import { testingTools, handleTestingTool } from "./tools/testing.js";

// ─── All tools ────────────────────────────────────────────────────────────────

const allTools: Tool[] = [
  ...requirementsTools,
  ...designTools,
  ...developmentTools,
  ...testingTools,
];

// Tool name → handler routing
const requirementsToolNames = new Set(requirementsTools.map((t) => t.name));
const designToolNames = new Set(designTools.map((t) => t.name));
const developmentToolNames = new Set(developmentTools.map((t) => t.name));
const testingToolNames = new Set(testingTools.map((t) => t.name));

// ─── Server setup ─────────────────────────────────────────────────────────────

const server = new Server(
  {
    name: "sdlc-mcp",
    version: "1.0.0",
  },
  {
    capabilities: {
      tools: {},
    },
  }
);

// ─── List tools handler ───────────────────────────────────────────────────────

server.setRequestHandler(ListToolsRequestSchema, async () => {
  return { tools: allTools };
});

// ─── Call tool handler ────────────────────────────────────────────────────────

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  if (!args) {
    throw new Error(`No arguments provided for tool: ${name}`);
  }

  try {
    let result: string;

    if (requirementsToolNames.has(name)) {
      result = handleRequirementsTool(
        name,
        args as Record<string, unknown>
      );
    } else if (designToolNames.has(name)) {
      result = handleDesignTool(name, args as Record<string, unknown>);
    } else if (developmentToolNames.has(name)) {
      result = handleDevelopmentTool(
        name,
        args as Record<string, unknown>
      );
    } else if (testingToolNames.has(name)) {
      result = handleTestingTool(name, args as Record<string, unknown>);
    } else {
      throw new Error(`Unknown tool: ${name}`);
    }

    return {
      content: [
        {
          type: "text",
          text: result,
        },
      ],
    };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return {
      content: [
        {
          type: "text",
          text: `Error executing tool "${name}": ${message}`,
        },
      ],
      isError: true,
    };
  }
});

// ─── Start server ─────────────────────────────────────────────────────────────

async function main(): Promise<void> {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("SDLC MCP Server running on stdio");
  console.error(`Loaded ${allTools.length} tools across 4 SDLC phases`);
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
