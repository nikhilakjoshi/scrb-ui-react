export interface CallReport {
  meetingId: string;
  processedAs:
    | "Client Meeting"
    | "Initial Consultation"
    | "Portfolio Review"
    | "Onboarding Session"
    | "Investment Strategy"
    | "Retirement Planning";
  scribeGeneration: string;
  summary: string;
  keyInsights: string[];
  actionItems: string[];
  auditLog: AuditLogEntry[];
}

export interface AuditLogEntry {
  event: string;
  description: string;
  timestamp: string;
}
