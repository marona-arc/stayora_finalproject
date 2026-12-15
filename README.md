# Stayora: Premium Stays

Stayora is a website for finding and booking premium places to stay: hotels, resorts, apartments and villas in Egypt, France, the United Arab Emirates, the Maldives, Switzerland and Indonesia. Visitors search and filter stays, open a stay's own page with rooms, photos and reviews, save favorites, make a simulated booking and write reviews.

The project was built for the Web Programming course, Faculty of Computers and Data Science, Alexandria University (Fall 2026).

- **Phase 1** was the front-end: 10 pages in HTML, CSS and JavaScript, with the landing page recreated from the Figma design in light and dark themes.
- **Phase 2** (this version) adds a back-end built with Node.js, Express and MongoDB. The pages now get their data from the API with `fetch()`, and every change is saved permanently in MongoDB.

> Everything here is a demonstration. The stays, prices and starting reviews are fictional. No real booking is made and no payment is processed.

## Team members

| Full name | Student ID | Main contribution |
|---|---|---|
| _Merna Aly Abdelmoniem_ | _2403244730_ | _Built the shared layout, light/dark themes, responsive design and local storage (main.js, storage.js, style.css, themes.css, responsive.css)_ |
| _mariam mohamed ezzat_ | _2403243616_ | _Built the Express server, the API routes with validation and errors, and the MongoDB models (server.js, models)_ |
| _mariam alaa mohamed _ | _2402242542_ | _Built the stay details page, reviews display, booking and confirmation pages (details, reviews, booking, confirmation)_ |
| _Mariam Bahi Helmi Fahmi _ | _2403243429_ | _Built the Explore page with filters and the map, and the Destinations page (explore, map, destinations, data.js)_ |
| _Mohammad Hesham Hassan_ | _2403243132_ | _ Built the home page from the Figma design in light and dark mode (index.html, home.css, home.js)_ |
| _Mariam mohamed ahmed ebrahim eliwa_ | _2403245573_ | _Built the login/register, account, favorites and About pages (auth, account, favorites, about, pages.css)_ |
| _Mohammad Magdy Ibrahim _ | _2403248167_ | _Built the Manage Stays page (add, edit, delete), the database seed data and the API tests (manage, data.js, seed.js, api-test.js)_ |


## Tech stack

| Part | Technologies |
|---|---|
| Front-end | HTML5, CSS3 (custom properties for the light and dark themes), vanilla JavaScript, `fetch()` |
| Back-end | Node.js, Express 5, `cors`, `dotenv` |
| Database | MongoDB Community Server, Mongoose 9 |
| Tools | VS Code, MongoDB Compass, Thunder Client or Postman (optional) |

There is no ready-made back-end (no Firebase, no json-server). All routes are written in `backend/server.js`.

## Folder structure

```
Stayora Final/
├── backend/
│   ├── server.js          Express server: all API routes, also serves the front-end
│   ├── models/
│   │   ├── Stay.js        MAIN collection "stays"
│   │   ├── Review.js      SECOND collection "reviews" (created by visitors)
│   │   └── Destination.js "destinations" (the 6 countries)
│   ├── data.js            starting data: 12 stays, 43 reviews, 6 destinations
│   ├── seed.js            fills MongoDB from data.js (npm run seed)
│   ├── tests/api-test.js  automatic test of every route (npm test)
│   ├── package.json
│   └── .env.example       example environment variables
├── frontend/              all Phase 1 pages, plus manage.html
│   ├── index.html, explore.html, details.html, booking.html, auth.html,
│   │   destinations.html, about.html, favorites.html, account.html,
│   │   confirmation.html, manage.html (new)
│   ├── css/  js/  assets/
│   └── docs/              Phase 1 documents (requirements, diagrams, testing, image sources)
├── screenshots/           screenshots of the main pages, light and dark
├── README.md
└── .gitignore
```

## What you need to install

1. **Node.js** 20.19 or newer (any current LTS version is fine). Check with `node -v`.
2. **MongoDB Community Server**. On Windows, keep "Install MongoD as a Service" checked in the installer, so MongoDB starts by itself with the computer.
3. **MongoDB Compass** (optional) to look at the data. Connect to `mongodb://127.0.0.1:27017`.
4. **VS Code** to open the project.

## Environment variables

The back-end reads its settings from `backend/.env`. Create it by copying `backend/.env.example`:

| Variable | Example value | Meaning |
|---|---|---|
| `MONGO_URI` | `mongodb://127.0.0.1:27017/stayoraDB` | Address of your local MongoDB and the database name. Use `127.0.0.1`, not `localhost`. |
| `PORT` | `8081` | Port of the Express server. The site opens at `http://localhost:8081`. |

If `.env` is missing, the server uses these same values. The real `.env` file is not part of the project (it is listed in `.gitignore`).

> If you change `PORT`, open the site through the Express server (step 5 below). The Live Server option expects the API on port 8081.

## How to run (Windows)

1. Make sure MongoDB is running. Open **Services**, find **MongoDB Server** and check it says **Running** (press **Start** if not).
2. Open the `Stayora Final` folder in VS Code, then open a terminal (**Terminal → New Terminal**).
3. Go to the back-end folder and create the `.env` file:
   ```
   cd backend
   copy .env.example .env
   ```
4. Install the packages, fill the database, and start the server:
   ```
   npm install
   npm run seed
   npm run dev
   ```
   `npm run seed` prints:
   ```
   Connected to MongoDB: mongodb://127.0.0.1:27017/stayoraDB
   Removed old documents: 0 / 0 / 0 (destinations / stays / reviews)
   Inserted destinations: 6
   Inserted stays: 12
   Inserted reviews: 43
   ```
   `npm run dev` prints `Connected to MongoDB` and then `Server running at http://localhost:8081`. Keep this terminal open. `npm run dev` uses `node --watch`, so the server restarts by itself when you save a back-end file.
5. Open **http://localhost:8081** in your browser. This is the website, served by the same Express server as the API.

Run `npm run seed` again at any time to reset the database to the original 12 stays and 43 reviews. Stays and their rooms have fixed `_id` values, so links and saved favorites still work after a reset.

### Other way to open the front-end: VS Code Live Server

With the server still running (`npm run dev`), right-click `frontend/index.html` and choose **Open with Live Server**. The page opens on `http://127.0.0.1:5500` and calls the API on `http://localhost:8081`. CORS is enabled on the server, so this works too.

## The database

Database name: `stayoraDB`. Open it in Compass to see the three collections.

### `stays` (main collection, model `Stay`)

| Field | Type | Rules |
|---|---|---|
| `name` | String | required, 3 to 80 characters |
| `type` | String | required, one of Hotel, Resort, Apartment, Villa |
| `country`, `city` | String | required. The country must be one of the destinations, and the city one of its cities |
| `area`, `address` | String | optional |
| `priceFrom` | Number | required, greater than 0 (price per night in the local currency) |
| `currency` | String | required, 3-letter code. Filled from the country if not sent |
| `maxGuests` | Number | required, 1 to 20 |
| `shortDescription` | String | required, up to 200 characters |
| `description` | String | required, at least 20 characters |
| `image`, `imageAlt` | String | `image` is required (an Unsplash photo id or a full https URL) |
| `amenities` | [String] | each value must be one of the 13 amenities |
| `featured`, `popularity` | Boolean, Number | default false, 50 |
| `checkInTime`, `checkOutTime`, `timeZone` | String | defaults 15:00, 12:00 and the country's time zone |
| `coordinates` | { lat, lng } | optional, for the map |
| `rooms` | [Room] | name, bed, maxGuests, price and inventory are required. A new stay gets one "Standard Room" automatically |
| `gallery`, `blockedDates` | arrays | extra photos and dates when the stay cannot be booked |
| `code` | String | short reference such as `stay-05`, created automatically |
| `createdAt`, `updatedAt` | Date | added by Mongoose |

### `reviews` (second collection, created by visitors, model `Review`)

| Field | Type | Rules |
|---|---|---|
| `stay` | ObjectId | required, must be the `_id` of an existing stay |
| `author` | String | required, 2 to 60 characters |
| `rating` | Number | required, whole number from 1 to 5 |
| `comment` | String | required, 10 to 600 characters |
| `date` | String | `YYYY-MM-DD`, today by default |
| `userId` | String | the demo account that wrote it (one review per account per stay) |
| `edited` | Boolean | true after the author edits it |

### `destinations` (model `Destination`)

The 6 countries: `slug`, `name`, `region`, `currency`, `usdRate` (a fixed demo value, only used to compare prices in different currencies), `timeZone`, `cities`, `image`, `description`, `order`. All are required except `imageAlt` and `order`.

## API routes

Base address: `http://localhost:8081`. Every answer is JSON.

### Stays (main collection)

| Method | Route | What it does | Success |
|---|---|---|---|
| GET | `/api/stays` | All stays, newest first. Filters (can be combined): `?country=Egypt`, `?city=Paris`, `?type=Villa`, `?featured=true`, `?amenity=Spa`, `?guests=4`, `?minPrice=100&maxPrice=900`, `?q=bay` (search in name, city, country, area). Also `?sort=newest\|oldest\|name\|price\|popular` and `?limit=3` | 200 `{ count, results }` |
| GET | `/api/stays/:id` | One stay by its `_id` | 200 `{ result }` |
| POST | `/api/stays` | Add a stay. JSON body with at least `name, type, country, city, priceFrom, maxGuests, shortDescription, description, image` | 201 `{ message, result }` |
| PUT | `/api/stays/:id` | Change a stay. Send only the fields to change, e.g. `{ "priceFrom": 5200 }` | 200 `{ message, result }` |
| DELETE | `/api/stays/:id` | Delete a stay and its reviews | 200 `{ message, result, deletedReviews }` |

### Reviews (second collection)

| Method | Route | What it does | Success |
|---|---|---|---|
| GET | `/api/reviews` | All reviews, newest first. Filters: `?stay=<stay _id>`, `?rating=5` | 200 `{ count, results }` |
| POST | `/api/reviews` | Add a review. Body: `{ "stay": "<stay _id>", "author": "Mona", "rating": 5, "comment": "...", "userId": "..." }` (`userId` optional) | 201 `{ message, result }` |
| PUT | `/api/reviews/:id` | Edit your own review. Body: `{ "userId": "...", "rating": 4, "comment": "..." }` | 200 `{ message, result }` |

### Other routes

| Method | Route | What it does |
|---|---|---|
| GET | `/api/destinations` | The 6 countries, in slider order |
| GET | `/api/meta` | The allowed stay types and amenities (from the Stay schema) |
| GET | `/api/health` | `{ status: "ok", database: "connected" }` |

### Errors

| Status | When | Example answer |
|---|---|---|
| 400 | Invalid id (e.g. `/api/stays/123`), missing required fields, a value the schema refuses, broken JSON, a bad filter value | `{ "error": "Invalid stay id: 123" }`, `{ "error": "Missing required fields: name, type", "missing": [...] }` |
| 403 | Editing someone else's review | `{ "error": "You can only edit your own review." }` |
| 404 | A valid id that does not exist, or an unknown `/api/...` route | `{ "error": "Stay not found" }` |
| 409 | A second review of the same stay by the same account | `{ "error": "You already reviewed this stay. Edit your review instead." }` |
| 500 | Unexpected database error | `{ "error": "Database error: ..." }` |

## How the pages use the API

| Page | What comes from the API |
|---|---|
| Landing page (`index.html`) | The testimonial cards (reviews + stays), the destination slider (destinations) and the search suggestions. The page still matches the Figma design in light and dark. |
| Listing (`explore.html`) | All stays from `GET /api/stays`. Search, filters, sorting and the map work on that data. |
| Details (`details.html?id=<_id>`) | The selected stay from `GET /api/stays/:id`, and its reviews. |
| Manage (`manage.html`, new) | Add (`POST`), edit (`PUT`) and delete (`DELETE`) stays, like Lab 10. The list uses `GET /api/stays` and its `?country=` filter. Open it from **Manage Stays** in the footer of any page except the landing page, or go to `http://localhost:8081/manage.html`. |
| Reviews form (on `details.html`) | Creates a review with `POST /api/reviews` (second collection). Log in or create a demo account first; posting again edits your review with `PUT`. |
| Destinations, Favorites, Booking, Confirmation, My Account | Stay and destination data from the API. |

While data loads, a small "Loading stays…" box appears in the corner of the screen. If the server cannot be reached, the box says so and has a **Try again** button. The box floats over the page, so it never moves the landing page layout. Lists show their own empty messages, and form errors from the server are shown next to the form.

Accounts, favorites and bookings stay in the browser's `localStorage`, as in Phase 1. The assignment needs two collections, and the reviews collection is the visitor-created one.

## Testing the project

### Automatic API test

With the server running (`npm run dev`), open a **second** terminal in `backend` and run:

```
npm test
```

It calls every route, checks the status codes (200, 201, 400, 403, 404, 409) and the filters, then deletes the test stay and review it created. Expected last line: `49 passed, 0 failed`. Run `npm run seed` first if you changed the data a lot.

### Manual test in the browser

1. **Landing page:** the two testimonial cards and the destination slider are filled. The arrows work.
2. **Listing:** Explore shows "12 stays found". Choose Country → Egypt: 4 stays.
3. **Details:** open a stay. The address bar shows `details.html?id=675a…`.
4. **Manage:** add a stay, edit its price, then delete it. Check each change in Compass (refresh the `stays` collection).
5. **Second collection:** on a stay's page, log in or register, then post a review. It appears in Compass under `reviews`.
6. **Persistence:** stop the server with **Ctrl + C**, run `npm run dev` again and reload. Your changes are still there.
7. **Themes:** the moon or sun button switches between light and dark on every page.

### What we tested (14 December 2026)

These tests were run on Linux with MongoDB 7 and headless Chrome. They were not run on Windows.

- **Clean install:** a fresh copy of this folder, without `node_modules`, ran `npm install`, `npm run seed` and `npm run dev` with the exact commands above. `npm install` reported 0 vulnerabilities.
- **API:** `npm test` passed 49 of 49 checks. They cover all routes, 7 filters, and the 400, 403, 404 and 409 errors, including broken JSON and invalid ids.
- **Browser:** an end-to-end run passed 59 of 59 checks:
  - Landing, listing, details, destinations, manage, auth, booking, confirmation, account, favorites and about pages.
  - Add, edit and delete on the Manage page, with client and server validation and the delete confirmation.
  - Posting and editing a review.
  - Light and dark themes.
  - The site opened through Live Server on port 5500 (CORS).
  - The "server not running" message and its Try again button.
  - Data kept after stopping and restarting the server.
  - No JavaScript errors and no missing files.
- **Phase 1 is unchanged:** every page was compared pixel by pixel with the Phase 1 version, at 1280 px and 390 px, in both themes.
  - The landing page is identical (0 pixels differ).
  - On the other pages, the only differences are the new "Manage Stays" footer link and two footer and About texts that no longer say the site is front-end only.

Not tested here: Windows itself, Firefox and Safari, and the real photos. Unsplash was blocked in the test environment, so the local placeholder image was shown instead.

## Screenshots

The images below are real screenshots of this project, taken at 1280 px. In the test environment, the Unsplash photos were blocked, so the beige placeholder image (`assets/images/fallback.svg`) appears where the photos normally are. On a computer with internet access, the real photos are shown. You can replace these screenshots with your own after running the project.

| Page | Light | Dark |
|---|---|---|
| Landing page | ![Home light](screenshots/home-light.png) | ![Home dark](screenshots/home-dark.png) |
| Landing page: testimonials from the API | ![Testimonials light](screenshots/home-testimonials-light.png) | ![Testimonials dark](screenshots/home-testimonials-dark.png) |
| Listing (Explore) | ![Explore light](screenshots/explore-light.png) | ![Explore dark](screenshots/explore-dark.png) |
| Details | ![Details light](screenshots/details-light.png) | ![Details dark](screenshots/details-dark.png) |
| Manage | ![Manage light](screenshots/manage-light.png) | ![Manage dark](screenshots/manage-dark.png) |
| Destinations | ![Destinations light](screenshots/destinations-light.png) | ![Destinations dark](screenshots/destinations-dark.png) |

## Common problems

| Problem | Fix |
|---|---|
| `ECONNREFUSED 127.0.0.1:27017` | MongoDB is not running. Open **Services** → **MongoDB Server** → **Start**. |
| `ECONNREFUSED ::1:27017` | `MONGO_URI` uses `localhost`. Use `127.0.0.1`. |
| `Cannot find module 'express'` (or `mongoose`) | Run `npm install` inside the `backend` folder. |
| `EADDRINUSE :::8081` | Another program (or a second `npm run dev`) uses port 8081. Close it. |
| "Cannot reach the Stayora server" on the page | Start the back-end with `npm run dev` and press Try again. |
| The explore page shows no stays | The database is empty. Run `npm run seed`. |
| `400 Invalid stay id` | You used an old id such as `stay-01`. Copy a real `_id` from Compass or from `GET /api/stays`. |
| Photos are beige placeholders | There is no internet connection, or Unsplash is blocked on your network. |

## Changes from Phase 1

Only what was needed to connect the pages to the back-end was changed. The Figma layout, colours, fonts, icons, themes and all Phase 1 features are kept.

- `js/data.js` no longer contains the data. It has a small `fetch()` helper (`StayoraAPI`) and loads the stays, reviews and destinations from the API into `StayoraData`, with the same shape as before.
- Each page script now starts with `StayoraData.onReady(...)` instead of `DOMContentLoaded`, because the data arrives from the server.
- `details.js` loads the stay with `GET /api/stays/:id`. Links use the MongoDB `_id`.
- Reviews are saved with `POST /api/reviews` and `PUT /api/reviews/:id` instead of `localStorage` (`storage.js`, `reviews.js`).
- New `manage.html` and `js/manage.js`, styled with the existing design system. A few rules were added at the end of `css/pages.css`, and the loading or error box was added at the end of `css/style.css`.
- Added a "Manage Stays" link in the footer of the additional pages (not on the landing page, to keep it identical to Figma).
- `map.js` reads the label positions by the stay's `code`, and skips stays without coordinates.
- Text updates: "Loading stays…" instead of a fixed "12 stays found", and the About and footer notes now mention the database.

The differences from the Figma design that existed in Phase 1 (font substitute, redrawn icons and so on) are listed in `frontend/docs/phase1-README.md`.

## Known limitations

- The Manage page has no login, so anyone who opens the site can add, edit or delete stays. This is fine for a course demo, but a real site needs admin accounts.
- Accounts, favorites and bookings are still saved in the browser's `localStorage`, as in Phase 1. Reviews are linked to these demo accounts by `userId`.
- A stay added on the Manage page gets one "Standard Room". Its rooms, gallery and blocked dates cannot be edited from the page (they can be changed with the API or in Compass).
- The USD rates used to compare prices are fixed demo values.

## Credits

- Design: "Premium Stays website Template (Community)" on Figma.
- Photos: Unsplash, under the Unsplash License (see `frontend/docs/image-sources.md`).
- Fonts: Manrope, Raleway, EB Garamond, Playfair Display SC, Old Standard TT and DM Serif Display, all under the SIL Open Font License.
