# Phone records and disclosure groups

Design reference for Christine’s Beedy implementation, 8 December 2026.

Open `/patterns/mobile-records.html` on a local dashboard build. It contains Team members, Calendar Months and Awards obligations, including a pending invitation, long names/email, an unpublished match requirement, an empty month, inline editors and three text sizes. The examples are fictional; their edits are page-local. This is a reusable design/interaction reference, not a new account or invitation implementation.

## Design thesis

**Keep the record together; change its arrangement when space runs out.**

Centring’s brand guide describes clear, spacious editorial structure, legible interfaces, precise labels and human control. Its audience is small nonprofit teams carrying several responsibilities. On a phone, a person should be able to read one record and decide what to do without remembering a name while scrolling sideways to find its state. Space should reduce that memory burden, not simply make a desktop table smaller.

The current dashboard’s design supplies the material: white paper, ink text, thin neutral rules, quiet supporting surfaces, Sentient for headings and Arial/Helvetica for functional text. Kiwi green identifies selection, focus and deliberate emphasis. The marketing page’s oversized type, motion and character artwork are not needed inside every operational record. Keep the warmth in the language and the calm in the structure.

These principles come from the supplied [brand guide, pages 2–4 and7–8](https://github.com/Bhola-Rice/centring-website/blob/staging/docs/Centring-Beedy-Brand-Guide.pdf), checked against [current dashboard brand.css](../web/brand.css), [Settings](../web/settings.css) and [workspace container queries](../web/workspace-layout.css). Source reviewed at `6c3a5467a9081ca5d0c939ce11dabd73a05d7139`. New thresholds and interaction rules below are the proposed extension, not a claim that the brand guide already specifies them.

## Two reusable pieces

### Disclosure group

Use the same header for a month, a Team collection or another list that opens and closes:

- Group name first. A second line gives a meaningful count/summary, such as “3 people · 1 invitation pending” or “2 deadlines · 2 published”. Do not confuse a pending invitation with an active seat.
- A trailing chevron points down when closed and up when open. The entire header is the toggle, at least 44px high, with a visible keyboard focus ring. It is not a swipe interaction.
- Keep the summary useful while closed; do not truncate the only meaningful count to fit one line. Both lines wrap.
- Use native `details/summary`, or a button with `aria-expanded` and `aria-controls` when the host application controls the state. Never place an invite/edit button inside the toggle. Put collection actions outside it.
- Groups open independently. Opening one must not automatically close another person’s editor. Keep a stable key and retain unsaved fields when the group is closed or the layout changes. In an application that unmounts closed panels, keep the draft in the established record/visit state.
- The reference opens the first populated group and keeps the next empty month closed. The real application should retain the person’s current open groups; this is not a new persistence requirement.

Use one quiet boundary for the group header. On phones, avoid a bordered outer card enclosing another set of bordered cards.

### Responsive record

Keep desktop tables where columns support comparison. When they no longer fit, let each complete row become one vertically readable record:

1. **Identity:** person name and email; opportunity and funder; obligation and award.
2. **State:** directly below the identity, in words. Preserve any established service state/color mapping; color must never be the only signal.
3. **Facts:** short visible labels with their values. Keep every field from the desktop table. A compact two-column facts area is appropriate only while the available space supports it; use one column on phones.
4. **Action:** next to the record it affects, after its facts. Prefer a specific label (“Edit role”, “Edit obligation”), with the record’s identity in the accessible name when needed. Keep rare actions in a separately named disclosure or the host’s established menu.

Do not hide State, Match requirement, clause/source information or unknown values to make a row fit. “Not published” is different from zero, no match and not applicable. Long names, email addresses, currencies and source words wrap. Do not invent a total, deadline, permission or invitation state.

## Application mappings

| Surface | Identity + state | Labeled facts | Actions |
| --- | --- | --- | --- |
| Settings Team | Name, email; active/invitation state | Role, last activity, invitation expiry when supplied | Existing permitted member/invitation actions; no action on the group toggle |
| Calendar Months | Opportunity, funder; application state | Due date, available funding, match requirement, funding area | Existing link/editor, if present; opening a month does not select or edit a grant |
| Awards obligations | Description, award; obligation state | Kind, due date, agreement clause | Existing view/edit/complete controls under their current rules |

The website dashboard currently documents shared workspace sign-in and lacks individual invitations/role permissions. The Team example describes the target presentation for Beedy’s existing contract. It does not claim those permissions exist in this dashboard or authorize a new access model.

## Dimensions and behavior

Reuse the host application’s equivalent brand tokens rather than copying CSS values across applications.

| Element | Reference choice |
| --- | --- |
| Canvas / text | `--paper` white / `--ink` #20221E |
| Secondary text / rules | `--muted` #6C7067 / `--line` #DFE2DA |
| Focus / selection | `--focus` #497E1D / existing green selection tint |
| Functional text | 16px default; 14px supporting labels; scales with text preference |
| Headings | Sentient Regular; page 36px phone / 48px desktop; sections 28.8px |
| Action and form targets | At least 44px; text wraps; no hover-only actions |
| Record | 8px corners, thin rule, 16px phone inset, 16px between facts/records |
| Controls | 4px corners; neutral resting surface; clear focus/active feedback |
| Responsive boundary | Record container at 64em or narrower → cards;36em or narrower → one fact column |

Those are content thresholds for this six-column reference, not device detection or a universal “phone=768px” rule. The container inherits text size; Larger text therefore needs cards sooner. Test the actual columns in their actual pane, including when Beedy is open. A main page can become narrow on a desktop.

Keep the same record IDs, controls and editor nodes when resizing. Do not render separate mobile and desktop forms: that risks duplicate IDs, lost drafts, mismatched permissions and two controls modifying one record. This reference reflows one native table and retains explicit table/row/header/cell roles. Header labels stay in the accessibility tree; repeated visual phone labels are `aria-hidden`. Confirm semantics in the target screen reader/browser before acceptance.

No horizontal scrolling for these ordinary records. Preserve scrolling for spatially meaningful timelines, charts or genuine matrices; hiding columns is not an acceptable substitute. Preserve any existing sorting/filtering and announce their changes according to the host application’s conventions.

## State and recovery

- **Loading:** show the named group and a written loading state. An unknown count is not zero. Opening must work on the first activation.
- **Empty:** show a confirmed zero with a short explanation. Keep the group discoverable.
- **Read failure:** retain last confirmed records, identify the failed read and provide Retry in that group. Do not replace content with a blank success state.
- **Save pending/refused:** use the existing host guard and service contract. Prevent duplicate sends, preserve values on refusal, keep a useful local error and require an explicit retry. A viewport change cannot submit or reset a form.
- **Collapse during editing:** keep the draft. If a draft becomes inaccessible or must be discarded, use the host’s existing explicit decision flow; never silently discard it.
- **Scope changes:** keep organization, principal, record and visit ownership guards intact. Responsive styling does not grant access or make a stale action current.

## Handoff to Christine

The final direction is stacked records on phones, not a temporary layout to replace later. Reuse the disclosure header and identity → state → facts → action order across the Team table, Months and obligations. Match the current app’s token names and existing event/permission handlers. No new service behavior is required to adopt the layout.

The existing Beedy [#2875 record pattern](https://github.com/Centring-io/Beedy_MVP/pull/2875) is the implementation starting point for Calendar and Awards, and [#2872](https://github.com/Centring-io/Beedy_MVP/pull/2872) separately covers equal closing-soon tiles. Check their integration status before copying or reimplementing. This reference makes the broader design intent and Team mapping explicit.

Acceptance: at 320/390px and enlarged text, every record retains all its facts with no sideways page/record scroll; each state is beside its identity; group toggle and actions are distinct 44px targets; keyboard activation/focus are visible; long Unicode names/emails and unknown values remain readable; an unsaved editor retains its actual node, text and focus across phone/desktop resizing; an empty/read-failed group is distinguishable from loading. Browser QA results and limits belong in the PR; emulated Chrome is not physical iPhone/Safari or screen-reader acceptance.

## Reproduce the browser verification

After `npm ci`, `npm test`, `npm run build` and `npm run dev` in `dashboard`, run the opt-in check with an installed Puppeteer Core module and Chrome:

```sh
PUPPETEER_MODULE=/absolute/path/to/puppeteer-core \
CHROME_PATH=/absolute/path/to/chrome \
MOBILE_RECORDS_URL=http://127.0.0.1:7788 \
node scripts/check-mobile-records.cjs
```

`QA_OUTPUT_DIR` optionally selects the evidence directory; the default is `centring-mobile-patterns-proof` under the operating system’s temporary directory. The script measures all six records/all 36 cells at five widths and three text preferences, inspects the rendered accessibility tree, activates disclosures with Enter/Space, checks local invalid-edit/cancel/save behavior, retains Unicode drafts and actual input identity/focus across resizing/collapse, and asserts no network writes. It creates phone/desktop captures and a JSON result. It does not exercise real invitation/member permissions or an API save.

## Verification on 8 December 2026

- Node24: `npm test` passed all 169 checks; `npm run build` passed with 102 static assets. No production application route or stylesheet inclusion changed.
- Chrome 159: all 15 width/text combinations passed (320/390/768/1024/1440 ×standard/large/larger). Six records retain all 36 fields; page, records and controls fit horizontally. Visible action/disclosure/select heights are at least 44px. The actual accessibility tree contains three tables, 18 column headers and 36 cells.
- Enter/Space open and close groups. Unsaved Unicode input retains the same DOM node, value and focus across phone/tablet/desktop resizing; closing/reopening the group retains its draft. Cancel restores the trigger focus and clears validation. Whitespace-only edits are rejected; a valid example edit updates only the page. The reference made no network writes and raised no page errors.
- Existing dashboard smoke: uploaded a synthetic local questionnaire, opened its manual draft and typed at 1440/768/390 with Beedy’s actual floating panel open. No model request was sent. The existing phone panel overlaps the editor; this is a programmatic-focus/keyboard smoke check, not proof that editor and panel are simultaneously readable. The pattern stylesheet is absent from that app route. Earlier driver attempts used a docked-only class or a detached startup button; they are not counted as passing checks.
- The exported standalone HTML opens from disk with embedded Sentient, styles and interactions, with no network requests. It is a reference export, not a hosted deployment.

[Measured layouts and keyboard results](evidence/mobile-records-20261208/results.json), [source hashes](evidence/mobile-records-20261208/source-hashes.json), [phone Team](evidence/mobile-records-20261208/team-390.png), [phone Months](evidence/mobile-records-20261208/months-390.png), [phone obligations](evidence/mobile-records-20261208/obligations-390.png), and [desktop reference](evidence/mobile-records-20261208/desktop-1440.png) are retained with losslessly compressed test/build/browser logs. No physical Safari/iPhone, VoiceOver or hosted Beedy integration is claimed. Those remain integration acceptance checks.
