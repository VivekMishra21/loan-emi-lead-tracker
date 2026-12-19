import AsyncStorage from "@react-native-async-storage/async-storage";
import { LEAD_STATUSES, LOAN_TYPES, type Lead, type LeadStatus, type LoanType } from "./types";

const KEY = "leads:v1";

export async function loadLeads(): Promise<Lead[]> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (!raw) return [];

    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isLead) : [];
  } catch {
    return [];
  }
}

function isLead(value: unknown): value is Lead {
  if (!value || typeof value !== "object") return false;

  const lead = value as Record<string, unknown>;
  return (
    typeof lead.id === "string" &&
    typeof lead.name === "string" &&
    typeof lead.phone === "string" &&
    LOAN_TYPES.includes(lead.loanType as LoanType) &&
    typeof lead.amount === "number" &&
    Number.isFinite(lead.amount) &&
    LEAD_STATUSES.includes(lead.status as LeadStatus) &&
    typeof lead.createdAt === "number" &&
    Number.isFinite(lead.createdAt)
  );
}

export async function saveLeads(leads: Lead[]): Promise<void> {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(leads));
  } catch {
    // storage failure should not crash the UI
  }
}
