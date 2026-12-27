# Task: Template-based itinerary documents for Shanvi Hospitality CRM

## 1. Goal

When an itinerary is saved in this CRM, the system must automatically choose a template that suits the trip and produce a client-ready document from it. The agent can change the template and download the result as PDF or DOCX.

The reference for how this should feel is https://travelitinerarytemplate.org/#itinerary-builder

## 2. Rules

1. This is a clean-room feature. Study how the reference behaves, then write our own code and our own designs.
2. Do not copy its source code, minified bundles, template layouts, artwork, template names, marketing text or footer into this repository.
3. Only observe what a normal visitor's browser receives. Do not probe, scan or load-test its servers, call its private or AI endpoints directly, or bypass any limit or paywall.
4. Read its Terms of Use first. If they forbid this kind of analysis, stop, tell me, and build from section 4 alone.
5. Use only made-up traveller data on the reference site. Never enter real client data or upload real files.
6. Work phase by phase and wait for my approval after each one.
7. Write clean, comment-free code in a natural, simple style that matches this repository.
8. Do not refactor or restyle anything outside this feature.

## 3. Project context

- Next.js 15 App Router, TypeScript, Tailwind, Prisma 5, Supabase PostgreSQL, Clerk auth.
- Models: `Itinerary`, `ItineraryDay`, `ItineraryLineItem` in `prisma/schema.prisma`.
- Save API: `app/api/leads/[id]/itinerary/route.ts`
- Current PDF export (PDFKit): `app/api/itineraries/[id]/export/route.ts`
- Builder UI: `components/itinerary/ItineraryBuilderModal.tsx`
- Auth helpers: `lib/auth.ts`. Every query must be scoped by `companyId`.
- `docs/memory.md` is out of date on auth and test status. Trust the code.

Read these files before planning.

## 4. Phase 1: Investigate the reference

Use the REA tools. First confirm they are connected (`/mcp`). If they are not, tell me and stop.

Find out, with evidence:

- Input fields, which are optional, and their validation
- How the live preview is structured (header, trip facts, daily Morning/Afternoon/Evening blocks, hotels, flights, notes)
- How templates are categorised and how a chosen template changes the output
- How PDF and DOCX export behave, including page breaks and long text
- How empty sections and very long trips are handled

Features that run on their server, such as AI customisation and file recognition, cannot be recovered from the browser. Do not try. They are out of scope.

Deliver `docs/itinerary-reference-analysis.md`. Mark every finding as **observed** or **assumed**. Then give me an implementation plan and stop.

## 5. Phase 2: Data and templates

### 5.1 Schema

- Add to `Itinerary`: `tripStyle` (optional) and `templateId` (optional).
- Put the change in a new SQL file under `prisma/migrations/`. Do not run it against any database without asking me.

### 5.2 Templates

Create `lib/itinerary-templates/`. Each template is a typed config, not a separate hard-coded renderer: `id`, `name`, `tripStyle`, accent colours, title style, section order, visible sections and default notes.

Start with seven original templates:

| Template | Emphasis |
|---|---|
| Classic (fallback) | Balanced day-by-day plan |
| Honeymoon | Stays, experiences, relaxed layout |
| Family holiday | Child count and ages, pacing, meals |
| Business travel | Compact schedule with times and transfers |
| School or group trip | Group size, timings, emergency contacts |
| Road trip | Vehicle, transfers, daily route |
| Visa application | Formal date-wise schedule with stays, no prices |

### 5.3 Automatic selection

Write a pure function `selectTemplate(itinerary, lead)` using this order:

1. The template the agent picked by hand
2. `tripStyle`
3. Clear signals in the data, such as children present means Family holiday
4. Classic

No AI and no external API calls. A manual choice must never be overwritten by a later save.

## 6. Phase 3: Document generation

- Build one function that turns an itinerary into a neutral document model (header, trip facts, days, stays, inclusions, exclusions, price, notes).
- Render that model to PDF with PDFKit (already installed) and to DOCX with the `docx` package.
- "Automatically creates a document" means: every successful save records the chosen template, and the builder immediately shows a preview with download buttons. Generate files on demand from the latest saved data. Do not write files to local disk, since the app runs on Vercel.
- Company name, GST number and contacts come from the `Company` record and `lib/packages-data.ts`, not from new hard-coded strings.

**Pricing privacy (mandatory):** the client document shows the final package price only. It must never show line item costs, `totalCost` or `markup`. The current PDF export prints the base cost and service fee, so replace that behaviour.

Handle: missing dates, empty sections, days with no activities, long descriptions, 15+ day trips, the INR symbol (PDFKit's built-in fonts cannot draw ₹, so embed a font or print "INR"), and INR and USD formatting.

## 7. Phase 4: API and UI

- Before hooking into the save route, make its delete-and-recreate step a single transaction so a failed save cannot lose data.
- Extend the export route with `?format=pdf|docx&template=<id>`. Check the role, the company, and that a staff agent owns the lead.
- In the builder modal add: a trip style dropdown, a template picker showing the suggested one, a preview, and "Download PDF" and "Download DOCX" buttons.
- Keep the preview and the files driven by the same document model so they cannot drift apart.

## 8. Acceptance criteria

- [ ] Saving a honeymoon itinerary selects the Honeymoon template without extra clicks
- [ ] A manual template choice survives a re-save
- [ ] PDF and DOCX open correctly and contain every day and line item description
- [ ] No internal cost or markup appears in any client document or preview
- [ ] A user from another company cannot export the itinerary
- [ ] A failed save leaves the previous itinerary intact
- [ ] `npx tsc --noEmit`, `npm run lint` (no new errors) and `npm run build` pass
- [ ] Unit tests cover `selectTemplate` and the document model, including the pricing rule. The existing test suites are already broken, so keep these independent of Clerk

## 9. Final report

List the files changed, the migration I need to run, what you tested, and anything you could not verify. Append a short entry to `docs/memory.md`.
