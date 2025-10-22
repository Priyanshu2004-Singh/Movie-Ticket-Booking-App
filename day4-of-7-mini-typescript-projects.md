# Day 4/7 — Movie Ticket Booking (Mini TypeScript Project)

This document describes Day 4 of a 7-day mini TypeScript project series: a Movie Ticket Booking system built with TypeScript, HTML, and CSS using OOP patterns.

Summary
- Project: Movie Ticket Booking System
- Focus: TypeScript classes, interfaces, DOM interaction, and basic UI
- Deliverables: `index.html`, `style.css`, `src/script.ts` (OOP logic), and `build/script.js` (compiled)

Scope for Day 4
- Implement classes: `Movie`, `Theater`, `Seat`, `User`, `Booking`.
- Define interfaces: `IBookable` and `ICancelable`.
- Implement seat variants (`RegularSeat`, `VIPSeat`) with differing pricing (polymorphism).
- Wire up a simple UI to select a theater, movie, and seats.
- Implement booking flow and show confirmation messages.

Enhancements added during Day 4
- Interactive seat selection: click seats to toggle selection for the current movie.
- User name/email form required for booking.
- Cancel last booking feature that restores seat availability.
- Selected-seat summary displaying seat numbers, class, and per-seat price.

Improvements & next steps (scope expansion)
These are recommended improvements that can be prioritized across the remaining days or submitted as contributions:

1. Persistence & state
   - Save theaters, movies, and bookings to localStorage so state survives page reloads.
   - Provide an import/export backup (JSON) for demo data.

2. Seat layout and UX
   - Render seats as a row/column grid with row letters (A, B, C) and seat numbers.
   - Add seat categories for pricing bands and visual legends.
   - Show seat tooltips with price and status on hover.
   - Add keyboard navigation and ARIA attributes for accessibility.

3. Selection rules and business logic
   - Add maximum seats per booking and adjacency preference (choose contiguous seats if possible).
   - Allow users to pick exact seat IDs and show seat map zoom.
   - Prevent selection that leaves single isolated seats (house rules).

4. User flows & accounts
   - Add a simple user profile form and booking history (persisted locally).
   - Option to email or copy booking confirmations.

5. Tests & CI
   - Add unit tests for booking logic (happy path + edge cases: insufficient seats, concurrent bookings simulation).
   - Add a simple GitHub Actions workflow to run TypeScript compilation and tests on PRs.

6. Styling & polish
   - Improve responsive layout and mobile usability.
   - Add animations on seat selection and booking confirmation.

7. Internationalization & currency
   - Extract displayed currency and text to a small i18n system.

8. Security & integrity
   - If extended to a server-backed app, validate bookings server-side and use secure APIs.

How to contribute improvements
- Open an issue describing the change and tag it with one of the improvement categories above.
- Create a small focused PR that compiles and includes manual testing steps.

Day 4 wrap-up
- The project implements a functional booking system with polished interactive seat selection and basic user inputs. The list above provides a clear roadmap to a more robust demo or production prototype.
