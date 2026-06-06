# PRD — Estora

## Product thesis
Estora prevents inheritance fights by giving families a neutral facilitator, structured process, and secure consensus record before conflict escalates into legal action.

## ICP
- Primary: adult children/executors in multi-sibling families facing a time-sensitive estate or elder-care decision.
- Referral ICP: elder law attorneys, estate planners, financial advisors, senior living/care advisors.
- Facilitator ICP: certified family mediators, grief counselors, collaborative lawyers acting outside legal counsel, eldercare consultants.

## Jobs to be done
1. When a family asset decision is emotionally loaded, help us hold one structured conversation without spiraling.
2. When we make informal agreements, turn them into a clear signed memo everyone can reference.
3. When we need an attorney later, give them an organized handoff instead of scattered texts.
4. When choosing a facilitator, show verified experience with estate conversations and outcomes.

## MVP scope
- Public lead page with guidebook download and referral intake.
- Intake questionnaire: family members, decision trigger, assets, deadlines, conflict level, legal documents status, geography, facilitator preference.
- Facilitator directory: verified profiles, specialties, rates, availability, credential checks, outcome stats.
- Booking/deposit flow for 3-hour session and optional prep calls.
- Session workspace: agenda, attendees, decision checklist, action items, consensus memo builder.
- Secure vault for signed memo and attachments.
- Referral portal for attorneys/planners to submit a family and track status.

## Data model
- FamilyCase(id, triggerType, jurisdiction, conflictLevel, deadline, referrerId, status)
- Participant(id, caseId, role, relationship, consentStatus, contact)
- AssetTopic(id, caseId, type, description, decisionNeeded, urgency)
- Facilitator(id, credentials, specialties, jurisdictionsServed, insuranceStatus, rating, completedSessions)
- Booking(id, caseId, facilitatorId, slot, mode, fee, deposit, status)
- SessionRecord(id, bookingId, agenda, decisions, actionItems, riskFlags)
- ConsensusMemo(id, caseId, version, signerStatus, legalDisclaimer, storageUri)
- ReferralPartner(id, orgType, relationshipOwner, referralVolume, conversionRate)

## AI/model strategy
- AI helps facilitators prepare agendas from intake and draft neutral meeting summaries.
- AI flags missing stakeholders, ambiguous commitments, and high-conflict language.
- AI never gives legal advice, decides fairness, or replaces a human facilitator.
- Use retrieval over signed records and facilitator notes with strict case-level permissions.
- Human approval required before any memo is sent or signed.

## Success metrics
- 30%+ referred families book a paid session.
- 80%+ sessions produce signed consensus memo.
- 50%+ attorney referrers send a second case within 90 days.
- <5% session escalations due to facilitator process failure.
- Average take rate: 15-20%; target $250-$700 net revenue per core session.
