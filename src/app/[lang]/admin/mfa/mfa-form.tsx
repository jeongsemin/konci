"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Text = {
  enrollIntro: string;
  verifyIntro: string;
  secretLabel: string;
  codeLabel: string;
  submit: string;
  checking: string;
  invalid: string;
  failed: string;
  lost: string;
};

type Step =
  | { kind: "loading" }
  | { kind: "enroll"; factorId: string; qr: string; secret: string }
  | { kind: "verify"; factorId: string }
  | { kind: "error" };

export function MfaForm({ next, text }: { next: string; text: Text }) {
  const router = useRouter();
  const [step, setStep] = useState<Step>({ kind: "loading" });
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  // Set-up must run once: a second run (React re-running the effect) would remove the factor the
  // first one just made, or clash with it, and the shown QR code would no longer work.
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const supabase = createClient();
    (async () => {
      const { data, error } = await supabase.auth.mfa.listFactors();
      if (error) return setStep({ kind: "error" });
      const verified = data.totp.find((f) => f.status === "verified");
      if (verified) return setStep({ kind: "verify", factorId: verified.id });
      // A set-up that was never finished leaves an unverified factor behind: start over cleanly.
      for (const f of data.all.filter((f) => f.factor_type === "totp" && f.status !== "verified")) {
        await supabase.auth.mfa.unenroll({ factorId: f.id });
      }
      const { data: enrolled, error: enrollError } = await supabase.auth.mfa.enroll({
        factorType: "totp",
        // Names must be unique per user; the time keeps a retry from clashing with a leftover.
        friendlyName: `KONCI admin ${new Date().toISOString().slice(0, 19).replace("T", " ")}`,
      });
      if (enrollError || !enrolled) return setStep({ kind: "error" });
      setStep({ kind: "enroll", factorId: enrolled.id, qr: enrolled.totp.qr_code, secret: enrolled.totp.secret });
    })();
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (step.kind !== "enroll" && step.kind !== "verify") return;
    setBusy(true);
    setMessage(null);
    const { error } = await createClient().auth.mfa.challengeAndVerify({ factorId: step.factorId, code: code.trim() });
    if (error) {
      setBusy(false);
      setCode("");
      setMessage(error.code === "mfa_verification_failed" || error.status === 422 ? text.invalid : text.failed);
      return;
    }
    router.replace(next);
    router.refresh();
  }

  if (step.kind === "loading") return <p className="text-sm text-muted">{text.checking}</p>;
  if (step.kind === "error") return <p className="text-sm text-error">{text.failed}</p>;

  return (
    <form onSubmit={submit} className="space-y-5">
      <p className="text-sm text-muted">{step.kind === "enroll" ? text.enrollIntro : text.verifyIntro}</p>
      {step.kind === "enroll" && (
        <div className="space-y-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={step.qr} alt="" width={180} height={180} className="rounded-md border border-border bg-white p-2" />
          <p className="text-xs text-muted">
            {text.secretLabel}: <code className="break-all font-mono text-foreground">{step.secret}</code>
          </p>
        </div>
      )}
      <label className="block space-y-1.5">
        <span className="text-[13px] font-bold">{text.codeLabel}</span>
        <input
          value={code}
          onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
          inputMode="numeric"
          autoComplete="one-time-code"
          pattern="\d{6}"
          required
          autoFocus
          className="min-h-12 w-full rounded-sm border border-border bg-white px-3.5 text-lg tracking-[0.3em] outline-none focus:border-focus"
        />
      </label>
      <button
        disabled={busy || code.length !== 6}
        className="flex min-h-12 w-full items-center justify-center rounded-sm bg-brand px-5 py-3 text-sm font-bold text-white hover:bg-brand-strong disabled:opacity-60"
      >
        {busy ? text.checking : text.submit}
      </button>
      <div aria-live="polite">{message && <p className="text-sm text-error">{message}</p>}</div>
      <p className="text-xs text-muted">{text.lost}</p>
    </form>
  );
}
