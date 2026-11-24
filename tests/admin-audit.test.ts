import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { MAX_TARGETS, auditEntry, clientIp } from "../src/lib/admin-audit-entry.ts";

const h = (values: Record<string, string>) => ({ get: (name: string) => values[name] ?? null });

describe("admin audit", () => {
  it("keeps the action, the targets without blanks or repeats, and the address", () => {
    const row = auditEntry("admin-1", { action: "receipt.decide", targetType: "receipt", targetIds: ["r1", null, "r1", "", undefined, "r2"], detail: { decision: "approved" } }, "203.0.113.5");
    assert.deepEqual(row, {
      admin_id: "admin-1",
      action: "receipt.decide",
      target_type: "receipt",
      target_ids: ["r1", "r2"],
      detail: { decision: "approved" },
      ip: "203.0.113.5",
    });
  });

  it("leaves out an empty detail and caps the number of targets", () => {
    const many = Array.from({ length: MAX_TARGETS + 50 }, (_, i) => `id-${i}`);
    const row = auditEntry("a", { action: "members.view", targetIds: many, detail: {} }, null);
    assert.equal(row.target_ids.length, MAX_TARGETS);
    assert.equal(row.detail, null);
    assert.equal(row.target_type, null);
  });

  it("takes the visitor's address from the first forwarded entry", () => {
    assert.equal(clientIp(h({ "x-forwarded-for": "198.51.100.7, 10.0.0.1" })), "198.51.100.7");
    assert.equal(clientIp(h({ "x-real-ip": " 198.51.100.8 " })), "198.51.100.8");
    assert.equal(clientIp(h({})), null);
  });
});
