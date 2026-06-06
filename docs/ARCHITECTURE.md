# Architecture — Estora

## Principles
Privacy-first, human-in-the-loop, auditable, and legally scoped. The platform coordinates conversations; it does not practice law.

## System overview
- Frontend: responsive web app for families, facilitators, and referral partners.
- Backend API: case intake, scheduling, payments, facilitator matching, records, permissions.
- Database: Postgres with row-level access policies by case and role.
- Object storage: encrypted attachments, memos, signed PDFs.
- Payments: Stripe Connect for facilitator payouts and platform fees.
- Scheduling/video: calendar sync + Zoom/Meet integration initially; native video later only if needed.
- E-signature: DocuSign/Dropbox Sign for consensus memo acknowledgement.
- AI services: structured extraction and memo drafting with PII minimization and audit logs.

## Security/compliance posture
- Case-level ACLs; no cross-family visibility.
- Encryption at rest and in transit; signed URL expiry; immutable audit trail.
- Consent capture for each participant before recording/storing notes.
- Legal disclaimer on intake, booking, session start, memo signing, and attorney handoff.
- Facilitator vetting: identity, credentials, insurance, references, conflict-of-interest declaration.

## Observability
- Funnel metrics by referral source, use case, facilitator, and geography.
- Quality dashboard: prep completion, memo acceptance, rework rate, escalation flags, post-session NPS.
- Safety events: participant objection, legal-advice request, threats/abuse, capacity concerns.

## Build sequence
1. Static marketing + intake + manual ops board.
2. Facilitator CRM and booking/payment layer.
3. Session workspace and memo builder.
4. Referral portal and outcome reporting.
5. AI-assisted agenda/memo drafts once the manual standard is stable.
