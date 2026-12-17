# ENGAGE360 – Customer Intelligence & Campaign Automation

This starter repository contains the current browser-based ENGAGE360 simulation portal and a GitHub Actions workflow for automated validation and GitHub Pages deployment.

## What the pipeline automates

- Runs on pushes and pull requests targeting `main`.
- Checks the portal HTML shell, ENGAGE360 branding, and syntax of inline JavaScript.
- Deploys the static portal to GitHub Pages after a successful validation on `main`.
- Supports manual runs through `workflow_dispatch`.

## Set up

1. Create a new GitHub repository named `engage360` under the intended owner/organisation.
2. Upload the contents of this folder to the repository's `main` branch (keep the `.github/workflows` folder).
3. In GitHub, open **Settings → Pages** and set the build/deployment source to **GitHub Actions**.
4. Push a change to `main`, or run **Actions → ENGAGE360 CI and GitHub Pages → Run workflow**.
5. After the first successful deployment, GitHub Pages will show the site URL under **Settings → Pages**.

## Important scope and safety

This is a static simulation portal. Product API and SMS gateway operations are mock-only; no real subscriber changes or messages are sent. GitHub Actions automates code validation and static deployment, not the platform's future production data-processing jobs.

A production ENGAGE360 service will require a backend, database, scheduler/worker, authentication and role-based access, secure API secret storage, monitoring, and approved connections to operator systems. Do not place subscriber personal data, API keys, or credentials in this repository.

## Development workflow

Use feature branches and pull requests. The validation workflow runs on each pull request. Merge to `main` only after review and successful checks; deployment then happens automatically.
