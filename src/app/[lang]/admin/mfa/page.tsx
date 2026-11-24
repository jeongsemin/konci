import { notFound, redirect } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getAdminProfile, requireProfile, safeNext } from "@/lib/auth";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/container";
import { MfaForm } from "./mfa-form";
import type { Metadata } from "next";

export async function generateMetadata({ params }: PageProps<"/[lang]/admin/mfa">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return pageMetadata({ lang, path: "/admin/mfa", title: dict.admin.mfa.title, noindex: true });
}

/** Administrators prove a second factor (an authenticator app code) once per session before any admin screen. */
export default async function MfaPage({ params, searchParams }: PageProps<"/[lang]/admin/mfa">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const sp = await searchParams;
  const next = safeNext(typeof sp.next === "string" ? sp.next : null, `/${lang}/admin`);
  const profile = await requireProfile(lang, `/${lang}/admin/mfa?next=${encodeURIComponent(next)}`);
  if (!profile.is_admin) notFound();
  if (await getAdminProfile()) redirect(next);
  const dict = await getDictionary(lang);

  return (
    <Container className="py-10 md:py-16">
      <section className="mx-auto max-w-[460px] space-y-6 rounded-[20px] border border-border bg-card p-6 md:p-9">
        <h1 className="text-2xl font-bold leading-snug">{dict.admin.mfa.title}</h1>
        <MfaForm next={next} text={dict.admin.mfa} />
      </section>
    </Container>
  );
}
