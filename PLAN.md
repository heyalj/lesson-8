# Project EDGE: Day Planner Screen Brief

**Project:** Project EDGE (Salesforce Lightning Redesign for Amazon Business CPS)  
**Component:** Day Planner Screen  
**Created:** May 18, 2026  
**Audience:** Engineering, Product, Design Teams  

---

## Executive Summary

The Day Planner is the personalized command center where Account Executives begin their workday. It consolidates account prioritization, performance metrics, daily meetings, and actionable tasks into a single screen, replacing the legacy Smart Advisor interface. The screen addresses the core problem of context-switching across disconnected tools and is the entry point for the Prioritize workflow in the broader five-flow EDGE initiative.

**Business Impact:** At 80% adoption, the Day Planner is expected to save 23,100 hours annually by eliminating manual navigation, automating data sync from Outlook, and surfacing AI-generated risk flags and recommended actions.

---

## Project Context

### About EDGE

EDGE is a Salesforce Lightning redesign initiative serving approximately 1,000 North American Account Executives across Amazon Business Commercial Platform Sales. The project spans five AE sales cycle flows: Prioritize, Prepare, Engage, Capture, and Reprioritize.

- **Stakeholder:** Amazon Business CPS
- **Engagement Lead:** Slalom Consulting
- **Lead UX Designer:** Alley Lyles-Jenkins
- **Primary Product Manager:** Kapil Jakhar (Design Decision Authority)
- **Amazon UX Partner:** Kristen Gough
- **Sales Technology Lead:** Madhu Betukuri

### Design System & Technical Constraints

- **Foundation:** SLDS 2 (Salesforce Design System) with Cosmos theme
- **Viewport:** 1440px fixed
- **Component Library:** SLDS 2 compliant components (buttons, cards, tables, modals, papovers, tooltips)
- **AI Design Pattern:** All AI-generated content uses warm cream container (#EDECE4) with sparkle badge; all agentic actions are confirmable before execution
- **Navigation:** No new navigation patterns breaking V1.0 layout scaffolding
- **Figma:** File key `JhvGvp9tDclKT3tqzHBdgg` (High-Fi-2); Page node `40002159:818`

### Deprecation

The Day Planner replaces Smart Advisor. Legacy functionality from Smart Advisor must be migrated or deprecated with clear AE communication.

---

## Day Planner: Core Requirements

### Page-Level Specifications

**Layout & Structure**

- Responsive grid layout at 1440px viewport width
- Page header with title "Day Planner" (sentence case)
- Top-level navigation breadcrumb or "Back" link to Salesforce home
- Modular widget architecture with consistent card styling
- White backgrounds for all widgets (no colored card backgrounds)
- One primary Brand Blue CTA per surface
- Skeleton loaders for widgets with loading states
- Full-page empty state for first-time onboarding

**Latency Targets (P0)**

- Any widget on Day Planner must fully load within 1.5 seconds (p90) of page shell rendering
- Static/cached widgets: ≤1s target
- AI-generated widgets: ≤2s target
- Data freshness indicator visible on all scored/real-time widgets (e.g., Spotlight, Action Items)

**Session Behavior (P0)**

- AEs landing on the Sales App, Console, or Sales Engagement after manual logout or session timeout are automatically directed to Day Planner
- This ensures AEs always start their session with a clear view of daily priorities and tasks

---

## Widget Specifications

### 1. Today's Customer Meetings

**Purpose:** Display today's customer-facing meetings synced from Outlook, with full attendee context and meeting-prep access.

**Requirements**

| Feature | Requirement | Priority | Notes |
|---------|-------------|----------|-------|
| **Outlook Sync** | All customer-facing meetings from the AE's Outlook calendar for today, filtered to include only meetings with contacts listed on the AE's Salesforce accounts. | P0 | Meeting logic determines which meetings appear. Internal-only meetings are excluded. |
| **Meeting Card Display** | Each meeting shows: meeting time with timezone, meeting title, linked account name, primary attendee name and title, role badge (Decision Maker, Influencer, Champion). | P0 | Role badges sourced from Salesforce contact fields. All fields required for AE context. |
| **Sync Status** | Widget displays subtitle "Upcoming Meetings Synced From Outlook" and a sync status indicator (timestamp or "Last synced X minutes ago") to communicate data freshness. | P0 | Indicator updates as Outlook sync refreshes. |
| **Additional Attendees** | Hover over "+N" indicator to view names and details of additional meeting attendees without navigating away. | P0 | Tooltip-based disclosure; no modal required. |
| **Account Navigation** | Click account name to navigate directly to that account's Salesforce overview page. | P0 | One-click navigation to full account record. |
| **Meeting Prep Access** | Click "View meeting preparation" link to navigate to the Pre-Meeting Prep screen (Epic: Pre and Post Meeting Workflow). | P0 | Gateway to meeting prep workflow; critical user journey. |
| **Empty State** | If no meetings scheduled for today, display: "No customer meetings today. View your full calendar." with link to Outlook calendar. | P0 | Graceful fallback; encourages awareness of upcoming meetings. |
| **Overflow Handling** | If more than 4 meetings, truncate to 4 visible; display "View all N meetings" link to expand or navigate to calendar view. | P1 | Prevents widget from dominating page real estate. |

**Component Guidance**

- Use SLDS 2 Card component for widget container
- Use SLDS 2 Table or stacked List layout for meeting rows
- Implement SLDS 2 Popover for "+N" attendee hover
- Time display format: "2:30 PM - 3:00 PM CT" (12-hour, include timezone)
- Role badge: colored pill with icon and text (e.g., "Decision Maker" in green)

**Metrics (P0)**

- Meeting Prep ClickThrough Rate: percentage of AEs who click "View meeting preparation" per week
- Meeting Information Accuracy: track if meeting details (time, attendees, account) match Outlook source
- Outlook Sync Freshness: p50, p90, p99 lag between Outlook changes and widget update

---

### 2. Performance Metrics (AE Dashboard)

**Purpose:** Surface top KPIs so AEs immediately see how they're tracking against quota and peer cohort.

**Widgets to Display**

1. **Quota Attainment**
   - Display current quota achievement as percentage and absolute value
   - Format: "85% of $2.5M quota"
   - Update cadence: daily
   - Include visual indicator (progress bar or gauge) showing progress toward 100%

2. **Input Goals Progress**
   - Display AE's manually-configured input goals and progress (calls, meetings, emails, outreach activities)
   - Allow AE to configure or edit goals via modal
   - Format: card with multi-row layout showing each goal with progress bar
   - Configuration CTA: "Edit Input Goals"

3. **Pipeline Summary**
   - Display total open opportunity count, sum of pipeline value, and trending indicator
   - Format: "12 opportunities | $4.2M pipeline | down 8% from last week"
   - Clickable to navigate to Opportunities page
   - Update cadence: daily

4. **Peer Standing**
   - Peer-relative ranking for selected metric (quota attainment, pipeline, activity)
   - Rank AE within peer cohort (e.g., "Top 10% of your peer group")
   - Metric selector to choose comparison (Quota, Pipeline, Call Volume, etc.)
   - Collapsible if regional compliance requires hidden rankings
   - Update cadence: weekly

**Component Guidance**

- Implement as individual SLDS 2 Stat cards or a multi-column dashboard grid
- Icons + text for each metric (e.g., target icon for quota)
- No decorative header icons; use metric-specific icons only
- Empty state: "No data available yet" if backend delay

**Metrics (P0)**

- Widget rendering latency (p90 ≤1s for cached metrics)
- Metric accuracy validation

---

### 3. Prioritized Accounts

**Purpose:** Surface AI-identified accounts requiring immediate AE action, with risk classification, GMS impact, and recommended next steps.

**Requirements**

| Feature | Requirement | Priority | Notes |
|---------|-------------|----------|-------|
| **Account Selection Logic** | System surfaces 10% of AE's portfolio per week (minimum 5, maximum 15 accounts). Minimum confidence score threshold enforced. If fewer than 5 accounts meet threshold, surface only qualifying accounts with absolute floor of 3. When 10+ accounts surfaced, at least 1 from each active classification guaranteed. | P0 | Weekly refresh every Monday. Deterministic, explainable algorithm. |
| **Classifications** | All 4 classifications active in V1: At Risk, Untapped Potential, Grow, Re-Engage. Each account receives exactly one primary classification. | P0 | Classification drives recommended action. AI model outputs plain-language reason. |
| **Account Card Display** | Each account displays: account name, classification badge (colored pill), GMS impact estimate, risk signals (when applicable), plain-language reason statement, recommended action statement with contextual detail line. | P0 | Reason statement explains why account surfaced. Action statement is specific and data-driven. |
| **Expand/Accordion Pattern** | Click account card to expand and reveal "Why this account is flagged" detail section with full signal list and confidence scoring. | P0 | Deeper context without cluttering default view. |
| **GMS Impact Display** | Dollar range estimate ($X - $Y) and percentage of AE's remaining quota gap. | P0 | Motivates action; contextualizes opportunity size. |
| **Recommended Actions** | Specific action statement + contextual detail line referencing account-level data. Actions differ by classification (e.g., At Risk: "Schedule Account Health Review"; Grow: "Present Category Expansion Proposal"). Full action catalog in Appendix B of DayPlanner Account Prioritization BRD. | P0 | One action per account; actionable in <5 minutes. |
| **AE Feedback Controls** | Three actions: Act (mark as actioned), Snooze (select reappearance date, max 2 weeks), Dismiss (with dropdown reason: "Not relevant", "Already addressing", "Other"). Feedback stored for model retraining. | P0 | Enables continuous ML feedback loop. Snooze time-select modal required. |
| **Signals Visualization** | When expanded, show triggering signals with definitions and lookback periods. Visual indicator of signal tier (P1, P2, P3) or urgency level. | P1 | Transparency builds AE trust in AI recommendations. |
| **Drag-and-Drop Reordering** | AEs can reorder prioritized accounts within the widget by dragging. Reordered sort persists in user preferences (session-level or account-level per product decision). | P1 | Allows AE to customize workflow to local priorities. |
| **Park Account** | Long-click or toggle to "park" an account for 14 days (removes from daily list, reappears after 14 days or via archive view). | P1 | Balances focus with temporary deprioritization. |
| **Empty State** | If no accounts meet threshold: "All accounts are current. Check back Monday for next week's priorities." Link to full account list or Opportunities page. | P0 | Positive reinforcement for engaged AEs. |

**Component Guidance**

- Accordion pattern using SLDS 2 Accordion component
- Classification badge: colored pill + icon (red for At Risk, green for Grow, yellow for Untapped Potential, blue for Re-Engage)
- GMS impact: dollar figure in bold, percentage in lighter text
- Signals list: table or card layout with signal name, definition, and P-tier badge
- Action buttons: "Act", "Snooze", "Dismiss" inline as secondary buttons

**Metrics (P0)**

- Prioritized Account Adoption: percentage of AEs taking any action on widget per week
- Prioritized Account Interaction: percentage of flagged accounts where AE expands accordion
- Prioritized Account Action: percentage of expanded accounts where AE clicks "Schedule Meeting", "View Full Account", or "Add Task"
- Prioritized Account AI Accuracy: percentage of flagged accounts AEs act on or park (vs. dismiss) per week
- Task Creation Rate: number of tasks created via "Add Task" per AE per week

---

### 4. Action Items

**Purpose:** Surface due-today action items and recommended tasks, with agentic assistance for logging calls, sending emails, and scheduling meetings.

**Action Item Types (MLP Scope)**

1. **Post-Client Meeting**
   - Triggered after AE completes a meeting
   - Action: approve auto-generated summary, send follow-up email, create task
   - Pre-populated with meeting context
   
2. **CIR Call-to-Action**
   - Triggered by CIR (Customer Insight Request) recommendation
   - Action: address CIR-specific account question (e.g., "Submit proof of contract")
   - Form routing based on CIR topic selection
   
3. **Prepare for Upcoming Renewals**
   - Triggered by renewal date approaching (within 90 days)
   - Action: review renewal terms, schedule renewal meeting, create opportunity
   
4. **Pipeline Hygiene**
   - Triggered by system-identified pipeline risk (e.g., stalled opportunity, missing deal details)
   - Action: complete missing fields, advance opportunity stage, remove inactive opportunities
   - Appears as AI card with pattern B treatment (inline pills or PAT-01 card per product decision)

5. **Manual Add Task**
   - AE manually creates task via "+ Add Task" control
   - Voice capture option: "Capture by voice" button opens dictation interface
   - Task saved to Salesforce Task object

**Requirements**

| Feature | Requirement | Priority | Notes |
|---------|-------------|----------|-------|
| **Due Today Band** | All action items due today grouped in collapsible "Due Today" section at top of widget, ordered by priority (system-recommended first, manual tasks second). | P0 | Focuses AE on urgent work. |
| **Agentic Actions** | All agentic actions (Log Call, Send Email, Schedule Meeting, Submit CIR, Approve Summary) are confirmable before execution. AE reviews generated content (email draft, call summary, meeting invite) and approves or edits before committing. | P0 | Three V2.0 design principles locked. |
| **AI Content Attribution** | AI-generated content (email draft, call summary, recommended text) displayed in warm cream container (#EDECE4) with sparkle badge and source attribution (e.g., "Generated by AB Sales Assistant"). | P0 | Builds transparency and trust. |
| **Voice Capture** | "+ Add Task" control includes "Capture by voice" button. Opens dictation interface; AI transcribes voice to text task description. Voice input is optional; text entry always available. | P1 | Reduces friction for quick task creation. |
| **Task Completion** | AE marks task complete via checkbox or "Complete" button. Completed tasks removed from "Due Today" and moved to archive/history section. | P0 | Clear completion path. |
| **Snooze** | AE can snooze action item (except completed tasks) with time-select modal (TBD: max duration, default duration). Item reappears at selected time. | P0 | Allows intentional deferral without dismissal. |
| **Dismiss (with Reason)** | AE can dismiss action item with required reason dropdown: "Not relevant", "Already addressing", "Other" (text entry). Feedback stored for model learning. | P0 | Required reason improves feedback signal quality. |
| **Empty State** | If no action items due today: "No action items due today. Great start!" with motivational messaging or link to all tasks. | P0 | Positive reinforcement. |
| **Data Freshness** | If action items are AI-generated or real-time scored, display data freshness indicator (timestamp or "Last updated X minutes ago"). | P0 | Communicates data currency. |

**Component Guidance**

- Accordion container for "Due Today" band
- Task card layout with task type badge (colored pill: red for Post-Client Meeting, orange for CIR, yellow for Renewal, green for Pipeline Hygiene, gray for manual)
- Title, description, account/opportunity name (if applicable)
- Action buttons: inline secondary buttons (Act, Snooze, Dismiss) or three-dot menu
- Confirm modals for destructive actions (Dismiss with reason, Snooze with time selection)
- Warm cream container for AI-generated content (email draft, summary, etc.)

**Metrics (P0)**

- Action Items Adoption: percentage of AEs taking any action on Tasks widget per week
- Task Completion Rate: percentage of action items completed vs. snoozed or dismissed per AE per week
- Task Creation Rate: number of tasks created via "+ Add Task" per AE per week
- Task Creation Method: number of tasks created by voice capture vs. manual text entry
- Post-Meeting Follow-Up Completion Rate: percentage of completed meetings where AE completes full post-meeting workflow

---

### 5. AB Sales Assistant Integration (Pattern A Vision)

**Purpose:** Embed agentic AI chatbot for context-specific assistance with meeting prep, account analysis, and task execution.

**Scope (P1 / Post-MLP)**

- Persistent chat agent visible on Day Planner, Pre-Meeting Prep, and Account Overview
- Suggested prompts for each screen context (screen-scoped, configurable per context)
- Pre-scoped re-use model for BRD P1 contextual chatbots (Send Email, Schedule Meeting, Submit CIR modals)

**Current Status**

- Pattern A vision is directional; full design and engineering scope TBD
- May 11, 2026 working session identified open questions blocking Figma work
- Defer detailed design until pattern decision finalized and Figma write access enabled

---

## Data Dependencies & Integration Points

### Outlook Integration (P0)

- Real-time sync of AE's calendar events to Salesforce
- Filter: only customer-facing meetings (contacts matched to Salesforce accounts)
- Refresh cadence: continuous (p90 sync lag ≤15 minutes for "Outlook Sync Freshness" metric)
- Data source: Outlook Graph API or native Outlook connector

### Salesforce Integration (P0)

- Account records: account name, classification, industry, segment
- Opportunity records: opportunity name, amount, stage, probability, close date
- Contact records: contact name, title, role badge field (Decision Maker, Influencer, Champion)
- Task records: manual task creation, completion, snooze, dismiss
- Custom field: YoY spend metric (rolling window), account health score, renewal date

### GenAI & Scoring (P0)

- Account prioritization model: outputs classification, GMS impact estimate, reason statement, recommended action
- Pipeline Hygiene Agent: outputs risk signal list, missing field recommendations, action guidance
- AB Sales Assistant: outputs email drafts, call summaries, meeting briefs, suggested prompts

### Configuration & Personalization

- AE Input Goals: editable in modal; stored in Salesforce AE preferences or custom object
- Peer Standing Metric: selector in widget to choose comparison (quota, pipeline, activity, etc.)
- Account Sort Order: drag-and-drop reordering saved to session or user preferences (TBD)
- Sales Manager (SM) Configuration: SM select classification priority (Default: all equal; Custom: High/Medium/Low/Exclude per classification)

---

## User Workflows

### Happy Path: Day Planner Morning Routine

1. AE logs into Sales App; automatically directed to Day Planner
2. AE scans performance metrics: quota at 78%, pipeline up 5%, peer standing top 15%
3. AE reviews Today's Customer Meetings: 3 meetings scheduled, clicks "View meeting preparation" for first meeting
4. AE returns to Day Planner, reviews Prioritized Accounts: 8 accounts flagged, selects 2 for immediate action
5. AE reviews Action Items: 1 post-client-meeting summary to approve, 1 renewal task, 3 manual tasks created yesterday
6. AE approves meeting summary (warm cream AI draft), sends follow-up email
7. AE clicks "Act" on 2 prioritized accounts: system creates reminders or linked tasks
8. AE marks 2 manual tasks complete
9. Session result: AE has clear daily priorities, context for meetings, and visible progress on quota

### Empty State Scenario: New AE Onboarding

1. New AE logs in day 1; directed to Day Planner
2. Page displays onboarding-specific empty states: no meetings, no accounts yet prioritized, no action items
3. Skeleton loaders for metrics while data pipelines backfill
4. CTA: "Complete your profile to see personalized data" or "Your Day Planner will populate as you log activity"
5. After 3 days: real accounts populate based on territory assignment
6. After 1 week: meeting context and action items begin appearing

---

## Error & Loading States

### Loading State

- Skeleton loaders for all widgets while data is fetched
- Static elements (header, empty metrics) display instantly
- Cached widgets (metrics) render within 1s
- AI-generated widgets show spinner for up to 2s
- No page-level "Loading..." state; widget-level loading is preferred

### Error State

- **Outlook Sync Failure:** "Unable to sync meetings from Outlook. Showing last synced data from [timestamp]. Try refreshing the page."
- **Account Prioritization Error:** "Unable to load prioritized accounts. Check back in a few minutes. [Retry] button."
- **Metrics Data Missing:** "Quota data not yet available. Refresh in a few moments."
- **Network Timeout:** Generic "Something went wrong. [Retry] button. Contact [support link] if issue persists."

### Empty State

- **No Meetings Today:** "No customer meetings today. View your full calendar. [Link to Outlook]"
- **No Prioritized Accounts:** "All accounts are current. Check back Monday for next week's priorities."
- **No Action Items:** "No action items due today. Great start!"
- **First Time User (Day 1):** "Your Day Planner will populate as you log activity. For now, view your [full account list / opportunities]."

---

## Design Principles & Patterns

### Core EDGE Design Principles (Locked)

1. **Agentic actions always confirmable before executing.** AE reviews and approves all AI-generated content or recommendations before they take effect.
2. **AI provenance always attributed.** All AI content displayed in warm cream (#EDECE4) container with sparkle badge and source attribution.
3. **No new navigation patterns breaking V1.0 scaffolding.** Preserve existing Salesforce navigation, breadcrumbs, and layout structure.
4. **White widget backgrounds.** All cards and widgets use white backgrounds; no colored card backgrounds.
5. **One primary Brand Blue CTA per surface.** Avoid CTA proliferation; prioritize the primary user action.
6. **No decorative header icons.** Icons serve functional purpose only (metric type, classification, status).
7. **90-character minimum on opportunity names.** Ensure full context in truncated displays.
8. **Standardized talking points subheads.** Consistent format and tone across all meeting briefs and opportunity summaries.

### Component Standards

- **Buttons:** SLDS 2 Button component (Primary: Brand Blue, Secondary: neutral, Tertiary: text-only)
- **Cards:** SLDS 2 Card with white background, consistent padding (16px / 24px)
- **Tables:** SLDS 2 Table with alternating row background (white / gray stripe optional)
- **Modals:** SLDS 2 Modal with standard header, body, footer structure
- **Tooltips & Popovers:** SLDS 2 Popover for hover reveals, Tooltip for brief hints
- **Badges:** SLDS 2 Badge component for status/classification pills
- **Forms:** SLDS 2 Form with required field indicators (*), helper text, error states

### Interaction Patterns

- **Expandable Sections:** Accordion for additional context without navigation
- **Inline Editing:** Inline text edit for AE Input Goals (no modal required; save on blur)
- **Drag-and-Drop:** Reorder accounts or tasks via native drag-and-drop (no library required)
- **Time Selection:** Modal with time picker for snooze reappearance; default to 3 days, max 14 days
- **Voice Input:** Dictation interface with transcription feedback and edit capability
- **Confirm Before Execute:** All AI actions (email send, summary approve, task create) require explicit "Confirm" or "Send" button

---

## Content Guidelines

### Tone & Voice

- Sentence case for all headings, labels, and button text
- Active voice; short, direct sentences
- Avoid jargon unless specific to CPS terminology (e.g., "GMS", "CBM", "HVA")
- Positive framing for empty states and success messages
- No em dashes, directional arrows (>, ->, -), or extraneous punctuation
- Precision over creativity; data-driven language

### Example Copy

| Element | Copy |
|---------|------|
| Widget title | "Today's Customer Meetings" |
| Empty state | "No customer meetings today. View your full calendar." |
| Sync indicator | "Last synced 2 minutes ago" |
| Error state | "Unable to load prioritized accounts. Check back in a few minutes." |
| Action label | "Schedule Account Health Review" |
| Reason label | "Not relevant" |
| Loading state | [Skeleton + no text] |

---

## Accessibility & Compliance

### WCAG 2.1 AA Compliance

- All interactive elements keyboard accessible (tab, enter, space)
- Form fields properly labeled with `<label>` or aria-label
- Color not the only indicator of status (e.g., At Risk account uses red badge + icon, not red text alone)
- Sufficient color contrast (4.5:1 for text, 3:1 for UI components)
- Aria-live regions for status updates (e.g., "Task marked complete")

### Regional Compliance

- EU GDPR: Peer standing widget collapsible for regions where ranking visibility varies
- JP Data Residency: Meeting transcript and personal data flagged for regional storage review
- WW Language Support: Copy framework supports Japanese, German, French localization (localization deferred to post-launch)

---

## Success Metrics & KPIs

### Adoption Metrics (P0)

- **Day Planner Daily Views:** percentage of AE sessions on Day Planner per day (target: >80%)
- **Day Planner Adoption:** percentage of AEs taking any action on Day Planner per week (target: >70%)
- **Day Planner ClickThrough Rate:** percentage of AEs who interact with any feature per week (target: >60%)

### Engagement Metrics (P0)

- **Time Spent on Day Planner:** average session duration per AE per day (target: 3-5 minutes)
- **Widget Error Rate:** percentage of widget load attempts that result in error (target: <1%)
- **Page Load Time (p90):** widget render latency at p90 (target: 1.5s)

### Feature-Specific Metrics

- **Meeting Prep ClickThrough Rate:** percentage of AEs who click "View meeting preparation" (P0 target: >50%)
- **Prioritized Account Interaction:** percentage of flagged accounts AEs expand (P0 target: >60%)
- **Prioritized Account AI Accuracy:** percentage of accounts AEs act on or park (P0 target: >70%)
- **Task Completion Rate:** percentage of action items completed vs. snoozed/dismissed (P0 target: >50%)
- **Action Items Adoption:** percentage of AEs taking action on Tasks widget per week (P0 target: >60%)

### Business Metrics

- **PHS Contribution:** annualized person-hours saved attributed to Day Planner features (target: 23,100 hours/year)
- **Quota Attainment Impact:** correlation between Day Planner adoption and AE quota achievement
- **AE Satisfaction (NPS/CSAT):** post-launch survey (P1 target: >7/10)

---

## Timeline & Handoff

### Key Milestones

- **May 15, 2026:** BRD v13 near-finalized
- **May 18, 2026:** Figma write access enabled (pending Chris Synnott token regeneration)
- **Week of May 20:** V2.0 Day Planner mockup refinement begins
- **Week of May 27:** Action Items widget completed/empty state design review (Kapil assigned)
- **Early June:** Figma high-fidelity designs ready for engineering handoff
- **July 31, 2026:** MLP launch target (Day Planner, Account Prioritization, Action Items, Meeting Workflow)

### Design Handoff Deliverables

- Figma high-fidelity designs (all screens: happy path, empty state, error state, loading state)
- Component spec document (SLDS 2 compliance, interactions, responsive behavior)
- FRD with detailed user stories and acceptance criteria
- UX user stories for engineering backlog
- Annotation document (for each screen: context, BRD user story, AC, interaction behavior, components)

### Engineering Handoff Acceptance Criteria

- All screens rendered at 1440px viewport with responsive handling for mobile/tablet
- Latency targets met: static widgets ≤1s, AI widgets ≤2s, full page ≤1.5s (p90)
- Outlook integration functional with error handling
- Salesforce API integration for accounts, opportunities, contacts, tasks
- Voice capture functional (if in MLP scope)
- Agentic confirm/approve workflows functional (API integration to GenAI backend)
- Skeleton loaders, empty states, and error states implemented
- WCAG 2.1 AA compliance validation passed

---

## Open Questions & Decisions Pending

### Product Decisions

1. **Snooze Duration:** What is the default snooze duration and maximum allowed? (Current: TBD)
2. **Voice Capture Scope:** Is voice task creation in MLP scope or P1? (Current: P1, deferred)
3. **Drag-and-Drop Persistence:** Should reordered account sort persist in session only or across sessions? (Current: TBD)
4. **Park Account Duration:** Is 14-day park duration fixed or configurable by AE? (Current: fixed at 14 days)
5. **Peer Standing Collapsibility:** Should peer standing widget be globally collapsible or per-AE preference? (Current: collapsible per region compliance)
6. **Pipeline Hygiene Pattern:** Inline pills (B1) or PAT-01 AI card (B2) for Pipeline Hygiene recommendations? (Owner: Kapil; blocks Figma work)

### Technical Decisions

1. **Outlook Sync Real-Time vs. Batch:** Should meeting sync be real-time push or scheduled batch refresh? (Current: continuous assumed; p90 ≤15 min target)
2. **Task-to-Opportunity Reconciliation:** Is Pipeline Hygiene recommendation a Salesforce Task object or transient suggestion? (Owner: Sindu, Kapil; affects data model)
3. **Data Freshness Indicator Format:** Should indicator be timestamp, relative text ("2 min ago"), or refresh button? (Current: TBD per widget)
4. **Required Field Guardrails:** Should missing required fields be named in account card or deferred to detail view? (Current: named in card per April 27 decision)

### Engineering Blockers

1. **AB Sales Assistant Response Latency:** What is the response time SLO for AB Sales Assistant and Pipeline Hygiene Agent? (Owner: Shiva, Sindu)
2. **Data Access Authorization:** Can AB Sales Assistant access Outlook, call transcripts, file attachments already integrated with EDGE? (Owner: Shiva)
3. **Territory Scoping for Non-AE Roles:** How does SM/CAM/SAM scoping work for Data Science model output? (Owner: Sindu)
4. **Figma Write Access:** Pending Chris Synnott token regeneration with write scope (blocks V2.0 design updates)

---

## References & Appendices

### Source Documents

- EDGE_UI_BRD_051426.pdf: Primary functional requirements and screen details
- EDGE_ActionItems_BRD_051426.pdf: Action Items widget deep-dive and Pipeline Hygiene specification
- DayPlanner_Account_Prioritization_BRD.pdf: Account prioritization model, signals, classifications, recommended actions
- Figma High-Fidelity-2: File key JhvGvp9tDclKT3tqzHBdgg; primary design source of truth
- SLDS 2 Cosmos Design System: Component library and design tokens

### Glossary

- **EDGE:** Salesforce Lightning redesign project for Amazon Business CPS
- **Day Planner:** AE command center screen; entry point for Prioritize workflow
- **Outlook Sync:** Real-time sync of AE calendar events from Outlook to Salesforce
- **Prioritized Accounts:** AI-identified accounts surfaced weekly for action
- **Action Items:** Tasks and recommended actions due today, with agentic assistance
- **GMS:** Gross Merchandise Sales; account spending metric
- **CIR:** Customer Insight Request; form submission for specific account questions
- **Pipeline Hygiene:** Risk detection and mitigation for stalled or incomplete opportunities
- **AB Sales Assistant:** Agentic chatbot for meeting prep, account analysis, task assistance
- **SLDS 2:** Salesforce Design System version 2; component library and design tokens
- **Cosmos:** SLDS 2 theme variant used in EDGE
- **P0/P1/P2:** Priority tiers (P0: MVP must-have; P1: post-launch nice-to-have; P2: backlog)
- **MLP:** Minimum Launchable Product; launch target is July 31, 2026
- **Warm Cream:** Design color #EDECE4 used for AI-generated content containers
- **Sparkle Badge:** Visual indicator (sparkle icon) denoting AI-generated or AI-assisted content

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | May 18, 2026 | Initial project brief created; all sections complete; reflects FRD v13 and recent stakeholder alignment |

---

**Next Step:** Share brief with engineering and product team. Confirm product decisions (snooze duration, voice capture scope, peer standing collapsibility) and technical blockers (Outlook sync, data access, response latency SLOs) in synchronous meeting. Unblock Figma write access for V2.0 design refinement.
