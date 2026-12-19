import type { EmiResult } from "../types.ts";

/**
 * Standard reducing-balance EMI: P * r * (1+r)^n / ((1+r)^n - 1)
 * @param principal loan amount
 * @param annualRatePercent yearly interest rate in percent
 * @param months tenure in months
 */
export function calculateEmi(principal: number, annualRatePercent: number, months: number): EmiResult {
  if (
    !Number.isFinite(principal) ||
    !Number.isFinite(annualRatePercent) ||
    !Number.isFinite(months) ||
    !(principal > 0) ||
    !(months > 0) ||
    annualRatePercent < 0
  ) {
    return { emi: 0, totalInterest: 0, totalPayment: 0 };
  }
  const r = annualRatePercent / 12 / 100;
  const emi = r === 0 ? principal / months : (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
  const totalPayment = emi * months;
  return { emi, totalPayment, totalInterest: totalPayment - principal };
}

export function formatInr(value: number): string {
  return "₹" + Math.round(value).toLocaleString("en-IN");
}
