# Contributing

Thank you for your interest in contributing to the Movie Ticket Booking mini-project! This repository is intended as a small, educational TypeScript OOP project. Contributions are welcome — improvements, bug fixes, documentation, and new mini-features.

Before contributing
- Read this file and the `CODE_OF_CONDUCT.md`.
- Open an issue first for non-trivial features or major changes so we can discuss scope.

How to contribute

- Fork the repository and create a branch named `feature/your-short-description` or `fix/issue-number`.
- Run the project locally: edit `src/` files, then compile using `npm run build` (TypeScript must be installed). The app loads `build/script.js` from `index.html` so you can open the page directly.
- Keep changes small and focused per PR.
- Add tests or small manual verification notes when applicable.

Coding style and quality
- Use TypeScript features idiomatically: classes, interfaces, strict typing.
- Follow existing project formatting (simple two-space indent is fine; don't reformat unrelated files).
- Ensure TypeScript compiles cleanly: `npm run build`.

Submitting a PR
- Link the issue (if any) and describe the change.
- Explain manual steps to test the change locally.
- Keep commit messages clear and focused.

Areas where help is welcome
- Add persistence (localStorage) to preserve bookings across reloads.
- Implement seat layout grid (rows/columns) and better seat labeling.
- Add seat selection by clicking with selection maximums and adjacency rules.
- Add a simple test harness or automated tests for booking logic.
- Improve accessibility (ARIA attributes) and keyboard navigation for seat selection.

Thanks — any contribution helps others learn TypeScript and OOP.