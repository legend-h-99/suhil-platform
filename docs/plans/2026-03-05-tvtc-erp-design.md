# TVTC Category A Technical College — SaaS ERP Full System Design

> **Date**: 2026-03-05
> **Stack**: Next.js 15 (App Router) + Supabase (PostgreSQL + Auth + Realtime) + Vercel
> **Architecture**: Modular Monolith, Multi-Tenant
> **Source Document**: المهام والوصف الوظيفي — وثيقة تصنيف وشبكة المنشآت التدريبية (TVTC)
> **Languages**: Arabic (Primary RTL) + English

---

## Table of Contents

1. [Organizational Hierarchy Extracted](#1-organizational-hierarchy)
2. [System Modules (15 Systems)](#2-system-modules)
3. [Core Entities & ERD](#3-core-entities)
4. [RBAC — Roles, Permissions Matrix](#4-rbac)
5. [Workflows & Business Rules](#5-workflows)
6. [Dashboards & KPIs](#6-dashboards)
7. [AI Agents & Chatbot Design](#7-ai-agents)
8. [Multi-Tenant Architecture](#8-multi-tenant)
9. [Database Schema (Supabase SQL)](#9-database-schema)
10. [API Design](#10-api-design)
11. [AI Orchestration Agents Plan](#11-ai-orchestration)

---

## 1. Organizational Hierarchy

Extracted from the document — 28 positions across 4 tiers:

### Tier 0: Governance (الحوكمة)
| Position Center (المركز الوظيفي) | Job Title (المسمى) | System Role ID |
|---|---|---|
| مجلس المنشأة التدريبية | رئيس | `council_chair` |
| أمانة المجلس | أمين | `council_secretary` |

### Tier 1: Executive Leadership (القيادة التنفيذية)
| Position Center | Job Title | System Role ID |
|---|---|---|
| العمادة | عميد كلية | `dean` |
| إدارة المعهد | مدير معهد | `institute_director` |
| السكرتارية | سكرتير | `secretary` |

### Tier 2: Vice-Deanships & Directors (الوكالات والإدارات)
| Position Center | Job Title | System Role ID |
|---|---|---|
| وكالة شؤون المدربين | وكيل | `vd_trainers` |
| وكالة شؤون المتدربين | وكيل | `vd_trainees` |
| وكالة الجودة | وكيل | `vd_quality` |
| إدارة الخدمات المساندة | مدير | `dir_support_services` |

### Tier 3: Department Heads & Coordinators (رؤساء الأقسام والمنسقون)
| Position Center | Job Title | System Role ID |
|---|---|---|
| الأقسام التدريبية | رئيس | `dept_head_training` |
| قسم التدرب الإلكتروني ومصادر التدريب | رئيس | `dept_head_elearning` |
| وحدة المناهج والإشراف التخصصي | منسق | `coord_curriculum` |
| قسم تدريب البنات بالسجون | رئيس | `dept_head_prison_training` |
| قسم القبول والتسجيل | رئيس | `dept_head_admissions` |
| وحدة الخدمات الإرشادية | منسق | `coord_counseling` |
| وحدة الأنشطة | منسق | `coord_activities` |
| قسم التنسيق الوظيفي | رئيس | `dept_head_career` |
| وحدة التنسيق الوظيفي | منسق | `coord_career` |
| وحدة التدريب التعاوني | منسق | `coord_coop_training` |
| قسم الشؤون المالية | رئيس | `dept_head_finance` |
| قسم الشؤون الإدارية | رئيس | `dept_head_admin` |
| قسم الخدمات العامة | رئيس | `dept_head_general_services` |
| وحدة ضبط الجودة | منسق | `coord_quality` |
| مركز البحث والابتكار التقني | رئيس | `head_research_center` |
| مركز خدمة المجتمع والتدريب المستمر الفرعي | رئيس | `head_community_center` |
| وحدة الرقابة | منسق | `coord_oversight` |
| وحدة الاتصال المؤسسي | منسق | `coord_comms` |
| وحدة تقنية المعلومات | منسق | `coord_it` |

### Tier 4: Operational Staff (الموظفون التشغيليون)
| Position Center | Job Title | System Role ID |
|---|---|---|
| المحاسبة | محاسب | `accountant` |
| أمانة المستودع | أمين مستودع | `warehouse_keeper` |
| أمانة الصندوق | أمين صندوق | `cashier` |
| وحدة الاتصالات الإدارية | منسق | `coord_admin_comms` |
| شؤون الموظفين | مدقق شؤون موظفين | `hr_auditor` |
| وحدة الأمن | منسق | `coord_security` |
| وحدة المرافق والصيانة | منسق | `coord_facilities` |
| وحدة الصحة والسلامة المهنية | منسق | `coord_health_safety` |
| العيادة الطبية | طبيب | `doctor` |

---

## 2. System Modules (15 Systems)

### Core College Systems (9 أنظمة أساسية)

#### Module 1: `governance` — نظام الحوكمة ومجلس الكلية
**Purpose**: Manage college councils, branch councils, institute councils — meetings, agendas, decisions, approvals.
**Key Entities**: `Council`, `CouncilMeeting`, `AgendaItem`, `Decision`, `CouncilMember`
**Key Duties from Document**:
- إعداد الاجتماعات وتحديد المواعيد وجدول الأعمال
- تسجيل وقائع الجلسة وإعداد المحاضر
- إعداد القرارات والتوصيات بعد مصادقة الرئيس
- الرفع بالخطة التشغيلية، خطة القبول، خطط التدريب التعاوني
- اعتماد نتائج الخريجين، طلبات إعادة القيد، تقارير الأداء

#### Module 2: `deanship` — نظام العمادة والوكالات
**Purpose**: Dean's office operations, vice-deanship coordination, internal assignments, performance evaluation.
**Key Entities**: `InternalAssignment`, `PerformanceEvaluation`, `Committee`, `LeaveRequest`, `OperationalPlan`
**Key Duties from Document**:
- اعتماد منح الإجازات بأنواعها
- ترشيح الوكلاء ورؤساء الأقسام
- اعتماد تقييم الأداء الوظيفي
- تشكيل لجان العمل
- إعداد الخطط التشغيلية والبرامج التنفيذية
- اعتماد جداول أعضاء هيئة التدريب

#### Module 3: `admissions` — نظام القبول والتسجيل
**Purpose**: Trainee admission, registration, specialization assignment, transfers, re-enrollment.
**Key Entities**: `Application`, `Enrollment`, `SpecializationTransfer`, `ReEnrollment`, `GraduationCertificate`
**Key Duties from Document**:
- استقبال ملفات المتدربين المستجدين وتسجيلهم وتثبيتهم في التخصصات
- تحويل المتدربين بين التخصصات بناء على رغبتهم وتحقق الشروط
- عقد اجتماع إعادة القيد
- تنفيذ انتقال متدرب من وإلى المنشأة التدريبية
- طي قيد المتدربين المنقطعين
- إنهاء إجراءات التخرج واعتماد النتائج من مجلس المنشأة
- تنفيذ العقوبات الصادرة من اللجنة التأديبية

#### Module 4: `trainees` — نظام شؤون المتدربين
**Purpose**: Trainee affairs management (excluding registration stages), counseling, activities, cooperative training coordination.
**Key Entities**: `Trainee`, `TraineeRecord`, `DisciplinaryAction`, `CounselingSession`, `Activity`
**Key Duties from Document**:
- الإشراف ومتابعة أعمال قسم القبول والتسجيل
- الإشراف ومتابعة أعمال وحدة التوجيه والإرشاد
- الإشراف ومتابعة أعمال وحدة الأنشطة
- الإشراف ومتابعة أعمال مركز الموهوبين
- الإشراف ومتابعة أعمال وحدة التدريب التعاوني
- التنسيق مع الجهات الخارجية لإيجاد فرص تدريب

#### Module 5: `hr` — نظام شؤون الموظفين والموارد البشرية
**Purpose**: Employee management, hiring, file management, attendance, training needs, discipline.
**Key Entities**: `Employee`, `EmployeeFile`, `Attendance`, `TrainingNeed`, `InternalTraining`
**Key Duties from Document**:
- تنظيم إجراءات تعيين الموظفين الجدد ومتابعة استكمالها
- الإشراف على تنظيم ومتابعة جميع القضايا الخاصة بشؤون الموظفين
- الإشراف على تنظيم ملفات الموظفين وفهرستها
- الإشراف على متابعة الانضباط العام والالتزام بالدوام
- دراسة الاحتياجات التدريبية وإعداد خطط التدريب الداخلي

#### Module 6: `finance` — نظام الشؤون المالية والمحاسبة
**Purpose**: Accounting, treasury, warehouse, procurement — budget management, expenditure tracking.
**Key Entities**: `Budget`, `Transaction`, `Invoice`, `PurchaseOrder`, `WarehouseItem`, `Fund`, `Cheque`
**Sub-units from Document**:
- **المحاسبة**: تحرير سندات الصرف، إصدار الشيكات، تحضير التقارير المالية، تنظيم الغلاصمة
- **أمانة الصندوق**: استلام النقد والشيكات، صرف المخصصات المالية، إعداد الموقف المالي الشهري
- **صندوق المتدربين**: تقديم الإعانات والقروض المالية، تأمين الأجهزة، جوائز المتفوقين
- **أمانة المستودع**: تصنيف اللوازم وتوفيرها، جرد اللوازم، حصر الاحتياجات
- **مأمور المشتريات**: استلام طلبات التوريدات، التواصل مع الموردين، تحضير طلبات الشراء

#### Module 7: `general-services` — نظام الخدمات العامة
**Purpose**: Facilities, security, health & safety, medical clinic management.
**Key Entities**: `MaintenanceRequest`, `SecurityLog`, `SafetyInspection`, `MedicalRecord`, `EmergencyPlan`
**Sub-units from Document**:
- **المرافق والصيانة**: صيانة المكاتب والجدران والأرضيات والأبواب ودورات المياه
- **وحدة الأمن**: تنظيم حركة السير، فتح بوابة دخول السيارات
- **الصحة والسلامة المهنية**: خطة تشغيلية سنوية، التأكد من وسائل الوقاية، إعداد خطط الطوارئ، إعداد دليل السلامة
- **العيادة الطبية**: الكشف على الحالات المرضية، جولات تفقدية، طلب الأدوية، دورات إسعافية

#### Module 8: `cooperative-training` — نظام التدريب التعاوني
**Purpose**: Cooperative training placement, company coordination, supervisor assignment, evaluation.
**Key Entities**: `CoopPlacement`, `TrainingCompany`, `Supervisor`, `CoopEvaluation`, `TrainingReport`
**Key Duties from Document**:
- إعداد خطة فصلية حسب عدد الخريجين لجميع التخصصات
- حصر الشركات والجهات المراد تدريب المتدربين بها
- حصر عدد كافٍ من المدربين للإشراف
- تجهيز ملف المتدرب حسب النماذج الخاصة بالتدريب
- توزيع المشرفين على المتدربين ومتابعتهم
- الإشراف على نتائج التدريب وضمان تقديم المتدرب لتقرير التدريب وتقييمه

#### Module 9: `activities` — نظام الأنشطة والخدمات الإرشادية
**Purpose**: Student activities, counseling services, gifted center, behavioral support.
**Key Entities**: `ActivityEvent`, `CounselingCase`, `BehavioralReport`, `GiftedProgram`
**Key Duties from Document**:
- **وحدة الأنشطة**: إعداد خطة سنوية، رعاية النشاط المنهجي واللامنهجي، تنفيذ برامج النشاط
- **الخدمات الإرشادية**: تهيئة المتدربين المستجدين، تقديم المشورة والمساعدة الاجتماعية والنفسية، رعاية المتدربين ذوي التحصيل المتدني، دراسة الظواهر السلوكية

---

### Additional Systems (6 أنظمة إضافية)

#### Module 10: `tasks` — نظام المهام
**Purpose**: Central task management engine used by ALL modules.
**Key Entities**: `Task`, `TaskAssignment`, `TaskComment`, `TaskAttachment`, `TaskTimeline`
**Features**:
- تكليفات اللجان ومتابعتها
- مهام الخطط التشغيلية وربطها بنسب الإنجاز
- مهام وظيفية مرتبطة بكل دور من الوثيقة
- تتبع المواعيد النهائية والتصعيد التلقائي
- ربط المهام بالأنظمة الأخرى (cross-module task linking)

#### Module 11: `reports` — نظام التقارير
**Purpose**: Centralized reporting engine — operational, financial, performance reports.
**Key Entities**: `ReportTemplate`, `ReportInstance`, `ReportSchedule`, `KPI`, `KPITarget`
**Report Types from Document**:
- تقارير الخطط التشغيلية ونسب الإنجاز
- تقرير الإنجاز السنوي للمنشأة التدريبية (مطلوب من كل وحدة)
- التقارير المالية الدورية
- تقارير مستويات الإنجاز والأداء للكلية
- تقارير فصلية وسنوية لعمادة الكلية

#### Module 12: `data` — نظام البيانات المركزي
**Purpose**: Central data layer, data models, integrations, data warehouse.
**Key Entities**: `DataSource`, `DataPipeline`, `DataModel`, `DataExport`
**Features**:
- طبقة مركزية لإدارة البيانات والنماذج
- Data Warehouse/Lake layer (Supabase PostgreSQL + materialized views)
- تكاملات مع أنظمة خارجية (TVTC central systems)
- إدارة النماذج والاستمارات الرقمية

#### Module 13: `dashboards` — نظام لوحات المعلومات
**Purpose**: Interactive dashboards for different management levels.
**Key Entities**: `Dashboard`, `Widget`, `DashboardLayout`, `DashboardPermission`
**Dashboard Levels**:
- **مستوى المؤسسة/المنطقة**: نظرة عامة على جميع الكليات
- **مستوى العميد**: KPIs كلية كاملة، نسب إنجاز الخطط، حالة الميزانية
- **مستوى الوكلاء**: أداء الأقسام التابعة، مؤشرات الجودة، حالة المهام
- **مستوى رؤساء الأقسام**: تفاصيل تشغيلية، أداء المدربين، نتائج المتدربين
- **مستوى المنسقين**: مهام الوحدة، تقارير فورية

#### Module 14: `ai` — نظام الذكاء الاصطناعي
**Purpose**: AI-powered recommendations, predictive analytics, decision support.
**Key Entities**: `AIModel`, `Prediction`, `Recommendation`, `AnalyticsJob`
**Features**:
- **محرك التوصيات**: اقتراح خطط القبول بناء على البيانات التاريخية
- **تحليل الطاقة الاستيعابية**: تنبؤ بالأعداد المثلى لكل تخصص
- **تحليل العوائد المالية**: تحليل كفاءة الإنفاق ومقترحات التحسين
- **تنبؤات الأداء**: توقع نتائج المتدربين بناء على أنماط الحضور والدرجات
- **دعم اتخاذ القرار**: تحليلات لمجلس الكلية قبل اجتماعاته

#### Module 15: `ai-chatbot` — نظام الشات بوت والمحادثة الذكية
**Purpose**: Bilingual intelligent assistant for staff and trainees.
**Key Entities**: `ChatSession`, `ChatMessage`, `ChatContext`, `FAQEntry`
**Features**:
- استعلام عن الأنظمة والإجراءات والخطط والجداول
- دعم اللغة العربية والإنجليزية
- ربط مع جميع الأنظمة الـ 14 الأخرى للاستعلام
- سياق ذكي حسب دور المستخدم (متدرب يسأل مختلف عن وكيل)
- RAG-based retrieval من الوثائق والأنظمة واللوائح

---

## 3. Core Entities & ERD

### Shared/Core Entities (used across all modules)

```
┌─────────────────────────────────────────────────────────────┐
│                    CORE ENTITIES                             │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Tenant ──────┐                                             │
│  (الكلية)      │                                             │
│               ▼                                             │
│  Organization ─── OrganizationUnit ─── Position             │
│  (المنشأة)       (الوحدة التنظيمية)     (المركز الوظيفي)     │
│                        │                    │               │
│                        ▼                    ▼               │
│                   Department ──────── UserRole              │
│                   (القسم)              (الدور)               │
│                        │                    │               │
│                        ▼                    ▼               │
│                     User ◄──────────── RolePermission       │
│                  (المستخدم)           (صلاحية الدور)          │
│                     │  │                                    │
│                     │  └──► AuditLog                        │
│                     │       (سجل التدقيق)                    │
│                     ▼                                       │
│              OperationalPlan ──► Task ──► Report            │
│              (الخطة التشغيلية)  (المهمة)  (التقرير)           │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### Core Entity Definitions

#### `tenants` — المستأجرون (Multi-tenant)
```sql
- id: UUID PK
- name_ar: TEXT NOT NULL          -- اسم الكلية بالعربي
- name_en: TEXT                   -- English name
- type: ENUM('college','branch','institute')  -- كلية، فرع، معهد
- category: ENUM('A','B','C')    -- فئة المنشأة
- region_id: UUID FK             -- المنطقة
- parent_tenant_id: UUID FK      -- للفروع: الكلية الأم
- settings: JSONB                -- إعدادات خاصة بالمنشأة
- created_at, updated_at
```

#### `users` — المستخدمون
```sql
- id: UUID PK (Supabase Auth)
- tenant_id: UUID FK
- employee_id: TEXT UNIQUE       -- الرقم الوظيفي
- name_ar: TEXT NOT NULL
- name_en: TEXT
- email: TEXT UNIQUE
- phone: TEXT
- national_id: TEXT
- user_type: ENUM('employee','trainee','external')
- is_active: BOOLEAN DEFAULT true
- created_at, updated_at
```

#### `roles` — الأدوار
```sql
- id: UUID PK
- tenant_id: UUID FK
- role_key: TEXT NOT NULL         -- e.g. 'dean', 'vd_trainers'
- name_ar: TEXT NOT NULL
- name_en: TEXT
- tier: INTEGER                  -- 0=governance, 1=executive, 2=vd, 3=dept, 4=staff
- parent_role_id: UUID FK        -- التسلسل الهرمي
- is_system_role: BOOLEAN        -- أدوار النظام الأساسية
```

#### `permissions` — الصلاحيات
```sql
- id: UUID PK
- module: TEXT NOT NULL           -- e.g. 'governance', 'finance'
- action: TEXT NOT NULL           -- e.g. 'create', 'read', 'update', 'delete', 'approve'
- resource: TEXT NOT NULL         -- e.g. 'operational_plan', 'leave_request'
- name_ar: TEXT
- name_en: TEXT
- category: ENUM('admin','financial','technical')  -- من الوثيقة
```

#### `role_permissions` — صلاحيات الأدوار
```sql
- role_id: UUID FK
- permission_id: UUID FK
- constraints: JSONB             -- e.g. {"max_amount": 100000, "scope": "own_department"}
- PRIMARY KEY (role_id, permission_id)
```

#### `user_roles` — أدوار المستخدمين
```sql
- user_id: UUID FK
- role_id: UUID FK
- org_unit_id: UUID FK           -- الوحدة التنظيمية المرتبطة
- is_primary: BOOLEAN
- start_date: DATE
- end_date: DATE                 -- للتكليف المؤقت
- PRIMARY KEY (user_id, role_id, org_unit_id)
```

#### `org_units` — الوحدات التنظيمية
```sql
- id: UUID PK
- tenant_id: UUID FK
- name_ar: TEXT NOT NULL
- name_en: TEXT
- type: ENUM('deanship','vice_deanship','department','unit','center','committee')
- parent_id: UUID FK
- head_user_id: UUID FK          -- رئيس/مدير الوحدة
- sort_order: INTEGER
```

#### `operational_plans` — الخطط التشغيلية
```sql
- id: UUID PK
- tenant_id: UUID FK
- org_unit_id: UUID FK
- academic_year: TEXT             -- e.g. '1447-1448'
- title_ar: TEXT NOT NULL
- status: ENUM('draft','submitted','approved','in_progress','completed')
- submitted_by: UUID FK
- approved_by: UUID FK
- approved_at: TIMESTAMPTZ
- completion_percentage: DECIMAL(5,2) DEFAULT 0
- created_at, updated_at
```

#### `tasks` — المهام
```sql
- id: UUID PK
- tenant_id: UUID FK
- module: TEXT                    -- النظام المرتبط
- title_ar: TEXT NOT NULL
- title_en: TEXT
- description: TEXT
- type: ENUM('operational_plan','committee','assignment','recurring','ad_hoc')
- priority: ENUM('low','medium','high','urgent')
- status: ENUM('pending','in_progress','completed','overdue','cancelled')
- assigned_to: UUID FK
- assigned_by: UUID FK
- org_unit_id: UUID FK
- operational_plan_id: UUID FK   -- ربط بالخطة التشغيلية
- due_date: DATE
- completed_at: TIMESTAMPTZ
- parent_task_id: UUID FK        -- للمهام الفرعية
- created_at, updated_at
```

### Module-Specific Entities

#### Governance Module
```sql
councils:
  - id, tenant_id, type(college/branch/institute), name_ar, name_en, is_active

council_members:
  - council_id, user_id, role(chair/secretary/member/external), start_date, end_date

council_meetings:
  - id, council_id, meeting_number, date, location, status(scheduled/in_progress/completed/cancelled)

agenda_items:
  - id, meeting_id, title_ar, description, type(discussion/approval/information), sort_order

council_decisions:
  - id, meeting_id, agenda_item_id, decision_text_ar, status(pending/approved/rejected/escalated)
  - escalated_to: TEXT  -- e.g. 'regional_director'
  - requires_regional_approval: BOOLEAN

meeting_minutes:
  - id, meeting_id, content, signed_by_chair: BOOLEAN, distributed_at
```

#### Admissions Module
```sql
applications:
  - id, tenant_id, trainee_id, academic_year, semester
  - specialization_id, status(new/accepted/rejected/waitlisted)
  - admission_plan_id

enrollments:
  - id, trainee_id, specialization_id, semester, status(active/suspended/withdrawn/graduated)
  - enrollment_date, expected_graduation_date

specialization_transfers:
  - id, trainee_id, from_specialization_id, to_specialization_id
  - reason, status(pending/approved/rejected), approved_by

re_enrollments:
  - id, trainee_id, meeting_id, status, reason

disciplinary_actions:
  - id, trainee_id, type, description, committee_decision, date_issued
```

#### Finance Module
```sql
budgets:
  - id, tenant_id, fiscal_year, total_amount, status(draft/approved/active)

budget_items:
  - id, budget_id, category, allocated_amount, spent_amount

transactions:
  - id, tenant_id, type(income/expense), amount, description
  - budget_item_id, approved_by, transaction_date

purchase_orders:
  - id, tenant_id, vendor_id, total_amount, status
  - requires_committee_approval: BOOLEAN  -- if > threshold

cheques:
  - id, tenant_id, amount, payee, cheque_number, status, fund_id

fund_accounts:
  - id, tenant_id, type(trainee_fund/college_surplus/community_service)
  - balance, last_reconciled_at

warehouse_items:
  - id, tenant_id, name_ar, category, quantity, unit
  - min_stock_level, location

warehouse_transactions:
  - id, item_id, type(in/out/adjustment), quantity, date, reason
```

#### Trainers Affairs Module (via `deanship` + `hr`)
```sql
trainers:
  - id, user_id, specialization_id, rank, employment_type
  - teaching_load_max, current_load

training_schedules:
  - id, tenant_id, trainer_id, semester, schedule_data: JSONB
  - approved_by, approved_at

trainer_evaluations:
  - id, trainer_id, evaluator_id, period, scores: JSONB
  - training_needs: TEXT[]

trainer_visits:  -- زيارات إشرافية
  - id, trainer_id, visitor_id, visit_date, notes, recommendations
```

#### Cooperative Training Module
```sql
coop_placements:
  - id, trainee_id, company_id, supervisor_id
  - start_date, end_date, status(planned/active/completed/cancelled)

training_companies:
  - id, tenant_id, name_ar, name_en, sector, city
  - contact_person, contact_phone, is_active

coop_supervisors:
  - id, user_id, max_trainees, current_count

coop_evaluations:
  - id, placement_id, evaluator_type(supervisor/company), scores: JSONB
  - report_submitted: BOOLEAN, final_grade
```

#### General Services Module
```sql
maintenance_requests:
  - id, tenant_id, location, description, priority
  - status(submitted/in_progress/completed), assigned_to

security_logs:
  - id, tenant_id, log_type(vehicle_entry/incident/patrol), timestamp, details

safety_inspections:
  - id, tenant_id, inspector_id, date, area, findings: JSONB
  - compliance_status, corrective_actions

medical_records:
  - id, patient_id, patient_type(trainee/trainer/employee)
  - visit_date, diagnosis, treatment, referral_needed: BOOLEAN

emergency_plans:
  - id, tenant_id, plan_type, version, content, last_drill_date
```

---

## 4. RBAC — Roles & Permissions Matrix

### Permission Categories (from Document)

Based on the document's explicit separation:

**A. Administrative & Technical Permissions (الصلاحيات الإدارية والفنية)**
| Permission Key | Name AR | Applicable Roles |
|---|---|---|
| `approve_leave` | اعتماد منح الإجازات | dean, institute_director |
| `nominate_leadership` | ترشيح الوكلاء ورؤساء الأقسام | dean, institute_director |
| `approve_performance_eval` | اعتماد تقييم الأداء الوظيفي | dean, institute_director |
| `form_committee` | تشكيل لجان العمل | dean, institute_director |
| `approve_schedules` | اعتماد جداول هيئة التدريب | dean, institute_director |
| `approve_internal_assignment` | اعتماد قرارات التكليف الداخلي | dean, institute_director |
| `prepare_operational_plan` | إعداد الخطط التشغيلية | dean, institute_director |
| `approve_graduation_results` | اعتماد نتائج الخريجين | council_chair (via council) |
| `approve_admission_plan` | اعتماد خطة القبول | council_chair (via council, escalate to regional) |
| `approve_coop_training_plan` | اعتماد خطط التدريب التعاوني | council_chair (via council, escalate to regional) |
| `approve_specialization_change` | الرفع بافتتاح/إلغاء التخصصات | council_chair (escalate to regional) |
| `approve_mou` | التوقيع على مذكرات التفاهم | dean, institute_director |

**B. Financial Permissions (الصلاحيات المالية)**
| Permission Key | Name AR | Applicable Roles | Constraints |
|---|---|---|---|
| `issue_travel_order` | إصدار أمر الإركاب | dean, institute_director | Saudi Airlines / shortest route |
| `approve_direct_purchase` | اعتماد التأمين المباشر من السلف | dean, institute_director | via purchase committee, within allocated budget |
| `approve_training_supplies` | التأمين المباشر للاحتياجات التدريبية | dean, institute_director | within college need and allocated budget |
| `approve_scrap_sale` | اعتماد عمليات بيع الرجيع | council | max 100,000 SAR, coordinate with equipment dept |
| `approve_insurance` | اعتماد التأمين المباشر للاحتياجات | council | max 100,000 SAR |
| `approve_surplus_spending` | اعتماد الصرف من فائض الكلية | council | for community service, per regulations |

### Role-Module Access Matrix

| Role | GOV | DEAN | ADM | TRN | HR | FIN | GEN | COOP | ACT | TASK | RPT | DATA | DASH | AI | CHAT |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| council_chair | FULL | R | R | R | R | R | R | R | R | R | FULL | R | FULL | R | R |
| council_secretary | FULL | R | - | - | - | - | - | - | - | R | R | - | R | - | R |
| dean | R/A | FULL | FULL | FULL | FULL | A | A | A | A | FULL | FULL | R | FULL | R | R |
| institute_director | R/A | FULL | FULL | FULL | FULL | A | A | A | A | FULL | FULL | R | FULL | R | R |
| vd_trainers | - | R | - | - | R | - | - | - | - | RW | R | R | R | R | R |
| vd_trainees | - | R | RW | RW | - | - | - | RW | RW | RW | R | R | R | R | R |
| vd_quality | - | R | - | - | - | - | - | - | - | RW | RW | R | R | R | R |
| dir_support_services | - | R | - | - | RW | RW | RW | - | - | RW | R | R | R | - | R |
| dept_head_* | - | R | OWN | OWN | OWN | - | - | OWN | OWN | RW | R | R | R | R | R |
| coord_* | - | - | OWN | OWN | OWN | - | - | OWN | OWN | RW | R | - | R | - | R |
| staff (accountant, etc.) | - | - | - | - | - | OWN | OWN | - | - | OWN | OWN | - | OWN | - | R |

**Legend**: FULL=all CRUD+approve, A=approve only, RW=read+write, R=read, OWN=own unit only, -=no access

---

## 5. Workflows & Business Rules

### Workflow 1: Operational Plan Lifecycle (الخطة التشغيلية)
```
[Draft] ──► [Submitted to VD] ──► [VD Review]
                                      │
                            ┌─────────┴─────────┐
                            ▼                   ▼
                      [Return for              [Forward to
                       Revision]                Dean]
                                                │
                                                ▼
                                          [Dean Review]
                                                │
                                    ┌───────────┴───────────┐
                                    ▼                       ▼
                              [Return for             [Submit to
                               Revision]               Council]
                                                        │
                                                        ▼
                                                  [Council Approval]
                                                        │
                                                        ▼
                                                  [Escalate to
                                                   Regional Dir]
                                                        │
                                                        ▼
                                                  [Approved/Active]
                                                        │
                                                        ▼
                                              [Execution & Tracking]
                                                        │
                                                        ▼
                                              [Annual Achievement
                                                   Report]
```

### Workflow 2: Financial Approval (الاعتماد المالي)
```
[Request Created] ──► [Amount Check]
                           │
              ┌────────────┴────────────┐
              ▼                         ▼
        [≤ Budget Limit]          [> Budget Limit]
              │                         │
              ▼                         ▼
        [Dept Head Approve]       [Escalate to Dean]
              │                         │
              ▼                         ▼
        [Finance Dept Process]    [Dean Review]
              │                         │
              ▼                    ┌────┴────┐
        [Execute]                  ▼         ▼
                              [Approve]  [Reject]
                                  │
                                  ▼
                          [> 100K SAR?]
                                  │
                        ┌─────────┴─────────┐
                        ▼                   ▼
                   [≤ 100K]            [> 100K]
                        │                   │
                        ▼                   ▼
                   [Execute]          [Escalate to
                                      Regional Dir]
```

### Workflow 3: Trainee Admission (القبول)
```
[Application Received] ──► [Verify Documents]
                                │
                     ┌──────────┴──────────┐
                     ▼                     ▼
               [Documents OK]        [Incomplete]
                     │                     │
                     ▼                     ▼
               [Check Capacity]      [Return to
                     │                Applicant]
                     ▼
               [Assign Specialization]
                     │
                     ▼
               [Enrollment Confirmed]
                     │
                     ▼
               [Schedule Generated]
```

### Workflow 4: Leave Request (طلب الإجازة)
```
[Request Submitted] ──► [Dept Head Review]
                              │
                    ┌─────────┴─────────┐
                    ▼                   ▼
              [Recommend]          [Reject]
                    │
                    ▼
              [Dean/Director Approval]
                    │
              ┌─────┴─────┐
              ▼           ▼
         [Approve]   [Reject]
              │
              ▼
         [HR Processing]
              │
              ▼
         [Leave Active]
```

### Workflow 5: Council Decision (قرار المجلس)
```
[Agenda Item Proposed] ──► [Secretary Prepares]
                                │
                                ▼
                          [Meeting Scheduled]
                                │
                                ▼
                          [Discussion in Meeting]
                                │
                          ┌─────┴─────┐
                          ▼           ▼
                    [Approved]   [Deferred]
                          │
                    ┌─────┴─────┐
                    ▼           ▼
              [Internal     [Requires Regional
               Action]       Director Approval]
                                │
                                ▼
                          [Escalated & Tracked]
                                │
                          ┌─────┴─────┐
                          ▼           ▼
                    [Regional     [Regional
                     Approved]     Returned]
```

### Business Rules Engine (from Document)

```typescript
// Financial threshold rules
const FINANCIAL_RULES = {
  scrap_sale_max: 100_000,           // بيع الرجيع
  direct_insurance_max: 100_000,      // التأمين المباشر
  requires_purchase_committee: true,  // لجنة الشراء
  travel_rule: 'shortest_route_economy', // أقصر خط سير
};

// Escalation rules
const ESCALATION_RULES = {
  operational_plan: ['dept_head', 'vd', 'dean', 'council', 'regional_director'],
  admission_plan: ['vd_trainees', 'dean', 'council', 'regional_director'],
  graduation_results: ['dept_head', 'council'],  // اعتماد نتائج الخريجين
  new_specialization: ['dean', 'council', 'regional_director'],
  mou_signing: ['dean'], // no financial obligations
  budget_approval: ['dept_head_finance', 'dir_support_services', 'dean'],
};

// Recurring obligations (every unit must do these)
const UNIVERSAL_OBLIGATIONS = [
  'prepare_annual_operational_plan',
  'execute_and_track_plan',
  'participate_in_annual_achievement_report',
];
```

---

## 6. Dashboards & KPIs

### Dashboard Level 1: Dean's Dashboard (لوحة العميد)
| KPI | Source Module | Calculation |
|---|---|---|
| نسبة إنجاز الخطة التشغيلية | tasks + operational_plans | completed_tasks / total_tasks * 100 |
| نسبة القبول vs الطاقة الاستيعابية | admissions | enrolled / capacity * 100 |
| نسبة التوظيف بعد التخرج | cooperative_training | employed_graduates / total_graduates * 100 |
| الموقف المالي | finance | budget_spent / budget_total * 100 |
| عدد القرارات المعلقة | governance | pending_decisions.count |
| تقييم أداء المدربين | trainers | avg(evaluation_scores) |
| نسبة الحضور (متدربين) | trainees | present_days / total_days * 100 |
| عدد المهام المتأخرة | tasks | overdue_tasks.count |

### Dashboard Level 2: Vice-Dean's Dashboard (لوحة الوكيل)
| KPI | For VD Trainers | For VD Trainees | For VD Quality |
|---|---|---|---|
| Primary | أداء المدربين | نسبة القبول والتسجيل | نسبة تحقيق معايير الجودة |
| Secondary | نسبة تغطية الجداول | عدد الحالات التأديبية | عدد خطط التحسين المنجزة |
| Tertiary | تقييمات الزيارات الإشرافية | رضا المتدربين | نتائج المؤشرات الإلكترونية |

### Dashboard Level 3: Department Head Dashboard (لوحة رئيس القسم)
- مهام القسم وحالتها
- أداء المدربين في القسم
- نتائج المتدربين بالتخصصات
- حالة التدريب التعاوني
- مستلزمات التدريب ومخاطر السلامة

### Widget Types
```typescript
type WidgetType =
  | 'metric_card'        // رقم واحد + نسبة تغيير
  | 'progress_bar'       // نسبة إنجاز
  | 'pie_chart'          // توزيع نسبي
  | 'bar_chart'          // مقارنة
  | 'line_chart'         // اتجاه زمني
  | 'table'              // جدول بيانات
  | 'calendar'           // أحداث ومواعيد
  | 'task_list'          // قائمة مهام
  | 'approval_queue'     // طابور الاعتمادات
  | 'map'                // خريطة (للفروع)
```

---

## 7. AI Agents & Chatbot Design

### AI System Architecture

```
┌─────────────────────────────────────────────────┐
│              AI ORCHESTRATION LAYER              │
├─────────────────────────────────────────────────┤
│                                                 │
│  ┌──────────────┐  ┌──────────────┐            │
│  │ Recommendation│  │  Predictive  │            │
│  │    Engine     │  │  Analytics   │            │
│  └──────┬───────┘  └──────┬───────┘            │
│         │                  │                    │
│         ▼                  ▼                    │
│  ┌──────────────────────────────┐              │
│  │     Claude API (LLM Core)    │              │
│  └──────────────┬───────────────┘              │
│                  │                              │
│         ┌───────┴───────┐                      │
│         ▼               ▼                      │
│  ┌──────────────┐ ┌──────────────┐             │
│  │   Chatbot    │ │   Decision   │             │
│  │  Interface   │ │   Support    │             │
│  └──────────────┘ └──────────────┘             │
│                                                 │
│  ┌──────────────────────────────────────┐      │
│  │        RAG Knowledge Base            │      │
│  │  (Regulations, Policies, Procedures) │      │
│  └──────────────────────────────────────┘      │
│                                                 │
└─────────────────────────────────────────────────┘
```

### AI Feature Specifications

#### 1. Admission Plan Recommender
- **Input**: Historical admission data, capacity, job market data
- **Output**: Recommended admission numbers per specialization
- **Model**: Claude API with structured output + PostgreSQL analytics queries

#### 2. Performance Predictor
- **Input**: Trainee attendance, grades, behavioral records
- **Output**: Risk score (dropout probability), recommended interventions
- **Model**: Claude API analysis + statistical models in Supabase Edge Functions

#### 3. Financial Analytics
- **Input**: Budget data, spending patterns, revenue from community service
- **Output**: Spending efficiency analysis, budget reallocation suggestions
- **Model**: Claude API with financial context + materialized views

#### 4. Council Decision Support
- **Input**: Agenda items, historical decisions, related regulations
- **Output**: Background analysis, similar past decisions, impact assessment
- **Model**: RAG over regulations + Claude analysis

### Chatbot Specification

```typescript
interface ChatbotConfig {
  languages: ['ar', 'en'];
  persona: {
    ar: 'مساعد الكلية الذكي';
    en: 'Smart College Assistant';
  };
  contextAware: true;  // adapts based on user role
  modules: [
    'faq',              // أسئلة شائعة
    'system_query',     // استعلام عن الأنظمة
    'task_helper',      // مساعدة في المهام
    'report_generator', // توليد تقارير سريعة
    'procedure_guide',  // دليل الإجراءات
  ];
  ragSources: [
    'regulations',      // الأنظمة واللوائح
    'procedures',       // الإجراءات
    'operational_plans', // الخطط التشغيلية
    'meeting_minutes',  // محاضر الاجتماعات
  ];
}
```

**Example Interactions**:
- متدرب: "متى موعد التدريب التعاوني؟" → يسترجع من الجداول
- وكيل: "كم نسبة إنجاز الخطة التشغيلية للقسم الكهربائي؟" → يستعلم من نظام المهام
- عميد: "لخص لي أهم نقاط اجتماع المجلس الأخير" → يسترجع من محاضر الاجتماعات
- محاسب: "ما هو المبلغ المتبقي من بند التشغيل؟" → يستعلم من نظام المالية

---

## 8. Multi-Tenant Architecture

### Tenant Isolation Strategy

Using **Supabase Row-Level Security (RLS)** with `tenant_id` on every table:

```sql
-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Policy: Users can only see data from their tenant
CREATE POLICY "tenant_isolation" ON users
  FOR ALL
  USING (tenant_id = (SELECT tenant_id FROM users WHERE id = auth.uid()));

-- Policy: Admins at parent tenant can see child tenants (for branches)
CREATE POLICY "parent_tenant_access" ON users
  FOR SELECT
  USING (
    tenant_id IN (
      SELECT id FROM tenants
      WHERE id = current_user_tenant_id()
         OR parent_tenant_id = current_user_tenant_id()
    )
  );
```

### Tenant Types
```
TVTC (المؤسسة)
├── Region (المنطقة)
│   ├── Technical College - Category A (كلية تقنية فئة أ) ← PRIMARY TENANT
│   │   ├── College Branch (فرع كلية) ← SUB-TENANT
│   │   └── Prison Training Dept (قسم تدريب السجون) ← SUB-TENANT
│   ├── Industrial Institute (معهد صناعي) ← PRIMARY TENANT
│   │   └── Prison Institute (معهد سجن) ← SUB-TENANT
│   └── Architecture Institute (معهد عمارة) ← PRIMARY TENANT
```

---

## 9. Database Schema Summary

### Table Count by Module

| Module | Tables | Key Tables |
|---|---|---|
| Core (Auth/RBAC/Tenant) | 8 | tenants, users, roles, permissions, role_permissions, user_roles, org_units, audit_log |
| Governance | 5 | councils, council_members, council_meetings, agenda_items, council_decisions |
| Deanship | 4 | committees, committee_members, internal_assignments, performance_evaluations |
| Admissions | 5 | applications, enrollments, specialization_transfers, re_enrollments, graduation_certificates |
| Trainees | 4 | trainees, trainee_records, disciplinary_actions, trainee_documents |
| HR | 5 | employees, employee_files, attendance, training_needs, internal_trainings |
| Finance | 8 | budgets, budget_items, transactions, purchase_orders, cheques, fund_accounts, warehouse_items, warehouse_transactions |
| General Services | 5 | maintenance_requests, security_logs, safety_inspections, medical_records, emergency_plans |
| Cooperative Training | 4 | coop_placements, training_companies, coop_supervisors, coop_evaluations |
| Activities | 4 | activity_events, counseling_cases, behavioral_reports, gifted_programs |
| Tasks | 4 | tasks, task_assignments, task_comments, task_attachments |
| Reports | 4 | report_templates, report_instances, kpis, kpi_targets |
| Data | 3 | data_sources, data_pipelines, data_exports |
| Dashboards | 4 | dashboards, widgets, dashboard_layouts, dashboard_permissions |
| AI/Chatbot | 4 | chat_sessions, chat_messages, ai_recommendations, faq_entries |
| **Total** | **~67 tables** | |

---

## 10. API Design

### API Structure (Next.js App Router)

```
app/
├── api/
│   ├── auth/                    # Supabase Auth handlers
│   ├── governance/
│   │   ├── councils/route.ts    # CRUD councils
│   │   ├── meetings/route.ts    # CRUD meetings
│   │   └── decisions/route.ts   # CRUD decisions + approval workflow
│   ├── admissions/
│   │   ├── applications/route.ts
│   │   ├── enrollments/route.ts
│   │   └── transfers/route.ts
│   ├── trainees/
│   │   └── [id]/route.ts
│   ├── hr/
│   │   ├── employees/route.ts
│   │   └── attendance/route.ts
│   ├── finance/
│   │   ├── budgets/route.ts
│   │   ├── transactions/route.ts
│   │   ├── purchase-orders/route.ts
│   │   └── warehouse/route.ts
│   ├── general-services/
│   │   ├── maintenance/route.ts
│   │   └── safety/route.ts
│   ├── cooperative-training/
│   │   ├── placements/route.ts
│   │   └── companies/route.ts
│   ├── tasks/
│   │   ├── route.ts             # CRUD tasks
│   │   └── assignments/route.ts
│   ├── reports/
│   │   ├── generate/route.ts
│   │   └── kpis/route.ts
│   ├── dashboards/
│   │   └── widgets/route.ts
│   ├── ai/
│   │   ├── chat/route.ts        # Chatbot endpoint
│   │   ├── recommend/route.ts   # Recommendations
│   │   └── analyze/route.ts     # Analytics
│   └── workflows/
│       └── approve/route.ts     # Universal approval engine
```

### Key Server Actions

```typescript
// Approval workflow - universal
'use server'
async function submitForApproval(params: {
  entityType: string;      // 'operational_plan' | 'leave_request' | 'purchase_order' ...
  entityId: string;
  currentStep: string;
  action: 'approve' | 'reject' | 'escalate';
  comment?: string;
}) { /* ... */ }

// Financial threshold check
async function checkFinancialThreshold(params: {
  amount: number;
  type: 'scrap_sale' | 'direct_purchase' | 'insurance';
  requesterId: string;
}) { /* returns: { allowed: boolean, requiresEscalation: boolean, escalateTo: string } */ }
```

---

## 11. AI Orchestration Agents Plan

### Agent Group for System Construction

```yaml
Agent 1 - Document Analysis Agent:
  role: "Parse the TVTC document and extract structured data"
  output:
    - roles.json (28 roles with hierarchy)
    - duties.json (200+ duties mapped to roles and modules)
    - authorities.json (80+ authorities with constraints)
    - org_structure.json (organizational tree)
  tools: [Read, Grep, Write]

Agent 2 - Domain Modeling Agent:
  role: "Generate database schema from extracted data"
  input: Agent 1 outputs
  output:
    - supabase/migrations/001_core_schema.sql
    - supabase/migrations/002_governance.sql
    - supabase/migrations/003_admissions.sql
    - supabase/migrations/004_trainees.sql
    - supabase/migrations/005_hr.sql
    - supabase/migrations/006_finance.sql
    - supabase/migrations/007_general_services.sql
    - supabase/migrations/008_coop_training.sql
    - supabase/migrations/009_activities.sql
    - supabase/migrations/010_tasks.sql
    - supabase/migrations/011_reports.sql
    - supabase/migrations/012_data.sql
    - supabase/migrations/013_dashboards.sql
    - supabase/migrations/014_ai_chatbot.sql
    - supabase/seed/roles_permissions.sql
  tools: [Write, Bash]

Agent 3 - API & Workflow Agent:
  role: "Generate API routes and workflow state machines"
  input: Schema from Agent 2
  output:
    - src/modules/*/api/ (API routes per module)
    - src/core/workflows/ (approval engine)
    - src/core/rbac/ (permission checking middleware)
  tools: [Write, Read]
  parallel_with: Agent 4

Agent 4 - UI/UX Agent:
  role: "Generate React components, layouts, dashboards"
  input: Schema from Agent 2 + API specs from Agent 3
  output:
    - src/app/(dashboard)/ (all page layouts)
    - src/components/ (shared UI components)
    - src/modules/*/components/ (module-specific components)
  tools: [Write, Read]
  parallel_with: Agent 3

Agent 5 - AI & Reports Agent:
  role: "Build AI integration, chatbot, and reporting engine"
  input: Full system context
  output:
    - src/modules/ai/ (AI service layer)
    - src/modules/ai-chatbot/ (chatbot implementation)
    - src/modules/reports/ (report templates and engine)
    - src/modules/dashboards/ (widget data providers)
  tools: [Write, Read, WebSearch]
  depends_on: [Agent 3, Agent 4]
```

### Execution Sequence

```
Phase 1 (Sequential):
  Agent 1 → Document Analysis → outputs JSON data models

Phase 2 (Sequential):
  Agent 2 → Database Schema Generation → outputs SQL migrations

Phase 3 (Parallel):
  Agent 3 → API & Workflows  ┐
                              ├── run concurrently
  Agent 4 → UI Components    ┘

Phase 4 (Sequential):
  Agent 5 → AI + Reports + Chatbot (uses outputs from 3 & 4)

Phase 5 (Integration):
  All agents verify cross-module integration
  Run tests and fix issues
```

---

## Appendix A: File Structure

```
src/
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   └── layout.tsx
│   ├── (dashboard)/
│   │   ├── layout.tsx                    # RTL Arabic layout + sidebar
│   │   ├── page.tsx                      # Main dashboard (role-based)
│   │   ├── governance/
│   │   │   ├── councils/page.tsx
│   │   │   ├── meetings/[id]/page.tsx
│   │   │   └── decisions/page.tsx
│   │   ├── admissions/
│   │   │   ├── applications/page.tsx
│   │   │   ├── enrollments/page.tsx
│   │   │   └── transfers/page.tsx
│   │   ├── trainees/
│   │   │   ├── page.tsx
│   │   │   └── [id]/page.tsx
│   │   ├── trainers/
│   │   │   ├── page.tsx
│   │   │   ├── schedules/page.tsx
│   │   │   └── evaluations/page.tsx
│   │   ├── hr/
│   │   │   ├── employees/page.tsx
│   │   │   └── attendance/page.tsx
│   │   ├── finance/
│   │   │   ├── budgets/page.tsx
│   │   │   ├── transactions/page.tsx
│   │   │   ├── purchase-orders/page.tsx
│   │   │   └── warehouse/page.tsx
│   │   ├── general-services/
│   │   │   ├── maintenance/page.tsx
│   │   │   ├── security/page.tsx
│   │   │   ├── safety/page.tsx
│   │   │   └── clinic/page.tsx
│   │   ├── cooperative-training/
│   │   │   ├── placements/page.tsx
│   │   │   └── companies/page.tsx
│   │   ├── activities/
│   │   │   ├── events/page.tsx
│   │   │   └── counseling/page.tsx
│   │   ├── tasks/page.tsx
│   │   ├── reports/page.tsx
│   │   ├── dashboards/page.tsx
│   │   ├── ai/
│   │   │   ├── chat/page.tsx
│   │   │   └── analytics/page.tsx
│   │   └── settings/
│   │       ├── roles/page.tsx
│   │       ├── users/page.tsx
│   │       └── tenant/page.tsx
│   ├── api/                              # API routes (see section 10)
│   └── layout.tsx                        # Root layout
├── components/
│   ├── ui/                               # Shadcn/ui components
│   ├── layout/
│   │   ├── sidebar.tsx
│   │   ├── header.tsx
│   │   └── rtl-provider.tsx
│   ├── forms/
│   ├── tables/
│   └── charts/
├── core/
│   ├── auth/
│   │   ├── middleware.ts
│   │   └── supabase.ts
│   ├── rbac/
│   │   ├── check-permission.ts
│   │   ├── role-hierarchy.ts
│   │   └── financial-threshold.ts
│   ├── workflows/
│   │   ├── approval-engine.ts
│   │   └── escalation-rules.ts
│   ├── operational-plans/
│   │   └── plan-engine.ts
│   └── tenant/
│       └── tenant-context.ts
├── modules/                              # Module-specific logic
│   ├── governance/
│   ├── admissions/
│   ├── trainees/
│   ├── trainers/
│   ├── hr/
│   ├── finance/
│   ├── general-services/
│   ├── cooperative-training/
│   ├── activities/
│   ├── tasks/
│   ├── reports/
│   ├── data/
│   ├── dashboards/
│   └── ai/
├── lib/
│   ├── supabase/
│   │   ├── client.ts
│   │   ├── server.ts
│   │   └── admin.ts
│   ├── ai/
│   │   ├── claude.ts
│   │   └── rag.ts
│   └── i18n/
│       ├── ar.json
│       └── en.json
└── supabase/
    ├── migrations/                       # 14 migration files
    └── seed/                             # Role & permission seed data
```

---

## Appendix B: Technology Choices

| Layer | Technology | Reason |
|---|---|---|
| Frontend | Next.js 15 (App Router) | SSR for Arabic SEO, Server Components for performance |
| UI Components | Shadcn/ui + Tailwind CSS | RTL support, accessible, customizable |
| Database | Supabase PostgreSQL | RLS for multi-tenant, complex queries for reporting |
| Auth | Supabase Auth | Built-in, supports RBAC patterns |
| Realtime | Supabase Realtime | Live dashboards, task notifications |
| AI/LLM | Claude API (Anthropic) | Arabic support, structured output, tool use |
| Charts | Recharts or Tremor | Arabic RTL chart support |
| Deployment | Vercel | Edge functions, automatic scaling |
| i18n | next-intl | Arabic/English with RTL |
| State | Zustand + React Query | Server state caching + client state |
| Forms | React Hook Form + Zod | Validation with Arabic error messages |

---

*End of Design Document*
