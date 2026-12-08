# Repository Standard

## 1. Naming

Use:

`<project>-<component>`

Examples:
- `mpos-mobile`
- `mpos-backend`
- `smartcard-simulator`
- `smartcard-infrastructure`

Prefer one repository per independently managed application or service. Keep modules together when they are part of a modular monolith.

## 2. GitHub Topics

Every repository should have:
- One project topic: `project-mpos`, `project-smartcard`, etc.
- One component topic where applicable: `component-mobile`, `component-backend`, `component-web`, `component-simulator`, `component-infrastructure`.
- Relevant technology topics: `flutter`, `golang`, `java`, `nextjs`, `postgresql`.

## 3. Minimum README

Every repository README should explain:
1. What this repository does.
2. Which project it belongs to.
3. How it relates to other repositories.
4. Technology stack.
5. Prerequisites and local setup.
6. Configuration / environment variables.
7. How to run tests.
8. How to build or deploy.

Add a link back to the relevant project section in [`Lab-Hub`](https://github.com/NghiaLio/Lab-Hub).

## 4. Security

- Never commit API keys, passwords, private keys, tokens, or production `.env` files.
- Commit `.env.example` with placeholder values only.
- Use synthetic data for development and tests.
- Do not commit real identity-card, payment-card, or personal data.
