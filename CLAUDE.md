# volano-site: working rules

These rules apply to every contributor and AI agent working in `alessio/volano-site`.

## Pull request rules

- **Attach screenshots before merge.** Whenever opening a PR that amends the website (UI, copy, layout, typography, colors, or themes), attach screenshots of the proposed changes so the owner can review them visually before merging.
  - Cover every affected route (for example `/` and `/secure-token`).
  - When a change affects styling or themes, include both **dark** and **light** theme screenshots.
  - Wait for the owner to review the screenshots before merging.
- **Verification.** `npm run typecheck && npm run build` and the Vercel preview check must pass before merging.
- **Independent review.** Open PRs cleanly and have an independent reviewer check the diff and checks before squash-merging.
