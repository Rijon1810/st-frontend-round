# Decisions & Notes

## State Management

I kept state local — no Redux, no Zustand. The whole app is basically "fetch some products, show them", so pulling in an external store felt like overkill. Everything lives in a custom hook (`useProducts`) and gets passed down as props. Simple enough to follow without a diagram.

I used `useReducer` inside the hook instead of a bunch of separate `useState` calls because the loading/error/data states are all tied together. Felt cleaner to update them in one place.

### Handling the flaky API

The API throws errors about 20% of the time, so I added automatic retries with exponential backoff — up to 3 attempts total, waiting 1s then 2s between tries. The user only sees an error message if all three attempts fail, at which point there's a "Try Again" button. Most transient failures just resolve silently in the background.

### Avoiding stale data

If the user changes the category filter while a request is still in flight, there's a race condition risk — the slow request could resolve after the fast one and overwrite the correct data. I handled this with a simple ref counter (`fetchIdRef`). Each fetch gets an ID, and before updating state the callback checks that its ID is still the current one. If not, it just bails.

### Search debouncing

The search input feels instant because it's a normal controlled input — no delay on what you type. But the actual API call only fires 500ms after you stop typing. Without this, every keystroke would fire a request.

### Component structure

I split things into small focused components:
- `App.tsx` — wires everything together, holds the filter/page state
- `ProductCard` — just renders one product, no logic
- `ProductSkeleton` — shimmer placeholder shown while loading
- `Pagination` — handles prev/next and the page number buttons with ellipsis for long ranges
- `SearchFilter`, `Header`, `ErrorState`, `EmptyState` — each does one thing

---

## What I left out (and why)

**React Query / SWR** — would be great for a real app (caching, background refresh, deduplication) but felt like too much to introduce for a take-home. The manual retry logic covers the main requirement anyway.

**URL sync** — filters and page number live in React state, so refreshing the page resets everything. I'd normally use `useSearchParams` to fix this but skipped it for scope.

**Sorting** — the API has no sort parameter so any client-side sorting would only apply to the current page, which would be misleading. Left it out rather than implement something broken.

**Windowing** — 154 products across 13 pages is small enough that a virtual list adds zero benefit here.

**Things I'd add with more time:**
- React Query for proper caching so navigating back to a page doesn't re-fetch
- URL-synced filters for shareable links
- Page transition animation (Framer Motion is already installed in the boilerplate)
- Unit tests for the retry logic and pagination

---

## AI Usage

I used Claude (claude-sonnet-4-6 via Claude Code CLI) throughout this assignment.

I used it mainly to speed up the parts I already knew how to do — reading through the boilerplate quickly, scaffolding the initial component structure, and getting the accessibility attributes right. I described what I wanted in plain English (example: "retry with backoff, cancel stale fetches") and reviewed everything it generated before keeping it.

Things I checked myself: that the `fetchIdRef` pattern actually prevents the race condition, that the aria attributes map to the right WCAG roles, and that the component breakdown made sense for the scope of the project.

---

## Edge Cases

A few things I made sure to think through:

1. If the user changes filters quickly while a request is still loading, the old response gets ignored — the `fetchIdRef` counter takes care of that.

2. If the API fails all 3 times, we show an error with a retry button instead of just leaving the user on a broken screen.

3. Empty search results show a proper empty state rather than just a blank grid with no explanation.

4. Pagination hides itself when there's only one page or no results, so it doesn't show up when it has nothing useful to do.

5. One thing I didn't handle is image load errors — if an image URL breaks, it'll show a broken image icon. In a real app I'd add an `onError` handler to swap in a placeholder.
