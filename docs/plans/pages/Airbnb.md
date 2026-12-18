---
kind: page
site: Airbnb
revision: 11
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
      "codeHash": "c08f05ffb88e39fd5c8a4dc662abe12a530c0549c793f12aa23e825629c0d26a",
      "cssHash": "d0b00eb69004d8d44e1e4a9e4163b675aa6320c5791a55b4deb8b10556cdf233",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "282a2dfb1c1f7b0a47cdb43f2d9175af4fc448c94e4e608fc1a00726bce6e379"
    },
    "Card": {
      "codeHash": "cdecb7f6d857a78c7c30b8278bff36d8f0eb9ea4a8d75d8b71a4fc8cb9f237c2",
      "cssHash": "db260cfd6314bb3b2086a27bc248be8e789b87eb57c2efc6fa5dfa276beb7a08",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "282a2dfb1c1f7b0a47cdb43f2d9175af4fc448c94e4e608fc1a00726bce6e379"
    },
    "Link": {
      "codeHash": "9f173f62eeda46e00879a04169e253ca60ed733bdb9a40abd07a84319c6b7206",
      "cssHash": "b366b4d82603603d34e33c7733be2185ef0f163c1b6da7f22616a14a7a9b48bc",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "282a2dfb1c1f7b0a47cdb43f2d9175af4fc448c94e4e608fc1a00726bce6e379"
    },
    "RadioButton": {
      "codeHash": "ee5ee3f7c7df2dc195275c28ed8dd3362d881e0b747ef648a32e658f8560b53b",
      "cssHash": "c90a941dc80141a4087e87014e83aff99869ce726e870b0f5cd5592cbdff3fec",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "282a2dfb1c1f7b0a47cdb43f2d9175af4fc448c94e4e608fc1a00726bce6e379"
    },
    "Search": {
      "codeHash": "3585ebc4d94cf7b76f9482c4572b3b841e078b7f97db9d48947d18b17240eb39",
      "cssHash": "5310513f302f1713ef92aef04c8ca68982d09bd07d96bf9a38725cf8ec05da77",
      "dependencyHash": "0778067baa81a2b6b636b15bcb6f7db028bd535a783ef1ededc6fbf5c9485e3a",
      "tokensHash": "282a2dfb1c1f7b0a47cdb43f2d9175af4fc448c94e4e608fc1a00726bce6e379"
    },
    "Text": {
      "codeHash": "6a4988876058e71f062874b336212e9d0be9833fcec2949a77409f5818013fd7",
      "cssHash": "3324044cee78fc329d9cb2df9e9a6eeb153eef8c25f168a79ff797f875a43b5d",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "282a2dfb1c1f7b0a47cdb43f2d9175af4fc448c94e4e608fc1a00726bce6e379"
    },
    "TextInput": {
      "codeHash": "ea7aa66f550dfb462c51c3a8bba93d44925e424fd360d5579c01af4550d4561d",
      "cssHash": "390cc18d732cd02b6ca7808d86443abf2c24fc98af785fbd95a03823aeab00b2",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "282a2dfb1c1f7b0a47cdb43f2d9175af4fc448c94e4e608fc1a00726bce6e379"
    },
    "Tile": {
      "codeHash": "e24b336b4990f4656b9fedfa1383c65fbcc844a9fb4b6c9576c814876150ec51",
      "cssHash": "8f1cc36dcd38fcae79b9245961b46325495f46df43e1f0fd7792fb79f8e33140",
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
                "href": "/search"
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
          "flex-direction": "column"
        },
        "listings": {
          "display": "grid",
          "grid-template-columns": "repeat(4, 1fr)",
          "gap": "calc(var(--spacing) * 5)"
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
          "flex-direction": "column"
        },
        "results": {
          "display": "grid",
          "grid-template-columns": "repeat(3, 1fr)",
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
          "flex-direction": "column"
        },
        "listing-info": {
          "display": "grid",
          "grid-template-columns": "2fr 1fr",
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
          "flex-direction": "column"
        },
        "reservation-summary": {
          "display": "grid",
          "grid-template-columns": "2fr 1fr",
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
