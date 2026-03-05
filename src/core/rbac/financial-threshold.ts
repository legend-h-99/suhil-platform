import type { FinancialCheckResult } from "./types";

const FINANCIAL_LIMITS = {
  scrap_sale: {
    max: 100_000,
    escalateTo: "regional_director",
  },
  direct_insurance: {
    max: 100_000,
    escalateTo: "regional_director",
  },
  direct_purchase: {
    max: null as number | null,
    requiresCommittee: true,
  },
} as const;

type FinancialActionType = keyof typeof FINANCIAL_LIMITS;

export function checkFinancialThreshold(
  actionType: FinancialActionType,
  amount: number,
  budgetRemaining?: number
): FinancialCheckResult {
  const rule = FINANCIAL_LIMITS[actionType];

  if ("max" in rule && rule.max !== null && amount > rule.max) {
    return {
      allowed: false,
      requiresEscalation: true,
      escalateTo: "escalateTo" in rule ? rule.escalateTo : null,
      reason_ar: `المبلغ ${amount.toLocaleString("ar-SA")} ريال يتجاوز الحد الأقصى ${rule.max.toLocaleString("ar-SA")} ريال`,
      reason_en: `Amount ${amount.toLocaleString()} SAR exceeds max ${rule.max.toLocaleString()} SAR`,
    };
  }

  if (budgetRemaining !== undefined && amount > budgetRemaining) {
    return {
      allowed: false,
      requiresEscalation: true,
      escalateTo: "dean",
      reason_ar: "المبلغ يتجاوز المتبقي في الميزانية",
      reason_en: "Amount exceeds remaining budget",
    };
  }

  return {
    allowed: true,
    requiresEscalation: false,
    escalateTo: null,
    reason_ar: "المعاملة ضمن الحدود المسموحة",
    reason_en: "Transaction within allowed limits",
  };
}
