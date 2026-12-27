# Reference Site Analysis: travelitinerarytemplate.org

**Analysis Date:** 2026-12-26  
**Method:** Chrome DevTools Protocol observation via REA MCP server  
**Scope:** Browser-visible behavior only (no source code inspection, no server-side features)

---

## 1. Input Fields and Structure

### Core Fields (**OBSERVED**)

**Trip-Level Inputs:**
- **Itinerary Title** (textbox, optional) - "Leave blank to use your first destination"
- **Currency** (combobox) - USD shown as default
- **Date Range** - Start and end dates with date pickers
- **Trip Name** (textbox, optional)
- **Cover Photo** (file upload, optional) - JPG, PNG or WebP
- **Travel Notes** (textarea) - "Write one note per line. Notes remain hidden from the preview when empty"

**Per-Destination Inputs:**
- **Destination Name** (textbox, required)
- **Multiple Days** - Can add/remove days per destination
- **Remove Destination** button for each

**Per-Day Inputs:**
- **Activities** (repeating group):
  - Activity name (textbox)
  - Activity cost (spinbutton, in selected currency)
  - Time pickers (hours, minutes, AM/PM)
  - "Remove activity" button
  - "Add Activity" button to add more
- **Remove day** button
- **Add another day** button

**Hotel/Accommodation:**
- **Hotel Name** (textbox)
- **Cost** (spinbutton with currency)
- **Address** (textbox)
- **Check-in Date/Time** (date picker + time picker)
- **Check-out Date/Time** (date picker + time picker)
- **Latest Check-out Time** field mentioned
- **+ Add another hotel** button

**Flight Information:**
- **+ Add flight manually** button
- Flights can be added from files (see File Upload section)

**AI Customization (Out of Scope):**
- Text input field for custom requests (0/800 characters)
- Pre-defined suggestions like:
  - "Make the itinerary less rushed and add realistic rest time"
  - "Make this plan more family-friendly without removing the main highlights"
  - "Reduce the estimated activity cost and prioritize free experiences"
  - "Group activities geographically and reduce unnecessary travel time"
- Requires sign-in, described as "for three AI versions"

**File Upload (Out of Scope - Server Processing):**
- Supports up to 6 files together
- Mentioned file types: itinerary, flight, and hotel files
- "Recognize all with AI" button
- "Preview all locally" button
- Authorization checkbox: "I authorize sending these selected files to OpenAI for recognition and will verify the combined result"

### Field Validation (**ASSUMED**)

Based on the interface, validation likely includes:
- Destination name required (at least one)
- Date range validation (end after start)
- Currency amounts as positive numbers
- Time formats in 12-hour with AM/PM

**Note:** Actual validation behavior not observed in this analysis; would require form submission testing.

---

## 2. Live Preview Structure

### Preview Sections (**OBSERVED** from accessibility tree)

The preview appears to show:
1. **Header Section**
   - Itinerary title or first destination name
   - Date range (e.g., "SEP 12, 2026 – SEP 18, 2026")
   - Branding: "PLANNED WITH TRAVEL ITINERARY TEMPLATE"

2. **Trip Facts/Summary**
   - Duration (e.g., "6 days – 14 activities")
   - Destination names

3. **Daily Schedule** - Organized by day
   - Day number and destination
   - Activities with times
   - Morning/Afternoon/Evening breakdown (**ASSUMED** - not directly observed)

4. **Hotels/Accommodation**
   - Hotel details per stay
   - Check-in/check-out information

5. **Flights**
   - Flight information when added

6. **Notes Section**
   - Travel notes (hidden when empty, as stated in UI)

7. **Footer**
   - Branding/attribution

**Preview Behavior (**OBSERVED**):**
- Interface states: "Only completed sections appear in the preview"
- Real-time updates as user edits (**ASSUMED**)
- Preview shown alongside the input form

---

## 3. Template System

### Template Categories (**OBSERVED**)

Three main categorization axes found:

**A. By Format:**
- PDF templates
- Word (DOCX) templates
- Excel (XLSX) templates
- Google Sheets (CSV export)
- Printable formats
- Multi-format templates (e.g., "PDF, Word & Excel")

**B. By Trip Style:**
- **Honeymoon** (e.g., "After the Vows", "Two Tickets")
- **Family vacation** (e.g., "Little Legs, Big Days", "Family Fieldbook")
- **Business travel** (e.g., "Single-City Itinerary", "Multi-City Itinerary", "The Meeting Brief")
- **Road trip** (e.g., "The Long Way", "Camp by Camp")
- **School Trip** (e.g., "Discovery Day", "Fieldwork Brief")
- **Vacation** (e.g., "Out of Office", "City Days")
- **Visa application** (e.g., "Applicant Travel Schedule", "Booking Evidence Index")
- **Disney vacation** (e.g., "Park Day Playbook", "After the Fireworks")

**C. By Destination:**
- Specific city/country templates (e.g., "Tokyo After Dark", "London – Thames in Print")
- Regional templates (e.g., "Europe – Grand Cities Atlas", "Australia – Great Ocean Roadbook")
- Rail journey templates (e.g., "Japan – Rail Passage", "China – China by Rail")

### Template Names Found (**OBSERVED**):

Selected examples across categories:
- Bali – Island Hours
- Turkey – Dawn over Göreme
- Norway – Fjord Line
- France – Rives & Châteaux
- France – Carnet de Quartier
- Spain – Tres Estaciones
- Spain – Patios de Andalucía
- Iceland – South Coast Roadbook
- Iceland – Reykjavík Basecamp
- Japan – Tokyo After Dark
- Japan – Kyoto Garden Notes
- Japan – Slow Journal
- Hong Kong – Harbour Editorial
- Singapore – Kopi & Quays
- UK – Britain by Rail
- London – Borough Lines
- Word – Journey Brief
- Word – Week at a Glance
- Excel itinerary templates
- Visa – Applicant Travel Schedule

### Template Selection Behavior (**ASSUMED**)

Based on UI elements:
- **Search bar:** "Search travel itinerary templates"
- **Filter buttons:** "All templates", "Destinations", "Formats", "Trip styles"
- **Reset button** to clear selections
- Templates likely auto-apply styling and structure changes
- Template choice appears to affect:
  - Layout and visual design
  - Section ordering and emphasis
  - What fields are highlighted or required
  - Export formatting

**How template changes affect output:** Not directly observed; would require switching templates and comparing previews.

---

## 4. Export Functionality

### Export Formats (**OBSERVED**)

Five export buttons visible:
1. **PDF** - "PDF"
2. **XLSX** - "Excel"
3. **CSV** - "Google Sheets" (import-ready CSV)
4. **DOCX** - "Word"
5. **PRINT** - "Print"

### Export Features (**OBSERVED** from descriptive text)

**PDF Export:**
- "Editable – 3-page PDF" mentioned
- "Save the finished schedule for offline use or hand everyone the same printed copy"
- Likely formatted for printing

**Word (DOCX) Export:**
- "Editable – Word & PDF" mentioned
- "Write longer instructions and adjust the layout of an editable document"
- "Collect comments and suggestions on a written trip brief"

**Excel (XLSX) Export:**
- "Editable – PDF, Word & Excel" mentioned
- "Sort detailed schedules and maintain a budget total in a downloadable workbook"
- "Give each booking an owner and track its status together in one shared spreadsheet"

**CSV Export (for Google Sheets):**
- "Excel – PDF – Google Sheets"
- Described as "import-ready CSV"

**Print:**
- Direct browser print functionality

### Page Breaks and Long Content (**ASSUMED**)

Not directly observed. Would need to:
- Create a 15+ day itinerary
- Export to PDF/DOCX
- Check page break behavior and text overflow handling

---

## 5. Handling Empty Sections and Edge Cases

### Empty Sections (**OBSERVED**)

From UI text:
- "Only completed sections appear in the preview"
- "Notes remain hidden from the preview when empty"
- Optional fields: Title ("Leave blank to use your first destination"), Trip Name, Cover Photo

This suggests:
- Preview dynamically hides incomplete/empty sections
- Exports likely follow the same logic
- Graceful degradation for minimal input

### Long Trips (**ASSUMED**)

Multi-day and multi-destination support observed:
- "Add another destination" button
- "Add another day in [destination]" button
- Example showed "6 days – 14 activities"

Behavior for 15+ day trips not observed. Assumptions:
- Preview might paginate or scroll
- PDF export likely handles multi-page layouts
- Section grouping might change for very long itineraries

### Very Long Text (**ASSUMED**)

Not tested. Character limits observed:
- AI request field: 0/800 characters
- Other text fields: no visible limit in UI

Likely behaviors:
- Text wrapping in preview
- Potential truncation or overflow handling in exports
- PDF page breaks for long activity descriptions

---

## 6. Features Out of Scope (Server-Side)

The following features were identified but are **out of scope** as they require server-side processing:

1. **AI Customization**
   - Custom prompts for itinerary modification
   - Pre-defined AI suggestions
   - Requires sign-in
   - Uses OpenAI API

2. **File Recognition**
   - Upload itinerary/flight/hotel files (up to 6)
   - AI extraction of booking details
   - Requires OpenAI authorization

3. **Social/Cloud Features**
   - User accounts and sign-in
   - "Create Trip Page" button
   - Sharing/collaboration features

4. **Screenshot/Maps Import**
   - "Screenshot to Itinerary"
   - "Google Maps Saved Places to Itinerary"
   - "Instagram Reels to Itinerary"

---

## 7. Key Observations Summary

### What Works Well:
1. **Flexible structure** - Multiple destinations, days, activities per day
2. **Real-time preview** - "Only completed sections appear"
3. **Multiple export formats** - PDF, DOCX, XLSX, CSV, Print
4. **Template variety** - By style, destination, format
5. **Optional fields** - Progressive enhancement approach
6. **Cost tracking** - Per-activity costs with currency selection
7. **Time management** - Detailed time pickers for activities and bookings

### Design Patterns to Adapt:
1. **Repeating groups** - Add/remove pattern for activities, days, hotels
2. **Preview-driven** - Hide empty sections automatically
3. **Template as config** - Not hard-coded HTML per template
4. **Multi-format export** - Same data model → different output formats
5. **Progressive disclosure** - Start simple, add complexity as needed

### Gaps in This Analysis:

**Not observed (would require interaction testing):**
- Actual template switching behavior and visual differences
- Form validation rules and error messages
- Export file contents and formatting details
- Page break handling in PDF exports
- Behavior with 15+ days or very long descriptions
- Currency conversion or formatting differences
- Time zone handling
- Mobile/responsive behavior

**Cannot observe (server-side):**
- AI customization implementation
- File upload and parsing
- Account/authentication system
- Data persistence mechanism

---

## 8. Implementation Recommendations

Based on this analysis, our implementation should:

### Phase 1 Priorities:
1. **Template system as typed configs** - Not separate renderers per template
2. **Document model separation** - One model → PDF + DOCX renderers
3. **Automatic template selection** - Based on trip style and data signals
4. **Progressive preview** - Hide empty sections like reference
5. **Multi-format export** - PDF and DOCX from same data
6. **Repeating structure support** - Multiple days, activities, hotels

### Design Differences from Reference:
1. **Company branding** - Use Shanvi Hospitality info, not generic template
2. **Pricing privacy** - Hide internal costs, show package price only
3. **Existing data model** - Build on our `Itinerary`, `ItineraryDay`, `ItineraryLineItem`
4. **No AI features** - Pure function-based template selection
5. **Integrated workflow** - Within existing CRM, not standalone builder

### Technical Approach:
1. **Templates:** TypeScript configs with metadata
2. **Selection:** Pure function based on data signals
3. **Generation:** PDFKit (installed) + `docx` package
4. **Preview:** React component using same document model
5. **Storage:** PostgreSQL via Prisma (no local files on Vercel)

---

## Appendix A: Observed Template Names (Full List)

**Honeymoon:**
- After the Vows
- Two Tickets

**Family:**
- Little Legs, Big Days
- Family Fieldbook

**Business:**
- Single-City Itinerary
- Multi-City Itinerary
- The Meeting Brief

**Road Trip:**
- The Long Way
- Camp by Camp
- Iceland – South Coast Roadbook
- Australia – Great Ocean Roadbook

**School Trip:**
- Discovery Day
- Fieldwork Brief

**Vacation:**
- Out of Office
- City Days

**Visa Application:**
- Applicant Travel Schedule
- Booking Evidence Index

**Disney:**
- Park Day Playbook
- After the Fireworks

**Destination-Specific (sample):**
- Bali – Island Hours
- Turkey – Dawn over Göreme
- Norway – Fjord Line
- Japan – Tokyo After Dark / Kyoto Garden Notes / Slow Journal / Rail Passage
- France – Rives & Châteaux / Carnet de Quartier / Carnet de Route
- Spain – Tres Estaciones / Patios de Andalucía
- Iceland – Reykjavík Basecamp
- Hong Kong – Harbour Editorial / Harbour Planner
- Singapore – Kopi & Quays / Garden City Fieldbook
- London – Thames in Print / Borough Lines
- UK – Britain by Rail / Britain Roadbook
- Europe – Grand Cities Atlas / Rail & Reverie
- Italy – Dolce Vita Postcards / Riviera Colour Study
- Australia – Sydney Harbour & Coast
- China – China by Rail
- USA – Desert Loop
- Canada – Northline
- New York – Afterglow

**Format-Specific:**
- Word – Journey Brief
- Word – Week at a Glance
- Excel templates (generic)

---

**Analysis Confidence:**
- **High confidence:** UI structure, field types, export buttons, template categories
- **Medium confidence:** Preview behavior, empty section handling
- **Low confidence:** Template switching effects, validation rules, long content handling, actual export file formats

**Next Steps:**
To improve this analysis, we would need to:
1. Interact with the form and observe real-time preview updates
2. Switch between templates and document visual/structural changes
3. Export sample itineraries in each format and inspect the files
4. Test edge cases (15+ days, very long text, empty fields)
5. Test validation by attempting to submit invalid data
