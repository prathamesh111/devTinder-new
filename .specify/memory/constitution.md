<!--
Sync Impact Report
Version change: 1.0.0 -> 2.0.0 (MAJOR: replaces the prohibition on automated tests with required quality gates)
Modified principles:
- I. Clean Code and Minimal Dependencies -> I. Maintainable, Consistent JavaScript
- II. Node.js and Express.js Runtime -> II. Reproducible Runtime and Dependencies
- III. API Development Standards -> III. Stable, Validated API Contracts
- IV. Security by Default -> IV. Security, Privacy, and Least Privilege
- V. Express.js Backend Architecture -> V. Clear Separation of Responsibilities
Added sections: Runtime, API, and Security Constraints; Verification and Delivery Workflow
Removed sections: Testing Constraint; Development Workflow (replaced by Verification and Delivery Workflow)
Follow-up TODOs:
- Confirm the original ratification date and replace TODO(RATIFICATION_DATE).
- Establish executable lint, formatting, automated-test, and CI security gates in a separate tooling change.
-->
# devTinder Constitution

## Core Principles

### I. Maintainable, Consistent JavaScript
Production code MUST use clear names, focused functions and modules, explicit control flow, and
consistent error handling. Changes MUST follow the repository's established JavaScript and
CommonJS conventions unless an approved plan explicitly changes them. Avoid duplication and
speculative abstractions. Every new production dependency MUST have a documented need, acceptable
maintenance and license status, and a security review appropriate to its risk.

### II. Reproducible Runtime and Dependencies
The application MUST use the Node.js, Express, MongoDB, and Mongoose stack declared by the project
unless a reviewed specification approves a migration. The supported Node.js version and package
manager MUST be declared and used consistently across development and CI. Dependency changes MUST
update the npm lockfile; clean installs and builds MUST be reproducible from tracked manifests.
Dependencies MUST be kept supported and security updates MUST be assessed and applied promptly.

### III. Stable, Validated API Contracts
Routes MUST use appropriate HTTP methods, status codes, and consistent response and error shapes.
All external input, including path parameters, query parameters, request bodies, cookies, and
socket events, MUST be validated and constrained before use. API behavior and examples MUST be
documented in `apiList.md`; contract changes MUST update that documentation and include compatibility
and migration considerations. Collection endpoints MUST avoid unbounded result sets.

### IV. Security, Privacy, and Least Privilege
Every protected HTTP and socket operation MUST authenticate the caller and authorize access to the
specific resource and action. Passwords MUST be stored only as approved password hashes. Tokens,
cookies, CORS, and secrets MUST use secure production settings; secrets MUST come from approved
configuration and MUST NOT be committed, logged, or returned to clients. Data access MUST validate
ownership, constrain queries, and return only fields needed by the caller. Errors and logs MUST
not disclose credentials, tokens, personal data, or internal stack details. Security-sensitive
changes MUST consider abuse, authorization failures, and safe failure behavior.

### V. Clear Separation of Responsibilities
Application initialization and middleware composition MUST remain in the application entry point;
HTTP endpoints MUST remain in route modules; cross-cutting request behavior MUST use middleware;
MongoDB schemas and persistence behavior MUST remain in models; and external settings MUST remain
in configuration. Reusable validation and shared behavior MUST remain in utilities or appropriate
shared modules. Socket behavior MUST be isolated from unrelated HTTP route logic. Modules MUST NOT
silently swallow errors or mix unrelated responsibilities. New architectural layers MUST solve a
demonstrated cohesion, testability, or security problem.

## Runtime, API, and Security Constraints

The project uses Node.js with CommonJS, Express, MongoDB/Mongoose, and Socket.IO as declared in
`package.json`. Changes MUST preserve these conventions unless a specification and migration plan
approve otherwise. MongoDB models MUST enforce applicable data constraints, and database operations
MUST use bounded queries and least-privilege projections where appropriate. Authentication and
authorization MUST be applied consistently across HTTP routes and real-time events. Configuration
MUST distinguish development from production without weakening production security defaults.

## Verification and Delivery Workflow

Behavior changes MUST add or update automated tests covering expected behavior, relevant failure
paths, and authorization boundaries. API, authentication, persistence, and socket changes MUST
include integration or contract-level verification where unit tests alone cannot establish
correctness. Tests, formatting checks, lint/static analysis, and security checks configured by the
repository MUST pass before merge. A missing or unavailable check MUST be reported as a gap, not
represented as a pass; any temporary exception requires maintainer approval and documented
rationale. Changes MUST keep API documentation and operational configuration guidance current.

Pull requests MUST state user-visible and API impact, security and data implications, verification
performed, and any known limitations. Review MUST check this constitution, backward compatibility,
failure handling, observability, and rollback or migration needs for data or configuration
changes. CI MUST enforce the repository's required quality gates consistently for every change.

## Governance

This constitution governs project development and review. Amendments MUST be proposed with their
rationale and impact, reviewed and approved by the project maintainer, and recorded in this file.
Use semantic versioning: MAJOR for backward-incompatible changes to principles or governance,
MINOR for new principles or materially expanded requirements, and PATCH for clarifications and
non-semantic edits. Feature specifications, implementation plans, pull requests, and reviews MUST
assess compliance. A deviation MUST identify the affected rule, reason, risk, compensating control,
and approving maintainer; undocumented deviations are not permitted. Reviewers MUST block merge
when a required security or quality gate fails or when material compliance gaps lack an approved
exception.

**Version**: 2.0.0 | **Ratified**: TODO(RATIFICATION_DATE): confirm original adoption date | **Last Amended**: 2026-12-20
