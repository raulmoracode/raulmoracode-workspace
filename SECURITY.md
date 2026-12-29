# Security Policy

## Supported versions

`raulmoracode-workspace` is a static frontend project with no versioned release branches at the moment. Security fixes target the `main` branch.

## Reporting a vulnerability

Please do **not** report security vulnerabilities through public GitHub issues.

Report them privately using GitHub's vulnerability reporting flow on this repository (**Security** → **Report a vulnerability**) when available. If private reporting is not available, contact the maintainer [@raulmoracode](https://github.com/raulmoracode) privately through GitHub.

Please include:

- A description of the issue and the affected file, URL or behavior
- Steps to reproduce or a minimal proof of concept
- The potential impact and any known constraints
- A suggested fix or mitigation, if you have one

You can expect a best-effort acknowledgement and review. This is a personal open-source project, so no guaranteed response time is promised.

## Scope

In scope:

- Source code in this repository (`src/`, config files, build scripts and tests)
- Vulnerabilities in dependencies that affect the built frontend
- Client-side issues such as unsafe link attributes, injection through page content, or unintended clipboard exposure

Out of scope:

- Vulnerabilities in third-party websites or repositories linked from the home page (for example GitHub repositories or `opencode.ai`)
- Issues in the browser, operating system, local development server environment, or third-party plugins/tools not controlled by this repository
- Reports requiring a compromised local machine or browser extension

## Disclosure

Please allow reasonable time for a fix before publicly disclosing the issue. Credit can be given if desired and appropriate.
