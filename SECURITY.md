# Security Policy

## Reporting a Vulnerability

Please **do not** open a public GitHub issue for security vulnerabilities.

Instead, report potential security issues privately to the repository maintainers:

- Use **GitHub Private Vulnerability Reporting** under this repository's **Security → Advisories → Report a vulnerability** tab (if enabled), or
- Email the security contact configured by the organization (replace `[security@your-organization-domain]` with the approved security mailbox before launch).

Please include:
1. A clear description of the vulnerability and potential impact.
2. Steps to reproduce (proof of concept, affected route/file, request/response excerpt with secrets redacted).
3. Any suggested remediation if known.

We aim to acknowledge reports within **3 business days** and provide a remediation plan or status update within **7 business days**.

## Scope & Architecture

- **Frontend (`client/`):** Static React + Vite + TypeScript application deployed via GitHub Pages. Contains **no backend secrets**.
- **Backend (`server/`):** Node.js + Express + TypeScript + MongoDB API. Must be hosted separately over HTTPS with strong, unique environment secrets.

## Supported Versions

Only the latest commit on the `main` branch receives security updates.

## Out of Scope

- Automated high-volume DoS / stress testing against public deployments.
- Social engineering, phishing, or attacks against third-party services.
- Findings that rely solely on placeholder copy awaiting organization approval.
