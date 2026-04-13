import { Tool } from "@modelcontextprotocol/sdk/types.js";

export const designTools: Tool[] = [
  {
    name: "generate_architecture_doc",
    description:
      "Generate a system architecture document with diagrams (Mermaid), component descriptions, data flows, and technology decisions",
    inputSchema: {
      type: "object",
      properties: {
        system_name: {
          type: "string",
          description: "Name of the system or service",
        },
        system_type: {
          type: "string",
          enum: [
            "web_app",
            "microservice",
            "data_pipeline",
            "mobile_app",
            "api_service",
            "monolith",
          ],
          description: "Type of system being designed",
        },
        components: {
          type: "string",
          description:
            "Comma-separated list of key components (e.g., 'API Gateway, Auth Service, PostgreSQL, Redis')",
        },
        description: {
          type: "string",
          description: "Brief description of what the system does",
        },
        scale: {
          type: "string",
          enum: ["small", "medium", "large", "enterprise"],
          description: "Expected scale of the system",
        },
      },
      required: ["system_name", "system_type", "description"],
    },
  },
  {
    name: "generate_technical_spec",
    description:
      "Generate a Technical Design Spec / Architecture Decision Record (ADR) for a feature or system change",
    inputSchema: {
      type: "object",
      properties: {
        feature_name: {
          type: "string",
          description: "Name of the feature or change",
        },
        context: {
          type: "string",
          description: "Background context and the problem being solved",
        },
        proposed_solution: {
          type: "string",
          description: "The proposed technical approach",
        },
        alternatives: {
          type: "string",
          description:
            "Alternatives considered (comma-separated or brief descriptions)",
        },
        tech_stack: {
          type: "string",
          description: "Technologies involved",
        },
      },
      required: ["feature_name", "context", "proposed_solution"],
    },
  },
  {
    name: "generate_api_design",
    description:
      "Generate a RESTful or GraphQL API design with endpoints, request/response schemas, error codes, and authentication notes",
    inputSchema: {
      type: "object",
      properties: {
        resource_name: {
          type: "string",
          description:
            "The primary resource name (e.g., 'User', 'Order', 'Product')",
        },
        api_style: {
          type: "string",
          enum: ["rest", "graphql", "grpc"],
          description: "API style (default: rest)",
        },
        operations: {
          type: "string",
          description:
            "Operations to include: CRUD or custom (e.g., 'create, read, update, delete, search')",
        },
        auth_type: {
          type: "string",
          enum: ["bearer_jwt", "api_key", "oauth2", "none"],
          description: "Authentication method",
        },
        versioning: {
          type: "boolean",
          description: "Whether to include API versioning (default: true)",
        },
      },
      required: ["resource_name"],
    },
  },
  {
    name: "generate_database_schema",
    description:
      "Generate a database schema design with table definitions, relationships, indexes, and migration notes",
    inputSchema: {
      type: "object",
      properties: {
        domain: {
          type: "string",
          description:
            "The domain or feature this schema supports (e.g., 'e-commerce orders', 'user management')",
        },
        entities: {
          type: "string",
          description:
            "Comma-separated list of entities/tables (e.g., 'User, Order, Product, LineItem')",
        },
        db_type: {
          type: "string",
          enum: ["postgresql", "mysql", "sqlite", "mongodb", "dynamodb"],
          description: "Target database type",
        },
        include_audit_fields: {
          type: "boolean",
          description:
            "Include created_at, updated_at, created_by audit fields",
        },
        include_soft_delete: {
          type: "boolean",
          description: "Include soft delete (deleted_at) pattern",
        },
      },
      required: ["domain", "entities"],
    },
  },
];

export function handleDesignTool(
  name: string,
  args: Record<string, unknown>
): string {
  switch (name) {
    case "generate_architecture_doc":
      return generateArchitectureDoc(args);
    case "generate_technical_spec":
      return generateTechnicalSpec(args);
    case "generate_api_design":
      return generateApiDesign(args);
    case "generate_database_schema":
      return generateDatabaseSchema(args);
    default:
      throw new Error(`Unknown design tool: ${name}`);
  }
}

function generateArchitectureDoc(args: Record<string, unknown>): string {
  const name = args.system_name as string;
  const type = args.system_type as string;
  const description = args.description as string;
  const components = args.components as string | undefined;
  const scale = (args.scale as string) || "medium";
  const date = new Date().toISOString().split("T")[0];

  const componentList = components
    ? components.split(",").map((c) => c.trim())
    : ["Frontend", "API Layer", "Database", "Cache"];

  let output = `# Architecture Document: ${name}\n`;
  output += `**Date:** ${date} | **Type:** ${type.replace("_", " ")} | **Scale:** ${scale}\n\n`;
  output += `---\n\n`;

  output += `## 1. Overview\n${description}\n\n`;

  output += `## 2. Architecture Diagram\n\n`;
  output += `\`\`\`mermaid\n`;
  output += `graph TD\n`;

  if (type === "microservice") {
    output += `    Client["🌐 Client / Browser"]\n`;
    output += `    GW["API Gateway"]\n`;
    componentList.forEach((c, i) => {
      output += `    S${i}["${c}"]\n`;
    });
    output += `    DB[("Database")]\n\n`;
    output += `    Client --> GW\n`;
    componentList.forEach((_, i) => {
      output += `    GW --> S${i}\n`;
    });
    output += `    S0 --> DB\n`;
  } else {
    output += `    Client["🌐 Client"]\n`;
    output += `    LB["Load Balancer"]\n`;
    componentList.forEach((c, i) => {
      output += `    C${i}["${c}"]\n`;
    });
    output += `    DB[("Primary DB")]\n`;
    output += `    Cache[("Cache")]\n\n`;
    output += `    Client --> LB\n`;
    output += `    LB --> C0\n`;
    for (let i = 1; i < componentList.length; i++) {
      output += `    C${i - 1} --> C${i}\n`;
    }
    output += `    C0 --> DB\n`;
    output += `    C0 --> Cache\n`;
  }
  output += `\`\`\`\n\n`;

  output += `## 3. Component Descriptions\n\n`;
  componentList.forEach((c) => {
    output += `### ${c}\n`;
    output += `- **Purpose:** [Describe the responsibility of ${c}]\n`;
    output += `- **Technology:** [Specify tech/framework]\n`;
    output += `- **Interfaces:** [Describe APIs or contracts exposed]\n`;
    output += `- **Dependencies:** [List upstream/downstream dependencies]\n\n`;
  });

  output += `## 4. Data Flow\n\n`;
  output += `\`\`\`mermaid\nsequenceDiagram\n`;
  output += `    participant C as Client\n`;
  output += `    participant A as API\n`;
  output += `    participant DB as Database\n\n`;
  output += `    C->>A: HTTP Request\n`;
  output += `    A->>A: Validate & Authorize\n`;
  output += `    A->>DB: Query\n`;
  output += `    DB-->>A: Result\n`;
  output += `    A-->>C: HTTP Response\n`;
  output += `\`\`\`\n\n`;

  output += `## 5. Technology Decisions\n\n`;
  output += `| Decision | Choice | Rationale | Alternatives Considered |\n`;
  output += `|----------|--------|-----------|------------------------|\n`;
  componentList.forEach((c) => {
    output += `| ${c} | [TBD] | [Rationale] | [Alternatives] |\n`;
  });
  output += `\n`;

  output += `## 6. Security Considerations\n`;
  output += `- [ ] Authentication and authorization strategy defined\n`;
  output += `- [ ] Data in transit encrypted (TLS 1.2+)\n`;
  output += `- [ ] Data at rest encrypted\n`;
  output += `- [ ] Secrets management (no hardcoded credentials)\n`;
  output += `- [ ] Input validation at API boundary\n`;
  output += `- [ ] Rate limiting and DDoS protection\n\n`;

  output += `## 7. Non-Functional Requirements\n`;
  const scaleTargets: Record<string, string> = {
    small: "100 req/s, 99.5% uptime",
    medium: "1,000 req/s, 99.9% uptime",
    large: "10,000 req/s, 99.95% uptime",
    enterprise: "100,000+ req/s, 99.99% uptime",
  };
  output += `- **Performance Target:** ${scaleTargets[scale]}\n`;
  output += `- **Latency:** p50 < 50ms, p95 < 200ms, p99 < 500ms\n`;
  output += `- **Disaster Recovery:** RPO [define], RTO [define]\n`;
  output += `- **Monitoring:** [Define observability strategy]\n\n`;

  output += `## 8. Deployment Architecture\n`;
  output += `- **Environment:** [ ] Cloud [ ] On-premise [ ] Hybrid\n`;
  output += `- **Containerization:** [ ] Docker [ ] Kubernetes [ ] None\n`;
  output += `- **CI/CD:** [Define pipeline]\n`;
  output += `- **Infrastructure as Code:** [Terraform / CDK / CloudFormation]\n\n`;

  output += `## 9. Open Questions\n`;
  output += `- [ ] [Question 1]\n`;
  output += `- [ ] [Question 2]\n\n`;

  output += `---\n*Document Owner: [Name] | Status: Draft | Review Date: [Date]*\n`;

  return output;
}

function generateTechnicalSpec(args: Record<string, unknown>): string {
  const feature = args.feature_name as string;
  const context = args.context as string;
  const solution = args.proposed_solution as string;
  const alternatives = args.alternatives as string | undefined;
  const techStack = args.tech_stack as string | undefined;
  const date = new Date().toISOString().split("T")[0];

  let output = `# Technical Design Spec: ${feature}\n\n`;
  output += `| | |\n|---|---|\n`;
  output += `| **Date** | ${date} |\n`;
  output += `| **Status** | Draft |\n`;
  output += `| **Author** | [Author] |\n`;
  output += `| **Reviewers** | [Names] |\n\n`;
  output += `---\n\n`;

  output += `## 1. Context & Problem Statement\n${context}\n\n`;

  output += `## 2. Goals\n`;
  output += `- [ ] [Primary goal derived from context]\n`;
  output += `- [ ] [Secondary goal]\n\n`;

  output += `## 3. Non-Goals\n`;
  output += `- [Explicitly out of scope]\n\n`;

  output += `## 4. Proposed Solution\n${solution}\n\n`;

  if (techStack) {
    output += `### Tech Stack\n`;
    techStack.split(",").forEach((t) => {
      output += `- ${t.trim()}\n`;
    });
    output += `\n`;
  }

  output += `### Implementation Plan\n`;
  output += `1. **Phase 1:** [Foundation / scaffolding]\n`;
  output += `2. **Phase 2:** [Core implementation]\n`;
  output += `3. **Phase 3:** [Integration & testing]\n`;
  output += `4. **Phase 4:** [Rollout & monitoring]\n\n`;

  output += `### Data Model Changes\n`;
  output += `\`\`\`sql\n-- Describe schema changes here\n-- ALTER TABLE ...\n\`\`\`\n\n`;

  output += `### API Changes\n`;
  output += `\`\`\`\n// Describe new or modified endpoints\n\`\`\`\n\n`;

  output += `## 5. Alternatives Considered\n\n`;
  if (alternatives) {
    alternatives.split(",").forEach((alt, i) => {
      output += `### Option ${i + 1}: ${alt.trim()}\n`;
      output += `- **Pros:** [List advantages]\n`;
      output += `- **Cons:** [List disadvantages]\n`;
      output += `- **Decision:** Not chosen because [reason]\n\n`;
    });
  } else {
    output += `### Option 1: [Alternative approach]\n`;
    output += `- **Pros:** [List advantages]\n`;
    output += `- **Cons:** [List disadvantages]\n`;
    output += `- **Decision:** Not chosen because [reason]\n\n`;
  }

  output += `## 6. Security & Privacy\n`;
  output += `- [ ] Does this change process PII? If yes, [describe handling]\n`;
  output += `- [ ] Authentication/authorization changes: [describe]\n`;
  output += `- [ ] New external dependencies: [security review required?]\n\n`;

  output += `## 7. Performance Impact\n`;
  output += `- **Expected latency impact:** [describe]\n`;
  output += `- **Database query analysis:** [describe N+1 risks, indexes needed]\n`;
  output += `- **Caching strategy:** [describe]\n\n`;

  output += `## 8. Testing Strategy\n`;
  output += `- [ ] Unit tests for [components]\n`;
  output += `- [ ] Integration tests for [integrations]\n`;
  output += `- [ ] Load testing for [performance-critical paths]\n\n`;

  output += `## 9. Rollout Plan\n`;
  output += `- [ ] Feature flag required: Yes / No\n`;
  output += `- [ ] Database migration strategy: [describe]\n`;
  output += `- [ ] Rollback plan: [describe]\n`;
  output += `- [ ] Monitoring: [metrics to watch post-deploy]\n\n`;

  output += `## 10. Open Questions\n`;
  output += `| Question | Owner | Status |\n`;
  output += `|----------|-------|--------|\n`;
  output += `| [Question] | [Name] | Open |\n\n`;

  output += `---\n*Approval: [ ] Engineering Lead [ ] Security [ ] Product*\n`;

  return output;
}

function generateApiDesign(args: Record<string, unknown>): string {
  const resource = args.resource_name as string;
  const style = (args.api_style as string) || "rest";
  const operations = (args.operations as string) || "create,read,update,delete";
  const auth = (args.auth_type as string) || "bearer_jwt";
  const versioning = args.versioning !== false;

  const base = versioning ? `/api/v1/${resource.toLowerCase()}s` : `/${resource.toLowerCase()}s`;
  const ops = operations.split(",").map((o) => o.trim().toLowerCase());

  let output = `# API Design: ${resource}\n\n`;
  output += `**Style:** ${style.toUpperCase()} | **Auth:** ${auth} | **Base Path:** \`${base}\`\n\n`;

  if (style === "rest") {
    output += `## Authentication\n`;
    if (auth === "bearer_jwt") {
      output += `All endpoints require \`Authorization: Bearer <token>\` header.\n\n`;
    } else if (auth === "api_key") {
      output += `All endpoints require \`X-API-Key: <key>\` header.\n\n`;
    }

    output += `## Endpoints\n\n`;

    if (ops.includes("create")) {
      output += `### POST ${base}\nCreate a new ${resource}.\n\n`;
      output += `**Request:**\n\`\`\`json\n{\n  "field1": "string",\n  "field2": "string"\n}\n\`\`\`\n\n`;
      output += `**Response 201:**\n\`\`\`json\n{\n  "id": "uuid",\n  "field1": "string",\n  "field2": "string",\n  "createdAt": "ISO8601",\n  "updatedAt": "ISO8601"\n}\n\`\`\`\n\n`;
    }

    if (ops.includes("read") || ops.includes("list")) {
      output += `### GET ${base}\nList all ${resource}s with pagination.\n\n`;
      output += `**Query Params:** \`page\`, \`limit\`, \`sort\`, \`filter\`\n\n`;
      output += `**Response 200:**\n\`\`\`json\n{\n  "data": [{ "id": "uuid", "field1": "string" }],\n  "pagination": { "page": 1, "limit": 20, "total": 100 }\n}\n\`\`\`\n\n`;

      output += `### GET ${base}/:id\nGet a single ${resource} by ID.\n\n`;
      output += `**Response 200:**\n\`\`\`json\n{\n  "id": "uuid",\n  "field1": "string",\n  "createdAt": "ISO8601"\n}\n\`\`\`\n\n`;
    }

    if (ops.includes("update")) {
      output += `### PUT ${base}/:id\nFull update a ${resource}.\n\n`;
      output += `### PATCH ${base}/:id\nPartial update a ${resource}.\n\n`;
      output += `**Request:**\n\`\`\`json\n{\n  "field1": "updated value"\n}\n\`\`\`\n\n`;
      output += `**Response 200:** Updated ${resource} object\n\n`;
    }

    if (ops.includes("delete")) {
      output += `### DELETE ${base}/:id\nDelete a ${resource} by ID.\n\n`;
      output += `**Response 204:** No content\n\n`;
    }

    if (ops.includes("search")) {
      output += `### GET ${base}/search\nSearch ${resource}s by query.\n\n`;
      output += `**Query Params:** \`q\` (search term), \`fields\` (comma-separated fields to search)\n\n`;
    }

    output += `## Error Responses\n\n`;
    output += `All errors follow this format:\n\`\`\`json\n{\n  "error": {\n    "code": "ERROR_CODE",\n    "message": "Human-readable message",\n    "details": {}\n  }\n}\n\`\`\`\n\n`;
    output += `| Status | Code | Description |\n`;
    output += `|--------|------|-------------|\n`;
    output += `| 400 | VALIDATION_ERROR | Request body failed validation |\n`;
    output += `| 401 | UNAUTHORIZED | Missing or invalid auth token |\n`;
    output += `| 403 | FORBIDDEN | Insufficient permissions |\n`;
    output += `| 404 | NOT_FOUND | ${resource} not found |\n`;
    output += `| 409 | CONFLICT | Duplicate resource |\n`;
    output += `| 422 | UNPROCESSABLE_ENTITY | Business logic violation |\n`;
    output += `| 429 | RATE_LIMIT_EXCEEDED | Too many requests |\n`;
    output += `| 500 | INTERNAL_ERROR | Unexpected server error |\n\n`;

    output += `## Rate Limiting\n`;
    output += `- Default: 1000 req/min per API key\n`;
    output += `- Write operations: 100 req/min\n`;
    output += `- Headers: \`X-RateLimit-Limit\`, \`X-RateLimit-Remaining\`, \`X-RateLimit-Reset\`\n`;
  } else if (style === "graphql") {
    output += `## Schema\n\n`;
    output += `\`\`\`graphql\ntype ${resource} {\n  id: ID!\n  # Add fields\n  createdAt: String!\n  updatedAt: String!\n}\n\n`;
    output += `type ${resource}Connection {\n  nodes: [${resource}!]!\n  pageInfo: PageInfo!\n  totalCount: Int!\n}\n\n`;
    output += `type Query {\n  ${resource.toLowerCase()}(id: ID!): ${resource}\n  ${resource.toLowerCase()}s(first: Int, after: String): ${resource}Connection!\n}\n\n`;
    output += `type Mutation {\n  create${resource}(input: Create${resource}Input!): ${resource}!\n  update${resource}(id: ID!, input: Update${resource}Input!): ${resource}!\n  delete${resource}(id: ID!): Boolean!\n}\n\`\`\`\n`;
  }

  return output;
}

function generateDatabaseSchema(args: Record<string, unknown>): string {
  const domain = args.domain as string;
  const entities = (args.entities as string).split(",").map((e) => e.trim());
  const dbType = (args.db_type as string) || "postgresql";
  const auditFields = args.include_audit_fields !== false;
  const softDelete = args.include_soft_delete === true;

  const auditCols = auditFields
    ? `    created_at    TIMESTAMP NOT NULL DEFAULT NOW(),\n    updated_at    TIMESTAMP NOT NULL DEFAULT NOW(),\n    created_by    UUID REFERENCES users(id),`
    : "";
  const softDeleteCol = softDelete
    ? `    deleted_at    TIMESTAMP,\n    deleted_by    UUID REFERENCES users(id),`
    : "";

  let output = `# Database Schema: ${domain}\n\n`;
  output += `**Database:** ${dbType} | **Domain:** ${domain}\n\n`;
  output += `---\n\n`;

  output += `## Entity Relationship Diagram\n\n`;
  output += `\`\`\`mermaid\nerDiagram\n`;
  entities.forEach((entity, i) => {
    const snaked = entity.replace(/\s+/g, "_").toLowerCase();
    output += `    ${snaked.toUpperCase()} {\n        uuid id PK\n        string field1\n        string field2\n    }\n`;
    if (i > 0) {
      const prev = entities[i - 1].replace(/\s+/g, "_").toLowerCase().toUpperCase();
      output += `    ${prev} ||--o{ ${snaked.toUpperCase()} : "has many"\n`;
    }
  });
  output += `\`\`\`\n\n`;

  output += `## Table Definitions\n\n`;
  entities.forEach((entity) => {
    const tableName = entity.replace(/\s+/g, "_").toLowerCase() + "s";
    output += `### \`${tableName}\`\n\n`;
    output += `\`\`\`sql\nCREATE TABLE ${tableName} (\n`;
    output += `    id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),\n`;
    output += `    -- [Add domain-specific columns here]\n`;
    if (auditFields) output += `${auditCols}\n`;
    if (softDelete) output += `${softDeleteCol}\n`;
    output += `);\n\`\`\`\n\n`;

    output += `**Indexes:**\n`;
    output += `\`\`\`sql\nCREATE INDEX idx_${tableName}_created_at ON ${tableName}(created_at);\n`;
    if (softDelete) {
      output += `CREATE INDEX idx_${tableName}_deleted_at ON ${tableName}(deleted_at) WHERE deleted_at IS NULL;\n`;
    }
    output += `-- Add more indexes based on query patterns\n\`\`\`\n\n`;
  });

  output += `## Migration Notes\n\n`;
  output += `\`\`\`sql\n-- Migration: 001_create_${domain.replace(/\s+/g, "_").toLowerCase()}_tables\n-- Direction: up\n\nBEGIN;\n\n-- Create tables (in dependency order)\n`;
  entities.forEach((entity) => {
    output += `-- CREATE TABLE ${entity.replace(/\s+/g, "_").toLowerCase()}s (...)\n`;
  });
  output += `\nCOMMIT;\n\`\`\`\n\n`;

  output += `## Query Patterns\n\n`;
  output += `Document expected query patterns to guide index strategy:\n\n`;
  entities.forEach((entity) => {
    const table = entity.replace(/\s+/g, "_").toLowerCase() + "s";
    output += `### ${entity} Queries\n`;
    output += `- \`SELECT * FROM ${table} WHERE id = $1\` — by primary key\n`;
    output += `- \`SELECT * FROM ${table} WHERE [filter] ORDER BY created_at DESC LIMIT $1\` — paginated list\n`;
    if (softDelete) {
      output += `- All queries should include \`AND deleted_at IS NULL\` for soft delete\n`;
    }
    output += `\n`;
  });

  return output;
}
