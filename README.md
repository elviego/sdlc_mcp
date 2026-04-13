# SDLC MCP Server

A [Model Context Protocol](https://modelcontextprotocol.io) server that provides 17 tools covering the full Software Development Life Cycle — from requirements to deployment.

## Tools

### Requirements & Planning (4 tools)
| Tool | Description |
|------|-------------|
| `generate_user_story` | User story with acceptance criteria (Gherkin or checklist) |
| `generate_epic` | Epic document with goals, scope, metrics, child story breakdown |
| `generate_prd` | Product Requirements Document |
| `generate_meeting_agenda` | Structured agendas for sprint planning, grooming, retro, kickoff, design review, post-mortem |

### Design & Architecture (4 tools)
| Tool | Description |
|------|-------------|
| `generate_architecture_doc` | System architecture doc with Mermaid diagrams, tech decisions, NFRs |
| `generate_technical_spec` | Technical Design Spec / ADR with implementation plan and rollout |
| `generate_api_design` | REST/GraphQL/gRPC API design with schemas and error codes |
| `generate_database_schema` | DB schema with ER diagrams, table definitions, indexes, migration notes |

### Development Workflows (5 tools)
| Tool | Description |
|------|-------------|
| `generate_pr_description` | PR description with summary, testing notes, checklist |
| `suggest_branch_name` | Branch name suggestions following GitFlow, trunk, or GitHub conventions |
| `generate_commit_message` | Conventional Commits compliant message with breaking change support |
| `generate_code_review_checklist` | Language and change-type specific code review checklist |
| `generate_changelog_entry` | Keep a Changelog formatted entry |

### Testing & Deployment (4 tools)
| Tool | Description |
|------|-------------|
| `generate_test_plan` | Comprehensive test plan with scope, approach, environments, exit criteria |
| `generate_test_cases` | Detailed test cases with code examples (Jest, pytest, etc.) |
| `generate_release_notes` | Customer-facing release notes (technical, end-user, or executive audience) |
| `generate_deployment_checklist` | Pre/post deployment checklist with rollback plan |

## Installation

```bash
npm install
npm run build
```

## Usage with Claude Desktop

Add to your `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "sdlc": {
      "command": "node",
      "args": ["/absolute/path/to/sdlc-mcp/dist/index.js"]
    }
  }
}
```

## Development

```bash
npm run dev   # watch mode
npm run build # compile TypeScript
npm start     # run the server
```
