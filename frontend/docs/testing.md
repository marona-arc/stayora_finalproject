# Stayora: testing

This page lists the tests that were **actually run** and their real results. Nothing here is estimated.

## How the tests were run

- **When:** first run 7 December 2026; final re-run 8 December 2026, after the Figma corrections.
- **Browser:** Google Chrome (headless), driven by Puppeteer (`puppeteer-core`). The test scripts were dev tools and are not part of the submitted site.
- **Server:** `python3 -m http.server 5500` from the Stayora folder (the same address Live Server uses).
- **Starting state:** `localStorage` was cleared before the run.
- **Photos:** requests to `unsplash.com` were blocked on purpose, because the test machine has no access to Unsplash. This also tested the local fallback image. Photos were therefore **not** visually checked in this run.
- **Viewport:** 1280×900 unless a test names another width.
- **Page errors:** every page error, console error and `alert()` dialog was recorded during the whole run. The last test checks that there were none.

## Summary

| Run | Tests | Passed | Failed |
|---|---|---|---|
| Smoke test: 13 URLs (all 10 pages, plus an invalid id, a missing id and a protected page while logged out) load without JavaScript errors | 13 | 13 | 0 |
| End-to-end test, final run on 8 December 2026 | 90 | 90 | 0 |
| Accessibility scan of all 10 pages (images without alt, unnamed buttons and links, unlabelled fields, duplicate ids, missing h1 or lang) | 10 | 10 | 0 |
| Broken local links and file references in all HTML and CSS files | all | all | 0 |

### Problems found and fixed while testing

| Problem | Fix |
|---|---|
| Explore search bar was wider than the screen at 390 px and 360 px (page 682 px wide) | Added responsive grid rules for `.search-bar` at 1080 px and 760 px |
| Test expected 4 stays for 6 guests; the app showed 3 | The app was right: only stays 06, 08 and 12 have a room for 6 or more. The test was corrected |
| Booking and login tests sometimes timed out | The fast redirect happened before the test started waiting. The tests now wait and click together. No change to the app was needed |
| Faint services row (Figma node 5:90) showed on phones | Shown at 1280 px and up exactly as in the Figma light frame, hidden below that |
| 8 Dec: the first e2e re-run had 1 failure ("Destination slider moves" expected the label "UAE") | The label was changed on purpose to "Emirates" because the Figma style lower-cases the city name ("Uae"). The test expectation was updated; the re-run passed 90/90 |
| 8 Dec: on phones and tablets the services heading touched the first icon, and the Destinations heading touched its paragraph | A more general rule removed the mobile margins. The mobile rules now use the right specificity (desktop unchanged) |
| 8 Dec: on tablets the "Why choose us" image moved to the wrong column, and the award badge sat outside the photo | The image is pinned to the first column and the badge to its top-right corner, as in Figma (desktop unchanged) |
| 8 Dec: at 768 px the third service in the first row was left alone in a 2-column grid | It is centred across both columns |
| 8 Dec: testimonial stars were smaller than in Figma | The star now fills its 15.4 px box |
| When a destination slider photo failed a second time, it showed a blank box instead of the placeholder | `UI` image fallback now works every time and loads the placeholder immediately |
| Earlier, during development: footer title spacing, testimonial meta text, map labels overlapping, map land seams, About text overflowing | Fixed in CSS, JS and data |

## End-to-end results (final run)

### Search, filters and sorting

| # | Test | Result | Observed |
|---|---|---|---|
| 1 | Search "Egypt" returns 4 stays | PASS | 4 stays found |
| 2 | Search "paris" (lower case) returns Maison Lumière | PASS | Maison Lumière Hotel |
| 3 | Search by stay name (mixed case) | PASS |  |
| 4 | Search by city Hurghada | PASS |  |
| 5 | Search by area Zamalek | PASS |  |
| 6 | Filters combine: Egypt + Resort = 2 | PASS | 2 stays found |
| 7 | Filters combine: + Spa = 2 | PASS | 2 stays found |
| 8 | Filters combine: + Gym = 1 (Sapphire) | PASS | Sapphire Beach Resort |
| 9 | Clear filters restores 12 | PASS | 12 stays found |
| 10 | Sort price low-high (demo USD): cheapest first | PASS | Azure Bay Hotel, Nile Crown Suites, Coral Haven Resort |
| 11 | Sorted prices ascending in demo USD | PASS | 96,130,144,178,227,260,265,314,346,392,437,943 |
| 12 | Sort high-low: Ocean Bliss first | PASS | Ocean Bliss Villas |
| 13 | Sort highest rated | PASS | 4.8,4.8,4.8,4.8,4.7,4.7,4.5,4.5,4.3,4.3,4.3,4.3 |
| 14 | Max price 100 USD filter | PASS | 1 stay found Azure Bay Hotel |
| 15 | Nonexistent destination: 0 + empty state | PASS |  |
| 16 | Empty-state Clear filters restores results | PASS |  |
| 17 | Homepage type link (Villa) filters | PASS |  |
| 18 | Destination link (France) filters | PASS |  |
| 19 | Guest capacity 6 (stays 06, 08, 12) | PASS | Emerald Jungle Villas, Riviera Pearl Apartments, Oasis Residence |

### Map

| # | Test | Result | Observed |
|---|---|---|---|
| 20 | Map markers match filtered results (2 villas) | PASS | 2 |
| 21 | Map markers update with filters (villas+hotels=7) | PASS | 7 |
| 22 | Marker click shows preview and highlights marker | PASS |  |
| 23 | Preview links to details | PASS | details.html?id=stay-05&adults=2&children=0 |
| 24 | Region zoom changes viewBox | PASS | 222 118 108 74 |

### Registration, login and session

| # | Test | Result | Observed |
|---|---|---|---|
| 25 | Mismatched passwords rejected | PASS |  |
| 26 | Registration logs in and opens account | PASS | http://127.0.0.1:5500/account.html |
| 27 | Password not stored in plain text | PASS |  |
| 28 | Session persists after refresh | PASS |  |
| 29 | Logout returns home | PASS |  |
| 30 | Account blocked after logout | PASS |  |
| 31 | Duplicate registration rejected | PASS |  |
| 32 | Invalid login shows error | PASS |  |

### Favorites

| # | Test | Result | Observed |
|---|---|---|---|
| 33 | Heart becomes filled (saved) | PASS |  |
| 34 | Guest favorites page lists stay | PASS |  |

### Booking validation and flow

| # | Test | Result | Observed |
|---|---|---|---|
| 35 | Check-out before check-in rejected | PASS |  |
| 36 | Past check-in rejected | PASS |  |
| 37 | Capacity exceeded rejected (room max 2) | PASS |  |
| 38 | Zero adults rejected | PASS |  |
| 39 | Price: 3 nights x EUR 320 = 960, tax 96, fee 48, total 1,104 | PASS | EUR 320\|3\|EUR 960\|EUR 96\|EUR 48\|EUR 1,104 |
| 40 | Guest is sent to login with pending booking | PASS |  |
| 41 | After login user returns to booking | PASS | http://127.0.0.1:5500/booking.html?resume=1 |
| 42 | Property, room, dates, guests restored | PASS | stay-05-r1\|2027-05-10\|2027-05-13\|2\|Test Student |
| 43 | Confirmation page shows reference | PASS | STY-261207-CLQQ |
| 44 | Confirmation shows total EUR 1,104 | PASS |  |
| 45 | Refreshing confirmation does not duplicate | PASS | 1 |
| 46 | Pending booking cleared | PASS |  |
| 47 | Back navigation does not duplicate | PASS | 1 http://127.0.0.1:5500/booking.html?id=stay-05&room=stay-05-r1&checkIn=2027-05-13&chec... |
| 48 | Guest favorites moved to account after login | PASS |  |
| 49 | Book single-inventory room | PASS |  |
| 50 | Overlapping booking blocked when inventory exhausted | PASS |  |
| 51 | Blocked dates rejected | PASS |  |

### Cancellation and account

| # | Test | Result | Observed |
|---|---|---|---|
| 52 | Account lists 3 upcoming bookings | PASS | 3 |
| 53 | Cancellation disabled within 24 hours | PASS | Free cancellation ended 24 hours before check-in (7 Dec 2026, 14:00 (Alexandria time)). |
| 54 | Cancel asks for confirmation (dialog open) | PASS |  |
| 55 | Cancelled booking listed under Cancelled | PASS |  |
| 56 | Cancellation releases inventory | PASS |  |
| 57 | Past confirmed booking shown as Completed | PASS |  |
| 58 | Past cancelled booking stays Cancelled | PASS |  |
| 59 | Another user's booking is not shown | PASS |  |
| 60 | Invalid reference handled safely | PASS |  |
| 61 | Invalid phone rejected in profile | PASS |  |
| 62 | Profile updated | PASS |  |

### Reviews

| # | Test | Result | Observed |
|---|---|---|---|
| 63 | Empty review rejected | PASS |  |
| 64 | Review count +1 and average updated | PASS | [{"average":4.3,"count":3},{"average":4.5,"count":4}] |
| 65 | Review text rendered safely (no HTML injection) | PASS |  |
| 66 | Review persists after refresh | PASS |  |
| 67 | Edit mode for existing review (one per account) | PASS |  |

### Stay details

| # | Test | Result | Observed |
|---|---|---|---|
| 68 | Invalid stay id shows message | PASS |  |
| 69 | Gallery next changes photo | PASS |  |
| 70 | Select room updates booking box | PASS |  |
| 71 | Book Now passes property, room, dates, guests | PASS | http://127.0.0.1:5500/booking.html?id=stay-03&room=stay-03-r3&checkIn=2027-07-01&checkO... |

### Favorites page

| # | Test | Result | Observed |
|---|---|---|---|
| 72 | Removing favorite updates page & empty state | PASS |  |

### Theme

| # | Test | Result | Observed |
|---|---|---|---|
| 73 | Theme toggles to dark | PASS |  |
| 74 | Theme persists across pages | PASS |  |
| 75 | Theme persists after refresh (light) | PASS |  |

### Homepage interactions

| # | Test | Result | Observed |
|---|---|---|---|
| 76 | Homepage Book Now search opens filtered Explore | PASS | http://127.0.0.1:5500/explore.html?q=Egypt&adults=2&children=0&available=0 |
| 77 | Destination slider moves | PASS |  |
| 78 | Testimonial arrows change page | PASS |  |
| 79 | FAQ accordion opens | PASS |  |

### Responsive layout

| # | Test | Result | Observed |
|---|---|---|---|
| 80 | No horizontal scroll at 1920px (10 pages) | PASS |  |
| 81 | No horizontal scroll at 1440px (10 pages) | PASS |  |
| 82 | No horizontal scroll at 1280px (10 pages) | PASS |  |
| 83 | No horizontal scroll at 1024px (10 pages) | PASS |  |
| 84 | No horizontal scroll at 768px (10 pages) | PASS |  |
| 85 | No horizontal scroll at 390px (10 pages) | PASS |  |
| 86 | No horizontal scroll at 360px (10 pages) | PASS |  |

### Mobile navigation

| # | Test | Result | Observed |
|---|---|---|---|
| 87 | Mobile hamburger opens menu | PASS |  |
| 88 | Mobile filters collapsible | PASS |  |
| 89 | Homepage mobile menu opens | PASS |  |

### Errors

| # | Test | Result | Observed |
|---|---|---|---|
| 90 | No JavaScript errors or alert dialogs during all tests | PASS |  |

## Manual and visual checks

| Check | How | Result |
|---|---|---|
| Homepage height matches Figma (4888 px) at 1280 px, light and dark | Full-page screenshots, page height measured | 4888 px in both themes |
| Homepage visual comparison with Figma, light and dark | Figma exports at 1x placed above our screenshots, section by section, in both themes (8 Dec) | Match except for the items listed in README "Differences from the Figma design" |
| Measurement workbook vs page | Every workbook box (502 nodes in both themes) compared with the rendered page (8 Dec) | All boxes, colours and type sizes match. Low overlap only where Figma measures the text itself and we measure its padded parent (FAQ rows, buttons, nav items with changed text), or where Figma draws a line or 4 px bullet that we draw with CSS |
| Desktop unchanged by the mobile fixes | Full-page 1280 px screenshots before and after, compared pixel by pixel | Identical in both themes |
| Mobile and tablet homepage | Screenshots at 390 px and 768 px | No overlap or overflow after the fixes above |
| Real photos display | **Not done** in this environment (Unsplash blocked) | Unverified; please check with Live Server on a normal connection |
| Screen reader (NVDA / VoiceOver) | **Not done** | Unverified |
| Firefox and Safari | **Not done** (only Chrome was available) | Unverified |

## How to repeat the tests by hand

1. Run the site with Live Server and clear `localStorage` (DevTools → Application → Local Storage → Clear).
2. Search for "Egypt" on Explore; you should see 4 stays. Add the Resort and Spa filters; you should see 2.
3. As a guest, save a stay (heart). Book `Maison Lumière Hotel → Chambre Classique` for 3 nights with 2 adults. The total should be EUR 960 + EUR 96 tax + EUR 48 fee = **EUR 1,104**.
4. Confirm. You are sent to log in; register, and you return to the filled-in booking. Confirm again and note the reference (`STY-YYMMDD-XXXX`).
5. Refresh the confirmation page and press Back. My account still shows exactly one booking, and your favorite is now in the account.
6. Book a stay starting tomorrow: Cancel is disabled (less than 24 h). Cancel a later booking: it moves to Cancelled.
7. Post a review containing `<b>hi</b>`: it is shown as text, not bold.
8. Switch to dark mode, open another page and refresh: it stays dark.
