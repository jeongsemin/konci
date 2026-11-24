import "server-only";
import { headers } from "next/headers";
import { createAdminClient } from "@/lib/supabase/admin";
import { auditEntry, clientIp, type AuditInput } from "./admin-audit-entry";

/**
 * Records what an administrator looked at or did (table admin_audit_log, kept at least two years).
 * Only the server writes it and nobody can change or delete it through the API.
 * A failure is logged but never blocks the administrator's work.
 */
export async function audit(adminId: string, input: AuditInput): Promise<void> {
  try {
    const ip = clientIp(await headers());
    const { error } = await createAdminClient().from("admin_audit_log").insert(auditEntry(adminId, input, ip));
    if (error) console.error("admin audit failed:", error.code);
  } catch (e) {
    console.error("admin audit failed:", e);
  }
}
