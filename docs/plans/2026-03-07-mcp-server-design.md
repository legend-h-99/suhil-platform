# Suhail MCP Server — Design Document

**Date:** 2026-03-07
**Status:** Approved
**Approach:** Standalone TypeScript MCP server (Approach A)

## Overview

A custom MCP server that exposes Suhail 2 platform data as tools accessible from Claude Code. The server uses a **Data Abstraction Layer** — currently backed by mock data, swappable to Supabase later by implementing the same `DataProvider` interface.

## Architecture

```
mcp-server/
├── package.json
├── tsconfig.json
├── src/
│   ├── index.ts                  # Entry point — stdio transport + tool registration
│   ├── data-layer/
│   │   ├── interface.ts          # DataProvider interface (abstract)
│   │   └── mock-provider.ts     # Mock data implementation
│   └── tools/
│       ├── trainees.ts           # 6 tools
│       ├── trainers.ts           # 5 tools
│       ├── departments.ts        # 4 tools
│       ├── curriculum.ts         # 4 tools
│       ├── quality.ts            # 3 tools
│       ├── finance.ts            # 3 tools
│       └── analytics.ts          # 3 tools
```

**Registration:** `.mcp.json` at project root registers the server for auto-start with Claude Code.

## Tools Inventory (28 tools)

### Trainees (6)
| Tool | Type | Description |
|------|------|-------------|
| `list_trainees` | Read | List with filters (dept, specialization, level, status, GPA range) |
| `get_trainee` | Read | Single trainee by ID |
| `search_trainees` | Read | Search by name or number |
| `add_trainee` | Write | Add new trainee |
| `update_trainee` | Write | Update trainee data |
| `get_trainee_stats` | Read | Aggregate stats (GPA distribution, status counts, level breakdown) |

### Trainers (5)
| Tool | Type | Description |
|------|------|-------------|
| `list_trainers` | Read | List with filters (dept, specialization, rating range) |
| `get_trainer` | Read | Single trainer by ID |
| `add_trainer` | Write | Add new trainer |
| `update_trainer` | Write | Update trainer data |
| `get_trainer_stats` | Read | Aggregate stats (qualifications, ratings, courses) |

### Departments & Specializations (4)
| Tool | Type | Description |
|------|------|-------------|
| `list_departments` | Read | All departments with stats |
| `list_specializations` | Read | Specializations, filterable by department |
| `get_department_detail` | Read | Department with its trainers & trainees |
| `update_department` | Write | Update department info |

### Curriculum (4)
| Tool | Type | Description |
|------|------|-------------|
| `list_curricula` | Read | All programs (INSA, INET, IPRG, NAMD) |
| `get_curriculum` | Read | Full program details + courses |
| `search_courses` | Read | Search courses by name or code |
| `get_course_detail` | Read | Course objectives, modules, references, assessment |

### Quality & Research (3)
| Tool | Type | Description |
|------|------|-------------|
| `get_quality_kpis` | Read | Overall quality metrics |
| `list_standards` | Read | NCAAA standards with scores |
| `list_research` | Read | Research projects + innovation proposals |

### Finance (3)
| Tool | Type | Description |
|------|------|-------------|
| `get_budget_summary` | Read | Budget (allocated/spent/utilization) |
| `list_transactions` | Read | Financial transactions |
| `list_purchase_orders` | Read | Purchase orders |

### Analytics (3)
| Tool | Type | Description |
|------|------|-------------|
| `get_institution_overview` | Read | College-wide overview |
| `get_dashboard_kpis` | Read | Key performance indicators |
| `generate_report` | Read | Aggregated report (academic/financial/quality) |

## Data Abstraction Layer

```typescript
interface DataProvider {
  // Trainees
  listTrainees(filter?: TraineeFilter): Promise<Trainee[]>;
  getTrainee(id: string): Promise<Trainee | null>;
  searchTrainees(query: string): Promise<Trainee[]>;
  addTrainee(data: NewTrainee): Promise<Trainee>;
  updateTrainee(id: string, data: Partial<Trainee>): Promise<Trainee>;
  getTraineeStats(): Promise<TraineeStats>;

  // Trainers
  listTrainers(filter?: TrainerFilter): Promise<Trainer[]>;
  getTrainer(id: string): Promise<Trainer | null>;
  addTrainer(data: NewTrainer): Promise<Trainer>;
  updateTrainer(id: string, data: Partial<Trainer>): Promise<Trainer>;
  getTrainerStats(): Promise<TrainerStats>;

  // Departments
  listDepartments(): Promise<Department[]>;
  listSpecializations(deptId?: string): Promise<Specialization[]>;
  getDepartmentDetail(id: string): Promise<DepartmentDetail | null>;
  updateDepartment(id: string, data: Partial<Department>): Promise<Department>;

  // Curriculum (read-only — sourced from static TS files)
  listCurricula(): Promise<CurriculumSummary[]>;
  getCurriculum(code: string): Promise<CurriculumData | null>;
  searchCourses(query: string): Promise<CurriculumCourse[]>;
  getCourseDetail(code: string): Promise<CurriculumCourse | null>;

  // Quality
  getQualityKPIs(): Promise<QualityKPIs>;
  listStandards(): Promise<Standard[]>;
  listResearch(): Promise<ResearchProject[]>;

  // Finance
  getBudgetSummary(): Promise<BudgetSummary>;
  listTransactions(): Promise<Transaction[]>;
  listPurchaseOrders(): Promise<PurchaseOrder[]>;

  // Analytics
  getInstitutionOverview(): Promise<InstitutionOverview>;
  getDashboardKPIs(): Promise<DashboardKPIs>;
  generateReport(type: 'academic' | 'financial' | 'quality'): Promise<Report>;
}
```

**MockProvider** implements this interface using in-memory arrays from `src/lib/mock/data.ts`. Write operations modify the in-memory arrays (changes persist until server restart).

**Future SupabaseProvider** would implement the same interface with actual database queries — zero changes to tools.

## Technology Stack

- **`@modelcontextprotocol/sdk`** — Official MCP server SDK
- **`tsx`** — Run TypeScript directly without compilation
- **`zod`** — Input validation for tool parameters
- **stdio transport** — Claude Code manages the process lifecycle

## Registration

`.mcp.json` at project root:
```json
{
  "suhail": {
    "command": "npx",
    "args": ["tsx", "mcp-server/src/index.ts"],
    "env": {
      "DATA_PROVIDER": "mock"
    }
  }
}
```

## Error Handling

- Invalid IDs return `{ error: "not_found", message: "..." }`
- Invalid filters are caught by Zod validation
- Write operations validate required fields before mutation
- All tools return structured JSON (never throw to MCP transport)

## Future Extensibility

1. **Supabase migration:** Create `SupabaseProvider` implementing `DataProvider`
2. **Authentication:** Add RBAC token in env vars, filter data by role
3. **Real-time:** Switch to SSE transport for live data push
4. **Webhooks:** Notify on write operations (trainee added, etc.)
