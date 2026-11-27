# Playwright POC test plan

## Approach

Use TypeScript with Playwright Test. Keep locators and user-facing actions in page objects, API setup in API clients/fixtures, and test data unique per test. Tests must be independently runnable and clean up records when the public demo supports deletion. Use role, label, and test-id locators; add a short comment whenever a CSS locator is unavoidable.

## Scope and priority

### A. Practice Software Testing Toolshop — highest priority

1. Create a unique account over the API and log in through the UI.
2. Authenticate once in a setup project and reuse its storage state for customer tests.
3. Search products, apply filters, and check visible results.
4. Sort by name and price and verify ordering.
5. Add multiple products, update quantities, and verify cart totals.
6. Complete checkout and verify confirmation.
7. Submit incomplete/invalid checkout data and verify validation feedback.
8. Cover valid, wrong-password, empty, and malformed-email login inputs as data-driven cases.
9. Validate products API status, response structure, and pagination.
10. Mock the products endpoint to return no products and verify the empty state.

Public demo data may be reset. Generate unique emails and create all required data through the test/API. Confirm current API payloads and selectors against the live demo before finalizing flows.

### B. Conduit / RealWorld

1. Create a user and article by API, then verify the article in the UI.
2. Create an article in the UI, then verify it through the API.
3. Edit and delete an article; verify it is absent afterward.
4. Add and delete a comment.
5. Favorite and unfavorite an article and verify counts.
6. Follow a second user from a separate browser context.

Use a public RealWorld demo and document the selected endpoint. Confirm that its API supports the required operations; demo availability and rate limits are external dependencies.

### C. Sauce Demo

1. Standard user completes login, cart, and checkout.
2. Locked-out user receives the expected error.
3. Record the observed broken behavior for `problem_user`.
4. Keep `performance_glitch_user` stable with locator/action auto-waiting and web-first assertions, with no fixed sleeps.
5. Run Chromium and Firefox; note observed browser differences.

### D. Restful Booker API

1. Obtain an auth token using a reusable fixture.
2. Exercise booking create, read, full update, partial update, and delete.
3. Validate response fields and types.
4. Cover invalid token, missing fields, and nonexistent booking ID.

### E. The Internet

Cover at least four edge cases: JavaScript alerts, iFrames, file upload, and dynamic loading. Prefer deterministic assertions on observable state.

## Stability and diagnostics

- No `waitForTimeout` or hard sleeps.
- Use isolated test data and avoid ordering dependencies.
- Configure HTML reporting, trace on first retry, and screenshot/video on failure.
- Tag tests with `@smoke`, `@regression`, and `@api`; verify tag and module filters.
- CI should run browsers in parallel and publish the HTML report and traces.
- Before claiming stability, run the suite repeatedly (assignment target: 10 consecutive passes) and record any external-demo outages separately from test failures.

## Assumptions to record

- Toolshop and Conduit are public demos, so uptime, data retention, and API behavior are outside the test suite's control.
- Credentials and environment URLs come from environment variables; `.env` remains untracked and `.env.example` contains placeholders/default public URLs only.
- Sauce Demo's published demo credentials are examples, not private secrets.
- No production system or real customer data is involved.
