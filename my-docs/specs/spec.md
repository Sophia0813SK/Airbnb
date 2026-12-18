# Spec: Airbnb

## User stories

### Story 1 — Search for stays (Priority: P1)

As a traveler, I want to search for stays by location and dates so that I can find places to book.

Why P1: Searching is the first step to finding and booking a stay.

Acceptance scenarios:

1. Given I am on the Home page, When I enter a location and dates and search, Then I see matching listings on the Search results page.

### Story 2 — View listing details (Priority: P1)

As a traveler, I want to view a listing's details so that I can decide whether to book it.

Why P1: Travelers need to see photos, description, and price before booking.

Acceptance scenarios:

1. Given I see a listing card, When I click it, Then I see the listing's photos, name, location, description, and price.

### Story 3 — Book a stay (Priority: P1)

As a traveler, I want to book a stay so that I can reserve a place (demo, no real payment).

Why P1: Booking is the main goal of the site.

Acceptance scenarios:

1. Given I am on a listing's detail page, When I click the Reserve button, Then I see the Confirm and pay page.
2. Given I am on the Confirm and pay page, When I choose a payment option and click Next, Then I see a booking confirmation.

## Edge cases

- No search results: show a message saying no stays were found
- Listing with no photos: show a placeholder image

## Functional requirements

- FR-001: The site MUST show a search form on the Home page with location and date fields
- FR-002: The site MUST display listings as cards with photos, name, location, and price
- FR-003: The site MUST show a listing detail page with photos, name, location, description, and price
- FR-004: The site MUST provide a book button on the listing detail page
- FR-005: The site MUST show a booking confirmation after the user clicks book (demo only)
- FR-006: The site MUST show a Confirm and pay page with payment options, reservation summary, and price details

## Key entities

- Listing: name, photos, location, price, description

## Success criteria

- SC-001: A traveler can search for stays, view a listing, and complete a booking flow

## Clarifications

### Session 2026-12-14

- Q: What is the name of the project? → A: Airbnb (chosen in chat)
- Q: What is the project in one sentence? → A: A place to find and book stays (chosen in chat)
- Q: Who are the main users? → A: Travelers looking for stays (chosen in chat)
- Q: What three mood words describe the look? → A: Clean, warm, inviting (chosen in chat)
- Q: What do travelers want to do on the site? → A: Search, browse and book stays (chosen in chat)
- Q: What are the must-have features for the first version? → A: Search, listing details, booking (chosen in chat)
- Q: What pages do you need besides Home? → A: Listing details + Search results (chosen in chat)
- Q: What is explicitly out of scope? → A: Host/host tools, User accounts/login, Payments (chosen in chat)
- Q: What are 3–5 guiding principles for this project? → A: Fast, simple, visual, trustworthy (chosen in chat)
- Q: How should the website talk to users? → A: Friendly and helpful (chosen in chat)
- Q: What are the page titles for Home, Search Results, and Listing? → A: Stay / Search results / Listing (chosen in chat)
- Q: How will you know the website works? → A: A traveler can search, view and book (chosen in chat)
- Q: Does this capture your user stories? → A: Yes, those three stories (chosen in chat)
- Q: What are the key entities? → A: Listing: name, photos, location, price, description (chosen in chat)
- Q: What sections does the Home page have? → A: Hero search + listing cards (chosen in chat)
- Q: What sections does the Listing detail page have? → A: Photos + details + book button (chosen in chat)
- Q: What heading and placeholder text on the Home page hero? → A: 'Find your next stay' + 'Search destinations' (chosen in chat)
- Q: What does the book button say on the listing page? → A: 'Book now' (chosen in chat)
- Q: What heading above the listing cards on the Home page? → A: 'Popular stays' (chosen in chat)
- Q: What heading on the Search results page? → A: 'Results for [location]' (chosen in chat)
- Q: Should we add a Booking page? → A: Yes, added as /booking with "Confirm and pay" title (from Figma screenshots)

