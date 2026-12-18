# Plan

## Design system (Storybook)

### Brand

- Figma file: https://www.figma.com/design/mWymAvVNjdUEDi6aAaF87b/24086336d-Airbnb
- Mood words: Clean, warm, inviting

### Token intent

- Main action: Highlight the primary action (search, book) in a warm, inviting color
- Text: Clean, readable text on a light background
- Notes from the documents: Colors and fonts come from the Figma file. Mood: clean, warm, inviting.

### Parts

| Part | Used for | Stories / FR |
|---|---|---|
| Button | Search submit, Reserve, Next | Story 1, Story 3, FR-001, FR-004, FR-006 |
| Card | Listing cards, booking card, reservation summary | Story 1, Story 2, Story 3, FR-002, FR-006 |
| Link | Navigation, breadcrumbs, footer links | All stories |
| RadioButton | Payment options on Booking page | Story 3, FR-006 |
| Search | Location search field on Home | Story 1, FR-001 |
| Text | Headings, descriptions, prices | All stories |
| TextInput | Date inputs in search form | Story 1, FR-001 |
| Tile | Photo gallery on listing page, bedroom photos | Story 2, FR-003 |

## Website

### Pages

| Page | Route | Title | What it's for | Stories / FR |
|---|---|---|---|---|
| Home | / | Stay | Search and browse stays | Story 1, Story 2 |
| SearchResults | /search | Search results | Show listings that match a search | Story 1 |
| Listing | /listing | Listing | Show one listing's details and book it | Story 2, Story 3 |
| Booking | /booking | Confirm and pay | Review reservation details and choose payment | Story 3 |

### Sections and copy

#### Home (/)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Hero with search | Search, TextInput, Button | Heading: "Find your next stay", placeholder: "Search destinations" |
| Listing cards grid | Card, Text | Heading: "Popular stays" |

#### SearchResults (/search)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Results list | Card, Text | Heading: "Results for [location]" |

#### Listing (/listing)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Link, Search, Button | Airbnb logo, "Anywhere", "Any week", "Add guests", "Become a Host" |
| Breadcrumb | Link | "Home / South Korea / Jeju Island" |
| Title and rating | Text | "Kalani's guesthouse TAHAA", "4.9 ★ 107 reviews" |
| Photo gallery | Tile | 5 listing photos |
| Listing info | Text, Card | "Entire home in Geomun-dong, South Korea", "4 guests · 2 bedrooms · 2 beds · 2 bathrooms" |
| Host info | Card | "Meet Annie, Superhost" |
| Amenities | Card | "Top 10% of homes", "Near Aewol Beach", "Entire place to yourself", "Self check-in" |
| Description | Text | "Stay 2572 provides a 40-pyeong space...", "Show more" |
| Where you'll sleep | Text, Tile | "Bedroom 1", "Bedroom 2" with photos |
| Booking card | Card, Button, Text | "$560 $440/night", "4.98 ★ 107 reviews", Check-in/Checkout dates, Guests, "Reserve", Price breakdown |
| Inspiration | Text, Link | "Inspiration for future getaways", city links |
| Footer | Text, Link | Support, Hosting, Airbnb links, "© 2026 Airbnb, Inc." |

#### Booking (/booking)

| Section | Parts | Copy (exact words) |
|---|---|---|
| Header | Link, Search, Button | Airbnb logo, "Become a Host" |
| Title | Text | "Confirm and pay" with back arrow |
| Payment options | RadioButton, Text | "1. Choose when to pay", "Pay £340.91 now", "Pay £0 now", "Pay in 3 payments with Klarna" |
| Next button | Button | "Next" |
| Payment method | Text | "2. Add a payment method" |
| Review reservation | Text | "3. Review your reservation" |
| Reservation summary | Card, Text | "STAY 2572", "4.98 (487)", "Guest favourite", "Free cancellation", Dates "22–24 Jan 2027", Guests "1 adult", Price details, Total "£340.91" |
| Rare find banner | Text | "Rare find! This place is usually booked" |
| Inspiration | Text, Link | "Inspiration for future getaways", city links |
| Footer | Text, Link | Support, Hosting, Airbnb links, "© 2026 Airbnb, Inc." |

### Data and actions

- Search form: demo data, filters listings by location text
- Book button: navigates to Booking page with reservation details
- Payment options: demo only, "Next" button shows confirmation
- Change buttons on Booking page: demo only, no real date/guest changes
