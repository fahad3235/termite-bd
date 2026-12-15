# Test Results — Termite BD (run #645, 2026-12-15 16:00 slot)

Real results from this run, recorded after execution:

- Unit tests: `node tests/run-tests.js` → **31/31 passed**
  (species/search/filters, risk scoring incl. max 16, sighting validation,
  import validation, quiz scoring, Bengali digits).
  First run was 30/31: Bangla search missed `where.bn` text. Fixed the
  search to include it (real count for "উইপোকা" = 5) and corrected the
  test expectation; re-run 31/31.
- Headless-Chrome smoke: `node tests/smoke.mjs` → **36/36 passed**
  (18 checks at 1280px + 18 at 390px, raw CDP against headless_shell,
  `file://`): title, 5 tabs, 6 fact cards, Bangla text, no horizontal
  overflow, 8 species, search Odontotermes=3, live-wood filter=4,
  4 castes, 7 signs, risk 9/16 HIGH, empty-place rejection, sighting add,
  32 quiz options, quiz score, Bengali digits, 0 page errors,
  0 network requests.
  First smoke attempt failed to reach the Chrome debug port (port
  collision with concurrent factory runs); switched to a run-unique port
  and re-ran green. That was a harness issue, not an app bug.
