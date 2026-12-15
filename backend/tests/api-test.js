// tests/api-test.js - Stayora: automatic check of every API route.
// 1. npm run seed   2. npm run dev (keep it running)   3. in a second terminal: npm test
// It creates one test stay and one test review, then deletes them again.
require("dotenv").config();
const B = process.env.API_URL || "http://localhost:" + (process.env.PORT || 8081);
let pass = 0, fail = 0;
async function call(method, path, body, raw) {
  const opt = { method, headers: {} };
  if (body !== undefined) { opt.headers["Content-Type"] = "application/json"; opt.body = raw ? body : JSON.stringify(body); }
  const r = await fetch(B + path, opt);
  let j = null; try { j = await r.json(); } catch {}
  return { s: r.status, j };
}
function check(name, cond, extra) { if (cond) { pass++; console.log("PASS", name); } else { fail++; console.log("FAIL", name, extra !== undefined ? JSON.stringify(extra).slice(0, 300) : ""); } }
(async () => {
  try { await fetch(B + "/api/health"); } catch (e) {
    console.log("Cannot reach " + B + ". Start the server first with: npm run dev");
    process.exit(1);
  }
  let r = await call("GET", "/api/health"); check("health connected", r.s === 200 && r.j.database === "connected", r.j);
  r = await call("GET", "/api/stays"); check("GET all stays 200 + >=10", r.s === 200 && r.j.count >= 10 && r.j.results.length === r.j.count, r.j && r.j.count);
  const total = r.j.count;
  r = await call("GET", "/api/stays?country=Egypt"); check("filter country=Egypt", r.s === 200 && r.j.count >= 1 && r.j.results.every(s => s.country === "Egypt"), r.j.count);
  r = await call("GET", "/api/stays?type=Villa"); check("filter type=Villa", r.s === 200 && r.j.count > 0 && r.j.results.every(s => s.type === "Villa"), r.j.count);
  r = await call("GET", "/api/stays?featured=true"); check("filter featured=true", r.s === 200 && r.j.results.every(s => s.featured), r.j.count);
  r = await call("GET", "/api/stays?city=Paris"); check("filter city=Paris", r.s === 200 && r.j.count >= 1 && r.j.results.every(s => s.city === "Paris"));
  r = await call("GET", "/api/stays?q=bay"); check("search q=bay", r.s === 200 && r.j.count >= 1, r.j.count);
  r = await call("GET", "/api/stays?amenity=Spa&guests=3"); check("filter amenity+guests", r.s === 200 && r.j.results.every(s => s.amenities.includes("Spa") && s.maxGuests >= 3));
  r = await call("GET", "/api/stays?country=Atlantis"); check("filter no match -> empty 200", r.s === 200 && r.j.count === 0);
  r = await call("GET", "/api/stays?type=Castle"); check("bad type filter 400", r.s === 400, r.j);
  r = await call("GET", "/api/stays?limit=abc"); check("bad limit 400", r.s === 400);
  r = await call("GET", "/api/stays/675a00000000000000000005"); check("GET one 200", r.s === 200 && r.j.result.name === "Maison Lumière Hotel", r.j);
  r = await call("GET", "/api/stays/123"); check("GET invalid id 400", r.s === 400, r.j);
  r = await call("GET", "/api/stays/675a0000000000000000ffff"); check("GET missing id 404", r.s === 404, r.j);
  r = await call("POST", "/api/stays", {}); check("POST empty 400", r.s === 400, r.j);
  r = await call("POST", "/api/stays", { name: "No Fields" }); check("POST missing fields 400", r.s === 400 && r.j.missing.length > 0, r.j);
  r = await call("POST", "/api/stays", "{bad json", true); check("POST bad JSON 400", r.s === 400, r.j);
  const base = { name: "Test Cedar Lodge", type: "Villa", country: "Egypt", city: "Cairo", priceFrom: 5000, maxGuests: 4,
    shortDescription: "A test stay.", description: "A test stay created by the automated API test.", image: "1566073771259-6a8506099945", amenities: ["Spa"] };
  r = await call("POST", "/api/stays", Object.assign({}, base, { type: "Castle" })); check("POST invalid enum 400", r.s === 400 && r.j.details && r.j.details.type, r.j);
  r = await call("POST", "/api/stays", Object.assign({}, base, { priceFrom: -5 })); check("POST negative price 400", r.s === 400, r.j);
  r = await call("POST", "/api/stays", Object.assign({}, base, { country: "Narnia" })); check("POST unknown country 400", r.s === 400, r.j);
  r = await call("POST", "/api/stays", Object.assign({}, base, { city: "Paris" })); check("POST city not in country 400", r.s === 400, r.j);
  r = await call("POST", "/api/stays", base); check("POST create 201", r.s === 201 && r.j.result._id && r.j.result.currency === "EGP" && r.j.result.timeZone === "Africa/Cairo" && r.j.result.rooms.length === 1 && /^stay-\d+$/.test(r.j.result.code), r.j);
  const id = r.j.result._id;
  r = await call("GET", "/api/stays"); check("count +1 after POST", r.j.count === total + 1 && r.j.results[0]._id === id, r.j.count);
  r = await call("PUT", "/api/stays/" + id, { priceFrom: 6100, city: "Alexandria" }); check("PUT update 200", r.s === 200 && r.j.result.priceFrom === 6100 && r.j.result.city === "Alexandria" && r.j.result.rooms[0].price === 6100 && r.j.result.name === base.name, r.j);
  r = await call("PUT", "/api/stays/" + id, { maxGuests: 0 }); check("PUT invalid value 400", r.s === 400, r.j);
  r = await call("PUT", "/api/stays/" + id, {}); check("PUT empty body 400", r.s === 400);
  r = await call("PUT", "/api/stays/xyz", { priceFrom: 1 }); check("PUT invalid id 400", r.s === 400);
  r = await call("PUT", "/api/stays/675a0000000000000000ffff", { priceFrom: 1 }); check("PUT missing id 404", r.s === 404);
  r = await call("GET", "/api/stays/" + id); check("GET after PUT shows change", r.j.result.priceFrom === 6100);
  // reviews
  r = await call("GET", "/api/reviews"); check("GET reviews 200", r.s === 200 && Array.isArray(r.j.results), r.j.count);
  const reviewsTotal = r.j.count;
  r = await call("GET", "/api/reviews?stay=675a00000000000000000005"); check("GET reviews ?stay", r.s === 200 && r.j.count >= 1 && r.j.results.every(x => x.stay === "675a00000000000000000005"), r.j.count);
  r = await call("GET", "/api/reviews?stay=bad"); check("GET reviews bad stay id 400", r.s === 400);
  r = await call("POST", "/api/reviews", { stay: id, author: "Api Tester", rating: 5 }); check("POST review missing comment 400", r.s === 400, r.j);
  r = await call("POST", "/api/reviews", { stay: id, author: "Api Tester", rating: 9, comment: "Lovely stay, would come again." }); check("POST review rating 9 -> 400", r.s === 400, r.j);
  r = await call("POST", "/api/reviews", { stay: "nope", author: "Api Tester", rating: 4, comment: "Lovely stay, would come again." }); check("POST review invalid stay id 400", r.s === 400, r.j);
  r = await call("POST", "/api/reviews", { stay: "675a0000000000000000ffff", author: "Api Tester", rating: 4, comment: "Lovely stay, would come again." }); check("POST review missing stay 404", r.s === 404, r.j);
  r = await call("POST", "/api/reviews", { stay: id, author: "Api Tester", rating: 4, comment: "Lovely stay, would come again.", userId: "u-test" }); check("POST review 201", r.s === 201 && r.j.result._id, r.j);
  const rid = r.j.result._id;
  r = await call("POST", "/api/reviews", { stay: id, author: "Api Tester", rating: 4, comment: "Second review same user.", userId: "u-test" }); check("POST duplicate review 409", r.s === 409, r.j);
  r = await call("PUT", "/api/reviews/" + rid, { userId: "someone-else", rating: 1 }); check("PUT review other user 403", r.s === 403);
  r = await call("PUT", "/api/reviews/" + rid, { userId: "u-test", rating: 5, comment: "Edited: even better on a second look." }); check("PUT review own 200", r.s === 200 && r.j.result.rating === 5 && r.j.result.edited === true, r.j);
  r = await call("GET", "/api/reviews"); check("reviews count +1", r.j.count === reviewsTotal + 1);
  r = await call("GET", "/api/destinations"); check("GET destinations", r.s === 200 && r.j.count === 6 && r.j.results[0].slug === "egypt");
  r = await call("GET", "/api/meta"); check("GET meta", r.s === 200 && r.j.types.length === 4 && r.j.amenities.length === 13);
  r = await call("GET", "/api/nothing"); check("unknown api route 404 JSON", r.s === 404 && r.j && r.j.error);
  // delete
  r = await call("DELETE", "/api/stays/bad-id"); check("DELETE invalid id 400", r.s === 400);
  r = await call("DELETE", "/api/stays/" + id); check("DELETE 200 + cascade review", r.s === 200 && r.j.deletedReviews === 1, r.j);
  r = await call("DELETE", "/api/stays/" + id); check("DELETE again 404", r.s === 404);
  r = await call("GET", "/api/stays/" + id); check("GET deleted 404", r.s === 404);
  r = await call("GET", "/api/reviews"); check("reviews back to seed count", r.j.count === reviewsTotal);
  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})();
