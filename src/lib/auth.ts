import "server-only";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { Locale } from "@/i18n/config";

export type Profile = {
  id: string;
  display_name: string | null;
  avatar_url: string | null;
  is_admin: boolean;
};

export async function getProfile(): Promise<Profile | null> {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) return null;
  const { data: profile } = await supabase
    .from("profiles")
    .select("id, display_name, avatar_url, is_admin")
    .eq("id", data.user.id)
    .single();
  return profile;
}

/** Redirects to the login page (remembering where to return) when signed out. */
export async function requireProfile(lang: Locale, next: string): Promise<Profile> {
  const profile = await getProfile();
  if (!profile) redirect(`/${lang}/login?next=${encodeURIComponent(next)}`);
  return profile;
}

/**
 * The signed-in administrator, only once this session has passed the second factor (aal2).
 * Use it in every admin server action: the role alone is not enough.
 * The assurance level is read from the same token getUser() has just checked with the auth server.
 */
export async function getAdminProfile(): Promise<Profile | null> {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) return null;
  const { data: profile } = await supabase
    .from("profiles")
    .select("id, display_name, avatar_url, is_admin")
    .eq("id", data.user.id)
    .single();
  if (!profile?.is_admin) return null;
  const { data: aal } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
  return aal?.currentLevel === "aal2" ? profile : null;
}

/** The admin path that asks for the second factor and then comes back to `next`. */
export const mfaPath = (lang: Locale, next: string) => `/${lang}/admin/mfa?next=${encodeURIComponent(next)}`;

/**
 * For admin pages: signed out goes to login, a member who is not an administrator gets 404,
 * and an administrator who has not passed the second factor in this session goes to the code screen.
 */
export async function requireAdmin(lang: Locale, next: string): Promise<Profile> {
  const profile = await requireProfile(lang, next);
  if (!profile.is_admin) notFound();
  const verified = await getAdminProfile();
  if (!verified) redirect(mfaPath(lang, next));
  return verified;
}

/** Only allow same-site relative redirects. */
export function safeNext(next: string | null | undefined, fallback: string): string {
  return next && next.startsWith("/") && !next.startsWith("//") ? next : fallback;
}
