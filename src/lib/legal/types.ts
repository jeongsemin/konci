// Legal documents (terms of service, privacy policy). Plain data so they can be unit tested and rendered by one page component.

export type LegalSection = {
  heading: string;
  /** Paragraphs shown before the list. */
  paragraphs?: string[];
  items?: string[];
};

export type LegalDoc = {
  title: string;
  intro: string;
  sections: LegalSection[];
};

/** Date the current texts take effect (YYYY-MM-DD). Change it whenever the texts change. */
export const LEGAL_EFFECTIVE_DATE = "2026-11-23";

/** Token replaced by the operator's contact address. */
export const CONTACT_TOKEN = "{contact}";

/** Contact address shown in the documents; set NEXT_PUBLIC_CONTACT_EMAIL before launch. */
export function contactEmail(): string {
  return process.env.NEXT_PUBLIC_CONTACT_EMAIL || "contact@konci.example";
}

/** Token replaced by the operator's name (a person or a business). */
export const OPERATOR_TOKEN = "{operator}";

/**
 * Who runs the service and answers for privacy, shown in the documents as the law asks.
 * Set NEXT_PUBLIC_OPERATOR_NAME before launch (the operator's name, or the business name and the person in charge).
 */
export function operatorName(): string {
  return process.env.NEXT_PUBLIC_OPERATOR_NAME?.trim() || "KONCI";
}

/** Fills the contact and operator tokens in every string of a document. */
export function fillContact(doc: LegalDoc, email: string, operator = operatorName()): LegalDoc {
  const fill = (s: string) => s.replaceAll(CONTACT_TOKEN, email).replaceAll(OPERATOR_TOKEN, operator);
  return {
    title: doc.title,
    intro: fill(doc.intro),
    sections: doc.sections.map((s) => ({
      heading: fill(s.heading),
      paragraphs: s.paragraphs?.map(fill),
      items: s.items?.map(fill),
    })),
  };
}
