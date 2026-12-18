---
kind: page
site: Airbnb
revision: 4
status: approved
source_ref: my-docs/specs/plan.md; my-website/figma/Home.png; my-website/figma/Listing.png; my-website/figma/Booking.png
facts_complete: true
open_questions: 0
---

# Website assembly plan

```page-spec
{
  "title": "Airbnb — Stay",
  "locale": "en",
  "catalog": {
    "Button": {
      "codeHash": "f4adbcecdd0616b2012ca44e42f199060984dcbd8287308dfec7edb294c1fd5b",
      "cssHash": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "282a2dfb1c1f7b0a47cdb43f2d9175af4fc448c94e4e608fc1a00726bce6e379"
    },
    "Card": {
      "codeHash": "ef6d57c851fb8fa9a6f78865a19ab7619a1e2ef8ddd816866a2ec1dd76ee85b9",
      "cssHash": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "282a2dfb1c1f7b0a47cdb43f2d9175af4fc448c94e4e608fc1a00726bce6e379"
    },
    "Link": {
      "codeHash": "6b438dbfa9b2754bc5f64b9692c889d17186aa6db40486a1fe79f3c1ba592b07",
      "cssHash": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "282a2dfb1c1f7b0a47cdb43f2d9175af4fc448c94e4e608fc1a00726bce6e379"
    },
    "RadioButton": {
      "codeHash": "274e8a0a36db07b961c4a386d60dcf346e6f9908b02194f46a47fd857db7ff41",
      "cssHash": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "282a2dfb1c1f7b0a47cdb43f2d9175af4fc448c94e4e608fc1a00726bce6e379"
    },
    "Search": {
      "codeHash": "8429984139f9a9489e26a88bfa141e705f694d94b87fd71244fc0a1f64fe70c0",
      "cssHash": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "282a2dfb1c1f7b0a47cdb43f2d9175af4fc448c94e4e608fc1a00726bce6e379"
    },
    "Text": {
      "codeHash": "0d57b4694c36106cdeb5922d75c0b7af024f92b3e914df98e27d82a34a50076c",
      "cssHash": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "282a2dfb1c1f7b0a47cdb43f2d9175af4fc448c94e4e608fc1a00726bce6e379"
    },
    "TextInput": {
      "codeHash": "a53684a91cb4dea601b94f05217fca41ff6e2d605a0b530ed7637169347f819e",
      "cssHash": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "282a2dfb1c1f7b0a47cdb43f2d9175af4fc448c94e4e608fc1a00726bce6e379"
    },
    "Tile": {
      "codeHash": "5bf8113236a9e88e3cc73241561ecf54bced73f6ba281ebd3cbca29cfbe1f7e4",
      "cssHash": "4f53cda18c2baa0c0354bb5f9a3ecbe5ed12ab4d8e11ba873c2f11161202b945",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "282a2dfb1c1f7b0a47cdb43f2d9175af4fc448c94e4e608fc1a00726bce6e379"
    }
  },
  "pages": [
    {
      "name": "Home",
      "path": "/",
      "title": "Stay",
      "evidence": "my-website/figma/Home.png; my-docs/specs/plan.md",
      "responsive": "Desktop 1440px, grid adapts to viewport",
      "sections": [
        {
          "id": "header",
          "tag": "div",
          "items": [
            {
              "id": "logo",
              "component": "Link",
              "props": {
                "href": "/"
              },
              "children": [
                "Airbnb"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "nav-search",
              "component": "Search",
              "props": {
                "placeholder": "Search destinations"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "nav-host",
              "component": "Link",
              "props": {
                "href": "#"
              },
              "children": [
                "Become a Host"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "hero",
          "items": [
            {
              "id": "hero-title",
              "component": "Text",
              "props": {
                "as": "h1",
                "variant": "title"
              },
              "children": [
                "Find your next stay"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "hero-search",
              "component": "Search",
              "props": {
                "placeholder": "Search destinations"
              },
              "bindings": {
                "onSearch": {
                  "name": "handleSearch",
                  "purpose": "Navigate to /search with location query"
                }
              },
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "listings",
          "items": [
            {
              "id": "listings-heading",
              "component": "Text",
              "props": {
                "as": "h2"
              },
              "children": [
                "Popular stays"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "listing-card-1",
              "component": "Card",
              "props": {
                "title": "Kalani's guesthouse TAHAA",
                "location": "Geomun-dong, South Korea",
                "price": "$440/night",
                "rating": 4.9
              },
              "bindings": {
                "onClick": {
                  "name": "goToListing",
                  "purpose": "Navigate to /listing?id=1"
                }
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "listing-card-2",
              "component": "Card",
              "props": {
                "title": "Beachfront Villa",
                "location": "Bali, Indonesia",
                "price": "$320/night",
                "rating": 4.7
              },
              "bindings": {
                "onClick": {
                  "name": "goToListing",
                  "purpose": "Navigate to /listing?id=2"
                }
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "listing-card-3",
              "component": "Card",
              "props": {
                "title": "Mountain Retreat",
                "location": "Aspen, Colorado",
                "price": "$250/night",
                "rating": 4.8
              },
              "bindings": {
                "onClick": {
                  "name": "goToListing",
                  "purpose": "Navigate to /listing?id=3"
                }
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "listing-card-4",
              "component": "Card",
              "props": {
                "title": "City Loft",
                "location": "Tokyo, Japan",
                "price": "$180/night",
                "rating": 4.6
              },
              "bindings": {
                "onClick": {
                  "name": "goToListing",
                  "purpose": "Navigate to /listing?id=4"
                }
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "listing-card-5",
              "component": "Card",
              "props": {
                "title": "Desert Oasis",
                "location": "Sedona, Arizona",
                "price": "$290/night",
                "rating": 4.9
              },
              "bindings": {
                "onClick": {
                  "name": "goToListing",
                  "purpose": "Navigate to /listing?id=5"
                }
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "listing-card-6",
              "component": "Card",
              "props": {
                "title": "Lakeside Cabin",
                "location": "Lake Tahoe, California",
                "price": "$220/night",
                "rating": 4.5
              },
              "bindings": {
                "onClick": {
                  "name": "goToListing",
                  "purpose": "Navigate to /listing?id=6"
                }
              },
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "inspiration",
          "items": [
            {
              "id": "inspiration-heading",
              "component": "Text",
              "props": {
                "as": "h2"
              },
              "children": [
                "Inspiration for future getaways"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "city-links",
              "component": "Link",
              "props": {
                "href": "/search?location=Washington"
              },
              "children": [
                "Washington"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "footer",
          "tag": "div",
          "items": [
            {
              "id": "footer-copy",
              "component": "Text",
              "props": {},
              "children": [
                "© 2026 Airbnb, Inc."
              ],
              "states": [
                "default"
              ]
            }
          ]
        }
      ],
      "layout": {
        "root": {
          "display": "flex",
          "flexDirection": "column",
          "minHeight": "100vh"
        },
        "listings": {
          "display": "grid",
          "gridTemplateColumns": "repeat(3, 1fr)",
          "gap": "calc(var(--spacing) * 6)"
        }
      },
      "media": []
    },
    {
      "name": "SearchResults",
      "path": "/search",
      "title": "Search results",
      "evidence": "my-docs/specs/plan.md",
      "responsive": "Desktop 1440px, grid adapts to viewport",
      "sections": [
        {
          "id": "header",
          "tag": "div",
          "items": [
            {
              "id": "logo",
              "component": "Link",
              "props": {
                "href": "/"
              },
              "children": [
                "Airbnb"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "results",
          "items": [
            {
              "id": "results-heading",
              "component": "Text",
              "props": {
                "as": "h1"
              },
              "children": [
                "Results for [location]"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "result-card-1",
              "component": "Card",
              "props": {
                "title": "Kalani's guesthouse TAHAA",
                "location": "Geomun-dong, South Korea",
                "price": "$440/night",
                "rating": 4.9
              },
              "bindings": {
                "onClick": {
                  "name": "goToListing",
                  "purpose": "Navigate to /listing?id=1"
                }
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "result-card-2",
              "component": "Card",
              "props": {
                "title": "Beachfront Villa",
                "location": "Bali, Indonesia",
                "price": "$320/night",
                "rating": 4.7
              },
              "bindings": {
                "onClick": {
                  "name": "goToListing",
                  "purpose": "Navigate to /listing?id=2"
                }
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "result-card-3",
              "component": "Card",
              "props": {
                "title": "Mountain Retreat",
                "location": "Aspen, Colorado",
                "price": "$250/night",
                "rating": 4.8
              },
              "bindings": {
                "onClick": {
                  "name": "goToListing",
                  "purpose": "Navigate to /listing?id=3"
                }
              },
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "footer",
          "tag": "div",
          "items": [
            {
              "id": "footer-copy",
              "component": "Text",
              "props": {},
              "children": [
                "© 2026 Airbnb, Inc."
              ],
              "states": [
                "default"
              ]
            }
          ]
        }
      ],
      "layout": {
        "root": {
          "display": "flex",
          "flexDirection": "column",
          "minHeight": "100vh"
        },
        "results": {
          "display": "grid",
          "gridTemplateColumns": "repeat(3, 1fr)",
          "gap": "calc(var(--spacing) * 6)"
        }
      },
      "media": []
    },
    {
      "name": "Listing",
      "path": "/listing",
      "title": "Listing",
      "evidence": "my-website/figma/Listing.png; my-docs/specs/plan.md",
      "responsive": "Desktop 1440px, two-column layout on wide screens",
      "sections": [
        {
          "id": "header",
          "tag": "div",
          "items": [
            {
              "id": "logo",
              "component": "Link",
              "props": {
                "href": "/"
              },
              "children": [
                "Airbnb"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "nav-host",
              "component": "Link",
              "props": {
                "href": "#"
              },
              "children": [
                "Become a Host"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "breadcrumb",
          "items": [
            {
              "id": "breadcrumb-link",
              "component": "Link",
              "props": {
                "href": "/"
              },
              "children": [
                "Home / South Korea / Jeju Island"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "title-section",
          "items": [
            {
              "id": "listing-title",
              "component": "Text",
              "props": {
                "as": "h1"
              },
              "children": [
                "Kalani's guesthouse TAHAA"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "listing-rating",
              "component": "Text",
              "props": {},
              "children": [
                "4.9 ★ 107 reviews"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "photo-gallery",
          "items": [
            {
              "id": "gallery-tile",
              "component": "Tile",
              "props": {
                "variant": "base"
              },
              "children": [
                "Listing photo gallery (placeholder)"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "listing-info",
          "items": [
            {
              "id": "listing-type",
              "component": "Text",
              "props": {
                "as": "h2"
              },
              "children": [
                "Entire home in Geomun-dong, South Korea"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "listing-details",
              "component": "Text",
              "props": {},
              "children": [
                "4 guests · 2 bedrooms · 2 beds · 2 bathrooms"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "host-info",
          "items": [
            {
              "id": "host-card",
              "component": "Card",
              "props": {},
              "children": [
                "Meet Annie, Superhost"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "amenities",
          "items": [
            {
              "id": "amenity-1",
              "component": "Card",
              "props": {},
              "children": [
                "Top 10% of homes"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "amenity-2",
              "component": "Card",
              "props": {},
              "children": [
                "Near Aewol Beach"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "amenity-3",
              "component": "Card",
              "props": {},
              "children": [
                "Entire place to yourself"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "amenity-4",
              "component": "Card",
              "props": {},
              "children": [
                "Self check-in"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "description",
          "items": [
            {
              "id": "desc-text",
              "component": "Text",
              "props": {},
              "children": [
                "Stay 2572 provides a 40-pyeong space used by the host as a photo house."
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "show-more",
              "component": "Link",
              "props": {
                "href": "#"
              },
              "children": [
                "Show more"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "sleep-section",
          "items": [
            {
              "id": "sleep-heading",
              "component": "Text",
              "props": {
                "as": "h2"
              },
              "children": [
                "Where you'll sleep"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "bedroom-1",
              "component": "Tile",
              "props": {
                "variant": "base"
              },
              "children": [
                "Bedroom 1 - Queen bed"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "bedroom-2",
              "component": "Tile",
              "props": {
                "variant": "base"
              },
              "children": [
                "Bedroom 2 - Queen bed"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "booking-card",
          "items": [
            {
              "id": "booking-card-container",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "price-display",
                  "component": "Text",
                  "props": {},
                  "children": [
                    "$560 $440/night"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "reserve-btn",
                  "component": "Button",
                  "props": {
                    "variant": "primary"
                  },
                  "children": [
                    "Reserve"
                  ],
                  "bindings": {
                    "onClick": {
                      "name": "goToBooking",
                      "purpose": "Navigate to /booking with reservation details"
                    }
                  },
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "price-breakdown",
                  "component": "Text",
                  "props": {},
                  "children": [
                    "$50 x 5 nights: $2,500 | Long stay discount: -$500 | Service fee: $200 | Total before taxes: $2,400"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "inspiration",
          "items": [
            {
              "id": "inspiration-heading",
              "component": "Text",
              "props": {
                "as": "h2"
              },
              "children": [
                "Inspiration for future getaways"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "footer",
          "tag": "div",
          "items": [
            {
              "id": "footer-copy",
              "component": "Text",
              "props": {},
              "children": [
                "© 2026 Airbnb, Inc."
              ],
              "states": [
                "default"
              ]
            }
          ]
        }
      ],
      "layout": {
        "root": {
          "display": "flex",
          "flexDirection": "column",
          "minHeight": "100vh"
        },
        "listing-info": {
          "display": "grid",
          "gridTemplateColumns": "2fr 1fr",
          "gap": "calc(var(--spacing) * 12)"
        }
      },
      "media": []
    },
    {
      "name": "Booking",
      "path": "/booking",
      "title": "Confirm and pay",
      "evidence": "my-website/figma/Booking.png; my-docs/specs/plan.md",
      "responsive": "Desktop 1440px, two-column layout",
      "sections": [
        {
          "id": "header",
          "tag": "div",
          "items": [
            {
              "id": "logo",
              "component": "Link",
              "props": {
                "href": "/"
              },
              "children": [
                "Airbnb"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "nav-host",
              "component": "Link",
              "props": {
                "href": "#"
              },
              "children": [
                "Become a Host"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "title-section",
          "items": [
            {
              "id": "back-link",
              "component": "Link",
              "props": {
                "href": "/listing"
              },
              "children": [
                "← Back"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "page-title",
              "component": "Text",
              "props": {
                "as": "h1"
              },
              "children": [
                "Confirm and pay"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "payment-section",
          "items": [
            {
              "id": "payment-heading",
              "component": "Text",
              "props": {
                "as": "h2"
              },
              "children": [
                "1. Choose when to pay"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "payment-option-1",
              "component": "RadioButton",
              "props": {
                "name": "payment",
                "value": "now",
                "label": "Pay £340.91 now"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "payment-option-2",
              "component": "RadioButton",
              "props": {
                "name": "payment",
                "value": "later",
                "label": "Pay £0 now"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "payment-option-3",
              "component": "RadioButton",
              "props": {
                "name": "payment",
                "value": "klarna",
                "label": "Pay in 3 payments with Klarna"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "next-btn",
              "component": "Button",
              "props": {
                "variant": "primary"
              },
              "children": [
                "Next"
              ],
              "bindings": {
                "onClick": {
                  "name": "handleNext",
                  "purpose": "Show booking confirmation (demo)"
                }
              },
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "payment-method-section",
          "items": [
            {
              "id": "payment-method-heading",
              "component": "Text",
              "props": {
                "as": "h2"
              },
              "children": [
                "2. Add a payment method"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "review-section",
          "items": [
            {
              "id": "review-heading",
              "component": "Text",
              "props": {
                "as": "h2"
              },
              "children": [
                "3. Review your reservation"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "reservation-summary",
          "items": [
            {
              "id": "summary-card",
              "component": "Card",
              "props": {},
              "children": [
                {
                  "id": "stay-title",
                  "component": "Text",
                  "props": {},
                  "children": [
                    "STAY 2572"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "stay-rating",
                  "component": "Text",
                  "props": {},
                  "children": [
                    "4.98 (487) · Guest favourite"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "cancellation",
                  "component": "Text",
                  "props": {},
                  "children": [
                    "Free cancellation"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "dates",
                  "component": "Text",
                  "props": {},
                  "children": [
                    "Dates: 22–24 Jan 2027"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "guests",
                  "component": "Text",
                  "props": {},
                  "children": [
                    "Guests: 1 adult"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "price-details",
                  "component": "Text",
                  "props": {},
                  "children": [
                    "2 nights x £170.46 = £340.91"
                  ],
                  "states": [
                    "default"
                  ]
                },
                {
                  "id": "total",
                  "component": "Text",
                  "props": {},
                  "children": [
                    "Total GBP: £340.91"
                  ],
                  "states": [
                    "default"
                  ]
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "rare-find-banner",
              "component": "Text",
              "props": {},
              "children": [
                "Rare find! This place is usually booked"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "inspiration",
          "items": [
            {
              "id": "inspiration-heading",
              "component": "Text",
              "props": {
                "as": "h2"
              },
              "children": [
                "Inspiration for future getaways"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "footer",
          "tag": "div",
          "items": [
            {
              "id": "footer-copy",
              "component": "Text",
              "props": {},
              "children": [
                "© 2026 Airbnb, Inc."
              ],
              "states": [
                "default"
              ]
            }
          ]
        }
      ],
      "layout": {
        "root": {
          "display": "flex",
          "flexDirection": "column",
          "minHeight": "100vh"
        },
        "reservation-summary": {
          "display": "grid",
          "gridTemplateColumns": "2fr 1fr",
          "gap": "calc(var(--spacing) * 12)"
        }
      },
      "media": []
    }
  ]
}
```

| Topic | Sourced facts and evidence | AI interpretation | Student decision/correction |
|---|---|---|---|
| Complete screens, sections, copy, data and optional matching images | Figma screens captured (Home, Listing, Booking); specs define all copy | All sections mapped from specs | Confirmed |
| Parts, public props, eligible scope and versions | Catalog hashes retrieved for all 8 parts | All parts are starter kit versions | Confirmed |
| Routes, events, and real/demo outcomes | 4 pages: /, /search, /listing, /booking | Demo data, no real backend | Confirmed |
| Layout tokens, viewports and responsive behavior | Desktop 1440px Figma frames | Grid layouts for cards, two-column for Listing/Booking | Confirmed |

| Question ID | Decision needed, choices and impact | Student answer | Status |
|---|---|---|---|
| Q-01 | Navigation flow: Card click → Listing page, Reserve button → Booking page | Confirmed in chat | resolved |
| Q-02 | Demo data: 6 listings on Home, 3 on Search results | Confirmed in chat | resolved |
