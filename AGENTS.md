# Clipey (public repository)

Public home for **documentation, release notes, and installers** for Clipey (screen recorder and video studio with AI-assisted editing). The application and the website are maintained in private MaxVision repositories; their source does not belong here.

## Layout

| Area | Path |
|------|------|
| User docs | `docs/` (`INICIO-RAPIDO.md`, `FAQ.md`, `docs/releases/`) |
| Legal & support | Root: `PRIVACY.md`, `SECURITY.md`, `SUPPORT.md`, `LICENSE`, `NOTICE`, `THIRD_PARTY_NOTICES.md`, `CHANGELOG.md` |
| Issue templates | `.github/ISSUE_TEMPLATE/` |
| Build validation | `.github/workflows/validate-build.yml` (manual run only) and `.github/public-ci/scripts/` |

There is no package to install, build, or test in this repository.

## Git

- Base branch and PR target: **`main`**.

## Conventions

- Never commit application or website source, source maps, secrets, or `.env*` files. Everything here is public, including the history.
- Keep `PRIVACY.md`, `SECURITY.md`, and `SUPPORT.md` at the root: the website checks its own policies against them.
- No ESLint, Prettier, or EditorConfig files in this repository; match existing style in the files you edit.

## Security and support (contributors)

- **Vulnerabilities:** do not open a public issue. Follow `SECURITY.md` (email **security@clipey.com.br** or GitHub private advisory).
- **Questions and bugs:** use GitHub issues with the templates linked from `SUPPORT.md`; review diagnostics before attaching (may contain personal data).

## Scope

Changes outside your task are out of scope unless agreed with maintainers. Installers and release assets live under GitHub Releases.
