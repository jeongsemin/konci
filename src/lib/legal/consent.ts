// Version of the receipt (sensitive information) consent shown above the upload button.
// The upload is refused unless the form sends this exact value, and it is stored with the receipt
// (receipts.consent_version and consented_at), so we can show what the member agreed to and when.
// Change it whenever the consent text (legal.receiptConsentNotice / receiptConsent) changes.
export const RECEIPT_CONSENT_VERSION = "2026-11-23";
