// What one line of the administrator activity log holds (see src/lib/admin-audit.ts and migration 0017).
// The law on handling sensitive information asks for: which account, when, from where (IP),
// whose information and what was done. Only identifiers go in, never the contents (no receipt text, no emails).

export type AuditInput = {
  /** What was done, e.g. "receipt.decide" or "members.view". */
  action: string;
  /** What kind of record it touched, e.g. "receipt", "member". */
  targetType?: string;
  /** Ids of the records (members, receipts…) it touched. */
  targetIds?: (string | null | undefined)[];
  /** A few facts about the action: the decision, a filter. Keep personal information out. */
  detail?: Record<string, unknown>;
};

export const MAX_TARGETS = 200;

export function auditEntry(adminId: string, input: AuditInput, ip: string | null) {
  const ids = [...new Set((input.targetIds ?? []).filter((id): id is string => typeof id === "string" && id.length > 0))];
  return {
    admin_id: adminId,
    action: input.action.slice(0, 60),
    target_type: input.targetType?.slice(0, 40) ?? null,
    target_ids: ids.slice(0, MAX_TARGETS),
    detail: input.detail && Object.keys(input.detail).length > 0 ? input.detail : null,
    ip,
  };
}

/** The visitor's address as Vercel passes it: the first entry of x-forwarded-for, else x-real-ip. */
export function clientIp(headers: { get(name: string): string | null }): string | null {
  const first = headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const ip = first || headers.get("x-real-ip")?.trim();
  return ip ? ip.slice(0, 64) : null;
}
