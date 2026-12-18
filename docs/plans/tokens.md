---
kind: tokens
revision: 1
status: approved
source_url: https://www.figma.com/design/Gmbr95TiGHEMYR9qcvbjhJ/Airbnb-UI-Kit--Community-?node-id=245-3518&m=dev
palette_hash: 96ab90aac01017b67aad628c9233f32228db095579982186ed7f5ef232309995
content_hash: 2a775bf64ff4026df707a95c94fbbf2ce07db1ebca96d7b70d98e92e5677e803
open_questions: 0
---
# Airbnb UI Kit — Color Role Proposals

## Figma file / node
- File: Airbnb UI Kit (Community) — `Gmbr95TiGHEMYR9qcvbjhJ`
- Node: `245:3518`
- Imported at: 2026-11-19

## Primitives (from Figma)

| Primitive | Hex | Figma name |
|---|---|---|
| shade-01 | #FFFFFF | Shade 01 |
| shade-02 | #222222 | Shade 02 |
| shade-02-5 | #222222 (5%) | Shade 02 - 5% |
| shade-02-30 | #222222 (30%) | Shade 02 - 30% |
| neutral-01 | #F7F7F7 | Neutral 01 |
| neutral-02 | #EBEBEB | Neutral 02 |
| neutral-03 | #DDDDDD | Neutral 03 |
| neutral-04 | #D3D3D3 | Neutral 04 |
| neutral-05 | #C2C2C2 | Neutral 05 |
| neutral-06 | #B0B0B0 | Neutral 06 |
| neutral-07 | #717171 | Neutral 07 |
| neutral-08 | #5E5E5E | Neutral 08 |
| primary-01 | #F6475F | Primary 01 |
| primary-02 | #FF385C | Primary 02 |
| accent-01 | #F6D7DF | Accent 01 |
| accent-02 | #D03660 | Accent 02 |
| error-01 | #FEF8F6 | Error 01 |
| error-02 | #C13515 | Error 02 |
| discounts | #008A05 | Discounts |
| link | #004CC4 | Link |

<!-- token-mappings:start -->
| Role | Primitive | Figma node | Value | Reason |
|---|---|---|---|---|
| bg | shade-01 | 245:3518 | #FFFFFF | "Shade 01" — main white background in Airbnb kit |
| surface | neutral-01 | 245:3518 | #F7F7F7 | "Neutral 01" — lightest neutral, card/section background |
| surface-raised | shade-01 | 245:3518 | #FFFFFF | "Shade 01" — elevated elements (dropdowns, modals) on neutral bg |
| border | neutral-03 | 245:3518 | #DDDDDD | "Neutral 03" — default divider/border in Airbnb kit |
| border-strong | neutral-05 | 245:3518 | #C2C2C2 | "Neutral 05" — higher-contrast border for focus/emphasis |
| text | shade-02 | 245:3518 | #222222 | "Shade 02" — primary text color in Airbnb kit |
| text-secondary | neutral-07 | 245:3518 | #717171 | "Neutral 07" — secondary/muted text |
| text-disabled | neutral-05 | 245:3518 | #C2C2C2 | "Neutral 05" — low-contrast disabled text |
| primary | primary-02 | 245:3518 | #FF385C | "Primary 02" — Airbnb signature Rausch red for CTAs |
| primary-hover | primary-01 | 245:3518 | #F6475F | "Primary 01" — slightly darker red for hover state |
| primary-active | accent-02 | 245:3518 | #D03660 | "Accent 02" — deepest red for pressed/active state |
| on-primary | shade-01 | 245:3518 | #FFFFFF | White text on primary red backgrounds |
| danger | error-02 | 245:3518 | #C13515 | "Error 02" — destructive/danger actions |
| success | discounts | 245:3518 | #008A05 | "Discounts" — green, used for positive/success states |
| warning | accent-01 | 245:3518 | #F6D7DF | "Accent 01" — light warm tone for warning backgrounds |
| info | link | 245:3518 | #004CC4 | "Link" — blue for informational messages |
<!-- token-mappings:end -->

<!-- token-contrast:start -->
Normal text needs 4.5:1; disabled text is exempt. Colors are never adjusted automatically.
| Text | Background | Contrast | Result |
|---|---|---|---|
| text | bg | 15.91:1 | pass |
| text | surface | 14.85:1 | pass |
| text | surface-raised | 15.91:1 | pass |
| text-secondary | bg | 4.88:1 | pass |
| text-secondary | surface | 4.56:1 | pass |
| text-secondary | surface-raised | 4.88:1 | pass |
| text-disabled | bg | 1.78:1 | disabled (exempt) |
| text-disabled | surface | 1.66:1 | disabled (exempt) |
| text-disabled | surface-raised | 1.78:1 | disabled (exempt) |
| on-primary | primary | 3.52:1 | warning |
| on-primary | primary-hover | 3.51:1 | warning |
| on-primary | primary-active | 4.80:1 | pass |
| danger | bg | 5.54:1 | pass |
| danger | surface | 5.18:1 | pass |
| warning | bg | 1.34:1 | warning |
| warning | surface | 1.25:1 | warning |
| success | bg | 4.53:1 | pass |
| success | surface | 4.23:1 | warning |
| info | bg | 7.42:1 | pass |
| info | surface | 6.92:1 | pass |
<!-- token-contrast:end -->

## Student review

- Q: Use these color role mappings? → A: Use these roles (AI proposal, chosen in chat)
- All 16 role → primitive mappings accepted
- `pnpm ds:apply-token-plan --prepare` computes contrast and hashes (does not approve)
- After student approves: set status: approved, run `pnpm ds:apply-token-plan`
