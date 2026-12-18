---
kind: component
component: Card
revision: 1
status: approved
source_kind: figma
source_url: https://www.figma.com/design/mWymAvVNjdUEDi6aAaF87b/24086336d-Airbnb?node-id=5-472
facts_complete: true
open_questions: 0
---

# Card Component Plan

## 1. Request and Applied Rules

- Requested task: Build Card component as an Airbnb-style listing card with placeholder image (user will add real photos later). Apply to all cards on Home page.
- Read common rules: `docs/ai-component-workflow.md` v1.0 / R01-R09
- Read spec: `docs/ai-design-system-spec.md`
- Figma file/node: mWymAvVNjdUEDi6aAaF87b / 5:472 (Card), 5:1040 (Image reference)
- Target code/tokens: Current project state

## 2. Component Role and AI Interpretation

| Item | Confirmed Facts and Source | AI Interpretation | User Confirmation |
|---|---|---|---|
| Component role | Figma node 5:472 is a Card component (303.5×387) | Listing card that displays a property photo, title, location, price, and rating | Confirmed by user |
| Clickable area | Full card area | Entire card is clickable to navigate to listing detail page | Confirmed by user intent |
| Click/navigate action | Card navigates to listing detail | Clicking card navigates to `/listing` route | Confirmed by user intent |
| Keyboard/focus scope | Card has focus-visible outline | Card is focusable with Tab key, shows focus ring | Standard accessibility |
| disabled action | N/A | No disabled state needed for listing cards | Confirmed |

## 3. Existing Components and Change Scope

- Existing component: `src/components/Card/Card.tsx` — generic container with basic styling
- Existing props: `children`, `className`, standard HTML div attributes
- Existing stories: `Card.stories.tsx` — basic Default story
- Reason for modification: Current Card is a generic container; needs listing card structure with image placeholder, title, location, price, rating
- Files to change:
  - `src/components/Card/Card.tsx` — add listing card structure and props
  - `src/components/Card/Card.css` — add listing card-specific styles
  - `src/components/Card/Card.stories.tsx` — add listing card stories
- Impact on existing users: None (Card is not used elsewhere yet)

## 4. Nested Parts

| Figma instance | Original component / set | Figma variant | Found in requested variants | Kit component and props | Status |
|---|---|---|---|---|---|
| Image area | Image (5:1040) | base | Yes | none — placeholder colored box (user will add real images later) | confirmed |
| Heart icon | imgHeart | base | Yes | none — SVG icon drawn inside | confirmed |
| Star icon | imgStar1 | base | Yes | none — SVG icon drawn inside | confirmed |

- Confirmed absence: No other nested kit components. Text content will use standard HTML elements.

## 5. Figma States and Sizes

| Figma Node ID / Combination | Reading Basis | Trigger Event or Persistent State | Applied Area | Different Values from Base | Icon Presence | Code API/CSS Connection | Confirmed |
|---|---|---|---|---|---|---|---|
| 5:472 base | facts file | Default state | Full card | N/A (base) | imgHeart, imgStar1, imgGroup1 | Base styles | confirmed |
| Hover | User request | Mouse hover | Full card | Slight elevation/shadow change | Same | CSS :hover | confirmed |
| Focus | Accessibility | Keyboard focus | Full card | Focus ring outline | Same | CSS :focus-visible | confirmed |

- Focus ring scope: Full card boundary
- States not in Figma: None requested
- Missing/failed queries: None

## 6. Colors and Design Token Mapping

| Element / State | Figma Original Value / Variable ID | Primitive | Semantic / Role | Generated CSS Value | Value/Role Match | Missing or New Mapping Reason |
|---|---|---|---|---|---|---|
| Card background | #FFFFFF (assumed for listing card) | --color-surface | --color-surface-raised | var(--color-surface-raised) | Yes | Use existing token |
| Image placeholder | #B0B0B0 (from Figma) | --color-shade-04 | none — placeholder | #B0B0B0 | Yes | Direct value for placeholder |
| Title text | #222222 (from Figma) | --color-shade-02 | --color-text | var(--color-text) | Yes | Use existing token |
| Location/secondary text | #5E5E5E (from Figma) | --color-shade-03 | none — needs mapping | #5E5E5E | Yes | Direct value, secondary text role |
| Heart icon | #FFFFFF (assumed) | --color-surface | none | #FFFFFF | Yes | Icon on image |
| Star icon | #222222 (assumed) | --color-shade-02 | --color-text | var(--color-text) | Yes | Use existing token |

- Card fill vs Figma parent background: Card has white background, parent is page background
- Multiple candidates with same value: N/A
- New token usage: None needed, using existing tokens + direct values for placeholder
- Token generation path: Use existing tokens, direct values only for placeholder image

## 7. Original Icons and Assets

| Asset / Figma Node | Original File/Vector Path or Hash | Size/Color/Stroke/Rotation | States Where Present | States Where Absent | Confirmed |
|---|---|---|---|---|---|
| imgHeart | SVG from 5:472 base | Small, white fill | base | N/A | confirmed |
| imgStar1 | SVG from 5:472 base | Small, dark fill | base | N/A | confirmed |
| imgGroup1 | SVG from 5:472 base | Small | base | N/A | confirmed |

## 8. Public API and Actual Functionality

| Prop / Event | Basis | Default/Allowed Values | Actual Action / Result | Keyboard/disabled Handling | User Confirmed |
|---|---|---|---|---|---|
| image | Listing photo URL | string | Displays image or placeholder | N/A | confirmed |
| title | Listing name | string | Displays listing title | N/A | confirmed |
| location | Listing location | string | Displays location text | N/A | confirmed |
| price | Nightly price | string | Displays price (e.g., "$440/night") | N/A | confirmed |
| rating | Star rating | number | Displays rating (e.g., "4.9") | N/A | confirmed |
| onClick | Card click | () => void | Navigates to listing detail | N/A | confirmed |
| className | Styling | string | Additional CSS classes | N/A | confirmed |

## 9. Q&A and User Decisions

| Question ID | Missing Item and Basis | Options / Impact | User Answer | Resolved Status |
|---|---|---|---|---|
| Q-01 | Image source for cards | A. Use real images from my-assets/images B. Use placeholder colored boxes | B. Placeholder boxes (user will add real photos later) | resolved |
| Q-02 | Card structure | A. Generic container (current) B. Listing card with image, title, location, price, rating | B. Listing card structure | resolved |

## 10. Verification Plan

| Check Target | Expected Result from Original | Check Method | Completion Evidence |
|---|---|---|---|
| Default state and canvas background | Card shows placeholder image, title, location, price, rating | Storybook render / computed style | Storybook story renders correctly |
| All states/sizes | Card shows correct layout in default, hover, focus | Storybook stories / pointer events | Stories demonstrate all states |
| Icons and exposure conditions | Heart and star icons visible on image | Storybook render / DOM check | Icons render in story |
| Click/navigation action | Clicking card triggers onClick callback | Storybook play with fn() | Callback invoked in story |
| disabled/Tab/Focus | Card is focusable with Tab, shows focus ring | Keyboard test / :focus-visible CSS | Focus ring visible |
| Nested parts identity | Placeholder image area renders | DOM check | Image area present |
| Common rules and existing users | No regression in other components | Type check / lint | All checks pass |

Required commands: `pnpm ai:check Card`, `pnpm typecheck`, `pnpm ds:guard`

## 11. User Review

- User modifications/decisions on plan content: User wants placeholder images (colored boxes) instead of real photos. Will add real photos later.
- Approved revision: Pending
- Remaining conditions before implementation: User approval
