# Site-wide wording review

Reviewed the four main pages, all four suite galleries, shared navigation and footer, booking labels, and search snippet on `ux-ui-facelift`. The most important changes are to make property claims precise, help guests distinguish the suites, and make Getting Here easier to scan. Draft wording below is for review before applying it to the site.

## Home

The hero headline “A quieter side of Waiheke” sets the tone. The supporting text can say plainly what is available. “Four private stays held between” and the facts “Near” and “Easy” ask the reader to interpret information that can be stated directly.

Suggested hero lead: “Four private suites above Matiatia Bay, surrounded by native bush on Waiheke Island.”

### Passages flagged in the screenshots

**Above the bay. Away from the rush.**

> Set high above the comings and goings of Matiatia, Delamore Cove is a small collection of calm, independent stays shaped by sea views, native bush, and the rhythm of island life.

> Wake to ferries crossing the bay. Follow a coastal path from the gate. Return for sunset on your balcony or a quiet evening beneath the stars. Oneroa, vineyards, and beaches are close; the feeling here is wonderfully removed.

**Begin at the water.**

> Arrive across the Hauraki Gulf, settle above Matiatia, then choose your own pace: coastal walks, long lunches, cellar doors, or nowhere at all.

“Comings and goings”, “independent stays”, and “wonderfully removed” make the introduction less direct. Put the property and location first. Keep the ferries, bush and views as details guests can picture. Avoid promising a balcony across the entire property. Confirm access to the coastal track with the owner.

Suggested intro direction: “Delamore Cove sits above Matiatia Bay, where ferries cross the water below and native bush surrounds the property.” For “Begin at the water”, try: “From Matiatia Bay, explore Waiheke’s coastal walks, vineyards and beaches, or spend the afternoon at Delamore Cove.” [Home page copy](../../src/pages/Home/Home.jsx)

## Suites and galleries

- **Suite overview.** Replace “each suite has its own relationship with the landscape” and “independent island stay” with a guide to choosing a room. For example, “Compare the bay-facing studios, Karaka’s garden seating and Kōwhai’s two-bedroom layout.”
- **Kauri and Manuka.** Both use “Private balcony · Sunset views” and nearly identical descriptions of the view and sliding doors. Keep what is genuinely shared. Ask the owner which distinguishing details guests can rely on, then lead with those details in the cards and galleries.
- **Karaka.** Replace “embodies the essence of New Zealand’s local flora” and “a true sense of style and comfort” with “A light-filled studio with garden seating and a queen bed.” Confirm the ensuite and wardrobe details before using them as selling points.
- **Kōwhai.** Lead with its two bedrooms, covered porch and five-guest capacity. State the bunk layout plainly as “Queen bed and single-over-double bunk”. Keep the bathroom access through the second bedroom visible in the description. Confirm the porch access and agree on the display spelling with the property owner.
- **Amenity labels.** “Wheelchair accessible” appears for all four suites. Confirm the actual approach, thresholds and bathroom access for each suite before publishing a specific accessibility statement. Use consistent labels for parking, Wi-Fi and kitchenettes. Remove bed details from the amenity list where they duplicate the dedicated bed field.
- **Gallery controls.** Keep “Previous” and “Next” and give their accessible names photo context. Replace generic photo-number alt text with short subject descriptions where a photo or floor plan conveys information guests need. [Suite page](../../src/pages/Suites/Suites.jsx), [suite descriptions and amenities](../../src/data/suiteData.js), [gallery wording](../../src/components/Popup/Popup.jsx)

## Experiences

- The introduction says the island is best experienced “without a checklist”, then presents a curated list. Introduce what guests can use straight away. For example, “Explore Waiheke’s cellar doors, places to eat and coastal walks.” The section names “Cellar doors”, “Island tables” and “Coastal tracks” already orient the reader.
- “Our island edit”, “Drink slowly” and “Walk lightly” duplicate nearby headings or leave the subject unclear. Keep an eyebrow only where it helps guests understand the section.
- Keep recommendation descriptions specific. Confirm the driving time estimates, walk distances and gate access. Use the current trail maps for planning and record the individual walk link checks in item 4. [Experiences page copy](../../src/pages/Experiences/Exp.jsx)

## Getting Here

- Make “Getting here” and onward transport easy to scan. Use “Passenger and vehicle ferries”, “Flights and helicopters”, and “Getting around Waiheke” as the practical section headings. “Cross the water. Slow the pace.” can stay as the opening headline if the line under it gets directly to the travel options.
- The first two sections both introduce transport, and parking is mentioned three times. Put passenger-ferry arrival, island transport, and parking information beside the relevant links or address.
- Lead the directions section with “Directions to Delamore Cove”, the full address and “Open in Google Maps”. Give the mobility notice a direct contact action and confirm the street directions, parking and access with the owner. [Getting Here page copy](../../src/pages/GettingHere/GettingHere.jsx)

## Shared navigation, footer and booking

- Use **Check availability** for the collection and **Check [suite] availability** for individual listings. “Check current rates” currently opens the same suite listing as the gallery link, so a consistent label will set a clearer expectation.
- Use “Bookings managed by Be My Guest Waiheke” wherever a handoff note is needed. The footer can keep its contact and manager information easy to find. Label the international and New Zealand phone links and use consistent sentence case for the navigation.
- The search description uses “Four quiet, private stays”. Consider “Four private suites above Matiatia Bay on Waiheke Island, New Zealand” once the homepage positioning is agreed. [Header](../../src/components/Header/Header.jsx), [footer](../../src/components/Footer/Footer.jsx), [search description](../../index.html)

## Instructions

1. Resolve guest-facing claims with the owner or booking manager using the [property details review](04-content-and-metadata.md). Prioritise mobility, balconies, track access, suite differences and travel estimates.
2. Edit all four pages, the four suite galleries and shared labels in one pass. Retain the place-specific details that help guests plan a stay, and use consistent New Zealand English and confirmed place names.
3. Read the revised copy in the site at phone and desktop widths. Walk through Home → Suites → suite listing and Getting Here → directions. Check that headings, buttons, and accessible names describe what each action does.
4. Run the tests and production build after applying approved wording. Record any factual claims awaiting confirmation.

The review is recorded above. Keep the item open until the wording is agreed, applied across the site, and checked in the preview.
