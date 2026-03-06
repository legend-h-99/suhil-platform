# Enhancement Pack 2 — Design Document

**Date:** 2026-03-06
**Status:** Approved

## Overview

Six enhancements to elevate the platform from feature-complete to production-ready demo quality.

## 1. Notification Center

- `NotificationBell` component in header (Bell icon + unread count badge)
- Dropdown with last 10 notifications on click
- Types: `leave_approval`, `task_due`, `meeting_reminder`, `quality_alert`, `system`
- New `MOCK_NOTIFICATIONS` array (12 items) with `role_keys` filtering
- Files: `src/components/layout/notification-bell.tsx`, `src/lib/mock/data.ts`

## 2. HR & Finance Charts

**HR page** — summary strip above tabs:
- PieChart: leave types distribution (annual/sick/emergency)
- BarChart: today's attendance status (present/late/absent/leave)

**Finance page** — summary strip above tabs:
- AreaChart: cumulative budget spending (reuse BudgetChart)
- PieChart: expense categories

Files: `src/components/hr/hr-overview.tsx`, `src/components/finance/finance-overview.tsx`

## 3. Training Sections Page

- New page: `src/app/(dashboard)/training-sections/page.tsx`
- Stats bar: total sections, avg occupancy %, distinct rooms
- Table: section code, course, trainer, room, day, time, capacity/enrolled
- Filter by specialization
- New sidebar entry under "Training" group

## 4. Settings Page Activation

Replace "Coming Soon" cards with live data:
- **Profile tab:** current user's name, role, department, permissions list
- **Institution tab:** college name, address, category (A), license info
- **Roles tab:** all 7 demo roles with their permissions
- **System tab:** version, platform, DB connection status

## 5. Role-Based Dashboard

Dashboard content varies by `role_key` from auth context:
- `college_dean`: full KPIs + all charts + summary (current)
- `vice_dean_training`: trainee stats + sections + attendance + coop
- `vice_dean_admin`: budget + purchases + maintenance + leaves
- `department_head`: department-scoped data (IT dept trainees/sections/trainers)
- `trainer`: my schedule + my sections + my trainees + my tasks
- `finance_officer`: budget + transactions + purchases
- `quality_manager`: quality KPIs + NCAAA + research + innovation

## 6. Sidebar Updates

- Rename navQualityResearch: ar "الجودة والبحث" -> "وكالة الجودة"
- Add training-sections entry under navTraining group
- Update i18n dictionaries (ar + en)

## Implementation Order

1. Mock data additions (notifications) + sidebar/i18n updates (foundation)
2. Notification bell (new component, header integration)
3. Training sections page (new page + sidebar link)
4. Settings page activation (rewrite existing)
5. HR & Finance charts (new overview components)
6. Role-based dashboard (most complex — depends on auth context)
7. Build, test, commit
