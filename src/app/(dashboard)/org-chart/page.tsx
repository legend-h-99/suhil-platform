import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/shared/page-header";
import {
  Building2,
  Users,
  GraduationCap,
  Shield,
  BookOpen,
  Briefcase,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Org-chart data — TVTC Category A College                         */
/* ------------------------------------------------------------------ */

interface Department {
  name_ar: string;
  name_en?: string;
}

interface OrgNode {
  title_ar: string;
  title_en: string;
  name_ar: string;
  color: string;
  bgClass: string;
  borderClass: string;
  textClass: string;
  badgeBg: string;
  icon?: LucideIcon;
  departments: Department[];
}

const dean = {
  title_ar: "عميد الكلية",
  title_en: "College Dean",
  name_ar: "د. عبدالله الشمري",
  icon: Building2,
};

const directReports: OrgNode[] = [
  {
    title_ar: "أمانة مجلس الكلية",
    title_en: "Council Secretariat",
    name_ar: "أ. سلطان الغامدي",
    color: "amber",
    bgClass: "bg-amber-50 dark:bg-amber-950/30",
    borderClass: "border-amber-300 dark:border-amber-700",
    textClass: "text-amber-700 dark:text-amber-300",
    badgeBg: "bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200",
    icon: BookOpen,
    departments: [],
  },
  {
    title_ar: "وكيل شؤون المتدربين",
    title_en: "VP Trainee Affairs",
    name_ar: "أ. فهد العتيبي",
    color: "blue",
    bgClass: "bg-blue-50 dark:bg-blue-950/30",
    borderClass: "border-blue-300 dark:border-blue-700",
    textClass: "text-blue-700 dark:text-blue-300",
    badgeBg: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
    icon: GraduationCap,
    departments: [
      { name_ar: "قسم القبول والتسجيل", name_en: "Admissions & Registration" },
      { name_ar: "قسم الإرشاد والتوجيه", name_en: "Counseling & Guidance" },
      {
        name_ar: "قسم النشاط والتدريب الإلكتروني",
        name_en: "Activities & E-Learning",
      },
      { name_ar: "قسم التدريب التعاوني", name_en: "Coop Training" },
      {
        name_ar: "قسم التنسيق الوظيفي",
        name_en: "Employment Coordination",
      },
    ],
  },
  {
    title_ar: "وكيل شؤون المدربين",
    title_en: "VP Training Affairs",
    name_ar: "م. عبدالعزيز الشهري",
    color: "green",
    bgClass: "bg-green-50 dark:bg-green-950/30",
    borderClass: "border-green-300 dark:border-green-700",
    textClass: "text-green-700 dark:text-green-300",
    badgeBg:
      "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
    icon: Users,
    departments: [
      { name_ar: "قسم تقنية الحاسب", name_en: "Computer Technology" },
      {
        name_ar: "قسم التقنية الإدارية",
        name_en: "Administrative Technology",
      },
      {
        name_ar: "قسم التقنية الكهربائية",
        name_en: "Electrical Technology",
      },
      {
        name_ar: "قسم التقنية الميكانيكية",
        name_en: "Mechanical Technology",
      },
      {
        name_ar: "قسم التقنية الإلكترونية",
        name_en: "Electronic Technology",
      },
      {
        name_ar: "قسم المناهج والتطوير",
        name_en: "Curriculum & Development",
      },
    ],
  },
  {
    title_ar: "وكيل الجودة",
    title_en: "VP Quality",
    name_ar: "د. سارة المطيري",
    color: "purple",
    bgClass: "bg-purple-50 dark:bg-purple-950/30",
    borderClass: "border-purple-300 dark:border-purple-700",
    textClass: "text-purple-700 dark:text-purple-300",
    badgeBg:
      "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
    icon: Shield,
    departments: [
      {
        name_ar: "قسم الجودة والاعتماد",
        name_en: "Quality & Accreditation",
      },
      { name_ar: "قسم الشؤون المالية", name_en: "Finance" },
      { name_ar: "قسم الشؤون الإدارية", name_en: "Administration" },
    ],
  },
];

interface SupportUnit {
  title_ar: string;
  title_en: string;
  icon: LucideIcon;
  departments: Department[];
}

const supportUnits: SupportUnit[] = [
  {
    title_ar: "وحدة التدريب بالسجون",
    title_en: "Prison Training Unit",
    icon: Briefcase,
    departments: [],
  },
  {
    title_ar: "الخدمات المساندة والأمن والسلامة",
    title_en: "Support Services & Security",
    icon: Wrench,
    departments: [
      { name_ar: "قسم الخدمات العامة", name_en: "General Services" },
      { name_ar: "قسم الأمن والسلامة", name_en: "Security & Safety" },
      { name_ar: "العيادة الطبية", name_en: "Medical Clinic" },
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Reusable sub-components (server-only)                             */
/* ------------------------------------------------------------------ */

function ConnectorVertical({ className }: { className?: string }) {
  return (
    <div
      className={`mx-auto w-0.5 bg-border ${className ?? "h-8"}`}
      aria-hidden="true"
    />
  );
}

function ConnectorHorizontal() {
  return (
    <div
      className="h-0.5 flex-1 bg-border self-start mt-0"
      aria-hidden="true"
    />
  );
}

function DeanCard() {
  const Icon = dean.icon;
  return (
    <Card className="w-72 border-2 border-primary bg-primary/5 dark:bg-primary/10 shadow-lg">
      <CardContent className="flex flex-col items-center gap-2 py-5 px-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Icon className="h-7 w-7" />
        </div>
        <div className="text-center">
          <p className="text-lg font-bold">{dean.title_ar}</p>
          <p className="text-xs text-muted-foreground">{dean.title_en}</p>
        </div>
        <p className="text-sm font-medium text-muted-foreground">
          {dean.name_ar}
        </p>
      </CardContent>
    </Card>
  );
}

function ViceDeanCard({ node }: { node: OrgNode }) {
  const Icon = node.icon;
  return (
    <Card
      className={`w-56 border-2 ${node.borderClass} ${node.bgClass} shadow-md`}
    >
      <CardContent className="flex flex-col items-center gap-2 py-4 px-3">
        {Icon && (
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-full ${node.badgeBg}`}
          >
            <Icon className="h-5 w-5" />
          </div>
        )}
        <div className="text-center">
          <p className={`text-sm font-bold ${node.textClass}`}>
            {node.title_ar}
          </p>
          <p className="text-[11px] text-muted-foreground">{node.title_en}</p>
        </div>
        <p className="text-xs text-muted-foreground">{node.name_ar}</p>
        {node.departments.length > 0 && (
          <Badge variant="secondary" className={`text-[11px] ${node.badgeBg}`}>
            {node.departments.length} اقسام
          </Badge>
        )}
      </CardContent>
    </Card>
  );
}

function DepartmentList({
  departments,
  node,
}: {
  departments: Department[];
  node: OrgNode;
}) {
  if (departments.length === 0) return null;
  return (
    <div className="flex flex-col items-center gap-1.5">
      <ConnectorVertical className="h-5" />
      <div className="flex flex-col gap-1.5">
        {departments.map((dept) => (
          <div
            key={dept.name_ar}
            className={`rounded-lg border px-3 py-1.5 text-center text-xs font-medium ${node.borderClass} ${node.bgClass} ${node.textClass}`}
          >
            {dept.name_ar}
          </div>
        ))}
      </div>
    </div>
  );
}

function SupportUnitCard({ unit }: { unit: SupportUnit }) {
  const Icon = unit.icon;
  return (
    <div className="flex flex-col items-center">
      <Card className="w-52 border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-900/30 shadow-sm">
        <CardContent className="flex flex-col items-center gap-2 py-3 px-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
            <Icon className="h-4 w-4" />
          </div>
          <div className="text-center">
            <p className="text-xs font-bold text-gray-700 dark:text-gray-300">
              {unit.title_ar}
            </p>
            <p className="text-[10px] text-muted-foreground">
              {unit.title_en}
            </p>
          </div>
          {unit.departments.length > 0 && (
            <Badge
              variant="secondary"
              className="text-[10px] bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
            >
              {unit.departments.length} اقسام
            </Badge>
          )}
        </CardContent>
      </Card>
      {unit.departments.length > 0 && (
        <div className="flex flex-col items-center gap-1.5">
          <ConnectorVertical className="h-4" />
          <div className="flex flex-col gap-1">
            {unit.departments.map((dept) => (
              <div
                key={dept.name_ar}
                className="rounded-md border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-900/30 px-2.5 py-1 text-center text-[11px] font-medium text-gray-600 dark:text-gray-400"
              >
                {dept.name_ar}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Page component                                                     */
/* ------------------------------------------------------------------ */

export default function OrgChartPage() {
  return (
    <div className="space-y-2">
      <PageHeader
        title="الهيكل التنظيمي"
        description="الهيكل التنظيمي لكلية التقنية -- فئة (أ)"
      />

      {/* Scrollable chart area */}
      <div className="overflow-x-auto pb-8">
        <div className="min-w-[1000px] flex flex-col items-center gap-0">
          {/* ── Level 0: Dean ─────────────────────────────── */}
          <DeanCard />

          {/* Connector from Dean down */}
          <ConnectorVertical className="h-8" />

          {/* Horizontal bar spanning all direct reports */}
          <div className="flex items-start w-full max-w-5xl px-8">
            <ConnectorHorizontal />
          </div>

          {/* ── Level 1: Direct Reports ───────────────────── */}
          <div className="flex items-start justify-center gap-6 flex-wrap">
            {directReports.map((node) => (
              <div key={node.title_ar} className="flex flex-col items-center">
                {/* Vertical connector into card */}
                <ConnectorVertical className="h-4" />

                <ViceDeanCard node={node} />

                {/* Departments below */}
                <DepartmentList departments={node.departments} node={node} />
              </div>
            ))}
          </div>

          {/* ── Spacer ────────────────────────────────────── */}
          <div className="mt-8 mb-2 flex items-center gap-3 text-muted-foreground">
            <div className="h-px flex-1 bg-border w-16" />
            <span className="text-xs font-medium">
              الوحدات المساندة &mdash; Support Units
            </span>
            <div className="h-px flex-1 bg-border w-16" />
          </div>

          {/* ── Level 2: Support Units ────────────────────── */}
          <div className="flex items-start justify-center gap-8">
            {supportUnits.map((unit) => (
              <SupportUnitCard key={unit.title_ar} unit={unit} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
