# Suhail MCP Server — Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a custom TypeScript MCP server exposing 28 tools for querying and managing Suhail 2 platform data (trainees, trainers, departments, curriculum, quality, finance, analytics).

**Architecture:** Standalone MCP server in `mcp-server/` using `@modelcontextprotocol/server` SDK v2 with stdio transport. Data layer abstraction (`DataProvider` interface) with `MockProvider` loading data from the main project's mock files via relative imports. Tool files grouped by domain.

**Tech Stack:** `@modelcontextprotocol/server`, `zod` (v4), `tsx`, TypeScript 5.x

---

## Task 1: Project Scaffolding

**Files:**
- Create: `mcp-server/package.json`
- Create: `mcp-server/tsconfig.json`
- Create: `mcp-server/src/index.ts` (minimal — just boots server)

**Step 1: Create package.json**

```json
{
  "name": "suhail-mcp-server",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "scripts": {
    "start": "tsx src/index.ts",
    "dev": "tsx watch src/index.ts"
  },
  "dependencies": {
    "@modelcontextprotocol/server": "^1.11.0",
    "zod": "^3.25.0"
  },
  "devDependencies": {
    "tsx": "^4.19.0",
    "typescript": "^5.7.0",
    "@types/node": "^22.0.0"
  }
}
```

**Step 2: Create tsconfig.json**

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "esModuleInterop": true,
    "strict": true,
    "skipLibCheck": true,
    "outDir": "dist",
    "rootDir": "src",
    "resolveJsonModule": true,
    "declaration": true,
    "paths": {
      "@app/*": ["../src/*"]
    }
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}
```

**Step 3: Create minimal index.ts**

```typescript
import { McpServer } from "@modelcontextprotocol/server";
import { StdioServerTransport } from "@modelcontextprotocol/server";

const server = new McpServer({
  name: "suhail",
  version: "1.0.0",
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Suhail MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
```

**Step 4: Install dependencies**

```bash
cd mcp-server && npm install
```

**Step 5: Test server boots**

```bash
cd mcp-server && echo '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2024-11-05","capabilities":{},"clientInfo":{"name":"test","version":"1.0.0"}}}' | npx tsx src/index.ts
```

Expected: JSON response with server capabilities (no crash).

**Step 6: Commit**

```bash
git add mcp-server/
git commit -m "feat(mcp): scaffold MCP server project with dependencies"
```

---

## Task 2: Data Layer — Interface + Types

**Files:**
- Create: `mcp-server/src/data-layer/types.ts`
- Create: `mcp-server/src/data-layer/interface.ts`

**Step 1: Create types.ts**

Define all entity types used by the DataProvider. These mirror the shapes in `src/lib/mock/data.ts`:

```typescript
// ─── Entity Types ─────────────────────────────────────────

export interface Department {
  id: string;
  name_ar: string;
  name_en: string;
  head_ar: string;
  head_en: string;
  trainers: number;
  trainees: number;
  specializations: number;
  status: string;
}

export interface Specialization {
  id: string;
  code: string;
  name_ar: string;
  name_en: string;
  dept_id: string;
  dept_ar: string;
  capacity: number;
  enrolled: number;
  levels: number;
  diploma: string;
  status: string;
}

export interface Trainer {
  id: string;
  name_ar: string;
  name_en: string;
  rank_ar: string;
  rank_en: string;
  dept_ar: string;
  specialization_ar: string;
  qualification: string;
  courses: number;
  rating: number;
  status: string;
}

export interface Trainee {
  id: string;
  name_ar: string;
  name_en: string;
  program_ar: string;
  program_en: string;
  level: number;
  gpa: number;
  status_ar: string;
  status_en: string;
}

export interface KPI {
  kpi_key: string;
  value: number;
  label_ar: string;
  label_en: string;
  metadata: Record<string, unknown>;
}

export interface LeaveRequest {
  id: string;
  employee_ar: string;
  employee_en: string;
  type_ar: string;
  type_en: string;
  from: string;
  to: string;
  days: number;
  status_ar: string;
  status_en: string;
}

export interface Budget {
  dept_ar: string;
  dept_en: string;
  allocated: number;
  spent: number;
  remaining: number;
  utilization: number;
}

export interface Transaction {
  id: string;
  desc_ar: string;
  desc_en: string;
  amount: number;
  type_ar: string;
  type_en: string;
  date: string;
  status_ar: string;
  status_en: string;
}

export interface PurchaseOrder {
  id: string;
  item_ar: string;
  item_en: string;
  qty: number;
  unit_price: number;
  total: number;
  status_ar: string;
  status_en: string;
}

export interface Standard {
  id: string;
  name_ar: string;
  name_en: string;
  score: number;
  status_ar: string;
  status_en: string;
}

export interface ResearchProject {
  id: string;
  title_ar: string;
  title_en: string;
  researcher_ar: string;
  status_ar: string;
  status_en: string;
  progress: number;
}

export interface InnovationProposal {
  id: string;
  title_ar: string;
  title_en: string;
  proposer_ar: string;
  status_ar: string;
  status_en: string;
}

export interface TrainingSection {
  id: string;
  course_ar: string;
  course_en: string;
  trainer_ar: string;
  trainer_id: string;
  specialization_id: string;
  day_ar: string;
  day_en: string;
  time: string;
  room: string;
  capacity: number;
  enrolled: number;
}

export interface Task {
  id: string;
  title_ar: string;
  title_en: string;
  assignee_ar: string;
  priority_ar: string;
  priority_en: string;
  due: string;
  status_ar: string;
  status_en: string;
  progress: number;
}

export interface Institution {
  name_ar: string;
  name_en: string;
  type_ar: string;
  city_ar: string;
  total_trainees: number;
  total_trainers: number;
  total_departments: number;
  total_specializations: number;
  accreditation_status_ar: string;
  established: string;
  dean_ar: string;
  dean_en: string;
}

// ─── Filter Types ─────────────────────────────────────────

export interface TraineeFilter {
  program_ar?: string;
  level?: number;
  status_en?: string;
  gpa_min?: number;
  gpa_max?: number;
  limit?: number;
}

export interface TrainerFilter {
  dept_ar?: string;
  specialization_ar?: string;
  rating_min?: number;
  qualification?: string;
  limit?: number;
}

// ─── Stats Types ──────────────────────────────────────────

export interface TraineeStats {
  total: number;
  by_status: Record<string, number>;
  by_level: Record<number, number>;
  by_program: Record<string, number>;
  avg_gpa: number;
  gpa_distribution: { range: string; count: number }[];
}

export interface TrainerStats {
  total: number;
  by_department: Record<string, number>;
  by_qualification: Record<string, number>;
  avg_rating: number;
  total_courses: number;
}

export interface Report {
  type: "academic" | "financial" | "quality";
  generated_at: string;
  data: Record<string, unknown>;
}
```

**Step 2: Create interface.ts**

```typescript
import type {
  Department, Specialization, Trainer, Trainee,
  KPI, Budget, Transaction, PurchaseOrder,
  Standard, ResearchProject, InnovationProposal,
  TrainingSection, Task, Institution,
  TraineeFilter, TrainerFilter,
  TraineeStats, TrainerStats, Report,
} from "./types.js";

// Re-use curriculum types from main project
import type { CurriculumData, CurriculumCourse } from "../../src/lib/curriculum/types.js";

export interface CurriculumSummary {
  code: string;
  nameAr: string;
  nameEn: string;
  totalCourses: number;
  totalCreditHours: number;
  durationSemesters: number;
}

export interface DepartmentDetail extends Department {
  trainers_list: Trainer[];
  specializations_list: Specialization[];
}

export interface DataProvider {
  // ── Trainees ──
  listTrainees(filter?: TraineeFilter): Promise<Trainee[]>;
  getTrainee(id: string): Promise<Trainee | null>;
  searchTrainees(query: string): Promise<Trainee[]>;
  addTrainee(data: Omit<Trainee, "id">): Promise<Trainee>;
  updateTrainee(id: string, data: Partial<Trainee>): Promise<Trainee | null>;
  getTraineeStats(): Promise<TraineeStats>;

  // ── Trainers ──
  listTrainers(filter?: TrainerFilter): Promise<Trainer[]>;
  getTrainer(id: string): Promise<Trainer | null>;
  addTrainer(data: Omit<Trainer, "id">): Promise<Trainer>;
  updateTrainer(id: string, data: Partial<Trainer>): Promise<Trainer | null>;
  getTrainerStats(): Promise<TrainerStats>;

  // ── Departments ──
  listDepartments(): Promise<Department[]>;
  listSpecializations(deptId?: string): Promise<Specialization[]>;
  getDepartmentDetail(id: string): Promise<DepartmentDetail | null>;
  updateDepartment(id: string, data: Partial<Department>): Promise<Department | null>;

  // ── Curriculum (read-only) ──
  listCurricula(): Promise<CurriculumSummary[]>;
  getCurriculum(code: string): Promise<CurriculumData | null>;
  searchCourses(query: string): Promise<CurriculumCourse[]>;
  getCourseDetail(code: string): Promise<CurriculumCourse | null>;

  // ── Quality ──
  getQualityKPIs(): Promise<Record<string, unknown>>;
  listStandards(): Promise<Standard[]>;
  listResearch(): Promise<{ projects: ResearchProject[]; innovations: InnovationProposal[] }>;

  // ── Finance ──
  getBudgetSummary(): Promise<Budget[]>;
  listTransactions(): Promise<Transaction[]>;
  listPurchaseOrders(): Promise<PurchaseOrder[]>;

  // ── Analytics ──
  getInstitutionOverview(): Promise<Institution>;
  getDashboardKPIs(): Promise<KPI[]>;
  generateReport(type: "academic" | "financial" | "quality"): Promise<Report>;
}
```

**Step 3: Commit**

```bash
git add mcp-server/src/data-layer/
git commit -m "feat(mcp): define DataProvider interface and entity types"
```

---

## Task 3: Mock Data Provider

**Files:**
- Create: `mcp-server/src/data-layer/mock-provider.ts`

This is the largest file. It implements `DataProvider` using in-memory arrays imported from the main project.

**Step 1: Write MockProvider**

The provider imports all `MOCK_*` constants from `../../src/lib/mock/data.ts` and all curriculum data from `../../src/lib/curriculum/index.ts`. Each method filters/searches the in-memory arrays.

Key implementation patterns:
- `listTrainees(filter)` — apply optional filters (program, level, status, GPA range, limit)
- `searchTrainees(query)` — case-insensitive match on name_ar, name_en, id
- `addTrainee(data)` — generate next ID (`t-{max+1}`), push to array, return new record
- `updateTrainee(id, data)` — find by id, merge fields, return updated or null
- `getTraineeStats()` — compute from current array state (counts, averages, distributions)
- `listCurricula()` — map `ALL_CURRICULA` to summaries
- `getCurriculum(code)` — lookup in `ALL_CURRICULA` by key
- `searchCourses(query)` — search across all curricula's courses
- `generateReport(type)` — aggregate relevant data based on report type

Write operations mutate the in-memory arrays (changes last until server restart).

**Step 2: Commit**

```bash
git add mcp-server/src/data-layer/mock-provider.ts
git commit -m "feat(mcp): implement MockProvider with full CRUD operations"
```

---

## Task 4: Tool Registration Helpers

**Files:**
- Create: `mcp-server/src/tools/register.ts`

A helper that takes the server + provider and registers all tools. Each domain file exports a `register*Tools(server, provider)` function.

```typescript
import type { McpServer } from "@modelcontextprotocol/server";
import type { DataProvider } from "../data-layer/interface.js";

import { registerTraineeTools } from "./trainees.js";
import { registerTrainerTools } from "./trainers.js";
import { registerDepartmentTools } from "./departments.js";
import { registerCurriculumTools } from "./curriculum.js";
import { registerQualityTools } from "./quality.js";
import { registerFinanceTools } from "./finance.js";
import { registerAnalyticsTools } from "./analytics.js";

export function registerAllTools(server: McpServer, provider: DataProvider) {
  registerTraineeTools(server, provider);
  registerTrainerTools(server, provider);
  registerDepartmentTools(server, provider);
  registerCurriculumTools(server, provider);
  registerQualityTools(server, provider);
  registerFinanceTools(server, provider);
  registerAnalyticsTools(server, provider);
}
```

**Commit:**

```bash
git add mcp-server/src/tools/register.ts
git commit -m "feat(mcp): add tool registration orchestrator"
```

---

## Task 5: Trainee Tools (6 tools)

**Files:**
- Create: `mcp-server/src/tools/trainees.ts`

**Tools:**

1. **`list_trainees`** — Filter by program, level, status, GPA range. Params: `{ program_ar?, level?, status_en?, gpa_min?, gpa_max?, limit? }`
2. **`get_trainee`** — By ID. Params: `{ id }`
3. **`search_trainees`** — By name/ID query. Params: `{ query }`
4. **`add_trainee`** — All fields except id. Params: `{ name_ar, name_en, program_ar, program_en, level, gpa, status_ar, status_en }`
5. **`update_trainee`** — Partial update. Params: `{ id, ...partial fields }`
6. **`get_trainee_stats`** — No params. Returns aggregated statistics.

Each tool uses `server.registerTool(name, { description, inputSchema: z.object({...}) }, handler)`.

Handler pattern:
```typescript
async (params) => {
  const result = await provider.listTrainees(params);
  return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
}
```

**Commit:**

```bash
git add mcp-server/src/tools/trainees.ts
git commit -m "feat(mcp): add trainee tools (list, get, search, add, update, stats)"
```

---

## Task 6: Trainer Tools (5 tools)

**Files:**
- Create: `mcp-server/src/tools/trainers.ts`

**Tools:**

1. **`list_trainers`** — Filter by dept, specialization, rating, qualification. Params: `{ dept_ar?, specialization_ar?, rating_min?, qualification?, limit? }`
2. **`get_trainer`** — By ID. Params: `{ id }`
3. **`add_trainer`** — All fields except id. Params: `{ name_ar, name_en, rank_ar, rank_en, dept_ar, specialization_ar, qualification, courses, rating, status }`
4. **`update_trainer`** — Partial update. Params: `{ id, ...partial fields }`
5. **`get_trainer_stats`** — No params.

**Commit:**

```bash
git add mcp-server/src/tools/trainers.ts
git commit -m "feat(mcp): add trainer tools (list, get, add, update, stats)"
```

---

## Task 7: Department Tools (4 tools)

**Files:**
- Create: `mcp-server/src/tools/departments.ts`

**Tools:**

1. **`list_departments`** — No params. Returns all departments with stats.
2. **`list_specializations`** — Optional dept filter. Params: `{ dept_id? }`
3. **`get_department_detail`** — Enriched department with trainers + specializations. Params: `{ id }`
4. **`update_department`** — Partial update. Params: `{ id, ...partial fields }`

**Commit:**

```bash
git add mcp-server/src/tools/departments.ts
git commit -m "feat(mcp): add department & specialization tools"
```

---

## Task 8: Curriculum Tools (4 tools)

**Files:**
- Create: `mcp-server/src/tools/curriculum.ts`

**Tools:**

1. **`list_curricula`** — No params. Returns program summaries (code, name, course count, credit hours).
2. **`get_curriculum`** — Full program details. Params: `{ code }` (INSA, INET, IPRG, NAMD)
3. **`search_courses`** — Cross-program course search. Params: `{ query }`
4. **`get_course_detail`** — Single course with modules, objectives, references. Params: `{ code }`

**Commit:**

```bash
git add mcp-server/src/tools/curriculum.ts
git commit -m "feat(mcp): add curriculum & course tools"
```

---

## Task 9: Quality Tools (3 tools)

**Files:**
- Create: `mcp-server/src/tools/quality.ts`

**Tools:**

1. **`get_quality_kpis`** — Overall quality metrics from MOCK_QUALITY_KPIS.
2. **`list_standards`** — NCAAA standards with scores from MOCK_STANDARDS.
3. **`list_research`** — Projects + innovation proposals from MOCK_RESEARCH_PROJECTS + MOCK_INNOVATION_PROPOSALS.

**Commit:**

```bash
git add mcp-server/src/tools/quality.ts
git commit -m "feat(mcp): add quality, standards, and research tools"
```

---

## Task 10: Finance Tools (3 tools)

**Files:**
- Create: `mcp-server/src/tools/finance.ts`

**Tools:**

1. **`get_budget_summary`** — Budget data from MOCK_BUDGETS.
2. **`list_transactions`** — Financial transactions from MOCK_TRANSACTIONS.
3. **`list_purchase_orders`** — Purchase orders from MOCK_PURCHASE_ORDERS.

**Commit:**

```bash
git add mcp-server/src/tools/finance.ts
git commit -m "feat(mcp): add finance tools (budget, transactions, purchase orders)"
```

---

## Task 11: Analytics Tools (3 tools)

**Files:**
- Create: `mcp-server/src/tools/analytics.ts`

**Tools:**

1. **`get_institution_overview`** — College-wide data from MOCK_INSTITUTION.
2. **`get_dashboard_kpis`** — KPI snapshots from MOCK_KPIS.
3. **`generate_report`** — Aggregated report. Params: `{ type: "academic" | "financial" | "quality" }`. Compiles relevant data into a structured report.

**Commit:**

```bash
git add mcp-server/src/tools/analytics.ts
git commit -m "feat(mcp): add analytics tools (overview, KPIs, reports)"
```

---

## Task 12: Wire Everything in index.ts

**Files:**
- Modify: `mcp-server/src/index.ts`

**Step 1: Update index.ts to connect provider + tools**

```typescript
import { McpServer, StdioServerTransport } from "@modelcontextprotocol/server";
import { MockProvider } from "./data-layer/mock-provider.js";
import { registerAllTools } from "./tools/register.js";

const server = new McpServer({
  name: "suhail",
  version: "1.0.0",
});

const provider = new MockProvider();
registerAllTools(server, provider);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Suhail MCP Server running on stdio — 28 tools registered");
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
```

**Step 2: Commit**

```bash
git add mcp-server/src/index.ts
git commit -m "feat(mcp): wire provider and all tools in server entry point"
```

---

## Task 13: Register with Claude Code + Smoke Test

**Files:**
- Create: `.mcp.json` (project root)

**Step 1: Create .mcp.json**

```json
{
  "mcpServers": {
    "suhail": {
      "command": "npx",
      "args": ["tsx", "mcp-server/src/index.ts"],
      "cwd": "/Volumes/Extreme SSD 1/saas-w-5m/mcp-server"
    }
  }
}
```

**Step 2: Add mcp-server/node_modules to .gitignore**

Append to `.gitignore`:
```
# mcp server
mcp-server/node_modules/
mcp-server/dist/
```

**Step 3: Smoke test — send MCP tools/list request**

```bash
cd "/Volumes/Extreme SSD 1/saas-w-5m/mcp-server" && echo '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2024-11-05","capabilities":{},"clientInfo":{"name":"test","version":"1.0.0"}}}
{"jsonrpc":"2.0","id":2,"method":"tools/list","params":{}}' | npx tsx src/index.ts
```

Expected: Response listing all 28 tools with their schemas.

**Step 4: Test a read tool**

```bash
echo '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2024-11-05","capabilities":{},"clientInfo":{"name":"test","version":"1.0.0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized","params":{}}
{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"list_departments","arguments":{}}}' | npx tsx src/index.ts
```

Expected: JSON with 6 departments.

**Step 5: Final commit**

```bash
cd "/Volumes/Extreme SSD 1/saas-w-5m"
git add .mcp.json .gitignore mcp-server/
git commit -m "feat(mcp): register Suhail MCP server with Claude Code

28 tools covering trainees, trainers, departments, curriculum, quality,
finance, and analytics. Uses mock data provider with DataProvider
abstraction for future Supabase migration."
```

---

## Parallelization Strategy

Tasks can be parallelized as follows:

- **Sequential (must be in order):** Task 1 → Task 2 → Task 3 → Task 4
- **Parallel (after Task 4):** Tasks 5, 6, 7, 8, 9, 10, 11 (all tool files are independent)
- **Sequential (after all tools):** Task 12 → Task 13

```
Task 1 (scaffold)
  → Task 2 (types + interface)
    → Task 3 (mock provider)
      → Task 4 (register helper)
        → Tasks 5-11 IN PARALLEL (7 tool files)
          → Task 12 (wire index.ts)
            → Task 13 (register + smoke test)
```
