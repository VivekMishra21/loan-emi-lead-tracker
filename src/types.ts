export type LeadStatus = "New" | "Contacted" | "Applied" | "Disbursed" | "Rejected";

export const LEAD_STATUSES: LeadStatus[] = ["New", "Contacted", "Applied", "Disbursed", "Rejected"];

export type LoanType = "Personal" | "Home" | "Car" | "Business";

export const LOAN_TYPES: LoanType[] = ["Personal", "Home", "Car", "Business"];

export interface Lead {
  id: string;
  name: string;
  phone: string;
  loanType: LoanType;
  amount: number;
  status: LeadStatus;
  createdAt: number;
}

export interface EmiResult {
  emi: number;
  totalInterest: number;
  totalPayment: number;
}
