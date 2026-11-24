-- Records the member's separate consent to the processing of the receipt (sensitive health information,
-- Personal Information Protection Act art. 23): when it was given and which version of the text was shown.
-- Run once after 0015. Receipts uploaded before this have no record (null).

alter table public.receipts
  add column consented_at timestamptz,
  add column consent_version text;
