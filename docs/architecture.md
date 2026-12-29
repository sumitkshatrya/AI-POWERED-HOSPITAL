# MediCore architecture

```mermaid
flowchart TD
  U[Public or staff browser] --> C[React client and role-aware screens]
  C --> A[Express API]
  A --> G[Authentication and authorization]
  G --> O[Clinical and operational modules]
  O --> D[(MongoDB)]
  O --> I[AI-assisted services]
  O --> N[Socket.IO events]
  N --> C
```

- `client/`: public pages, dashboards, authentication context and workflow components.
- `server/`: API, domain models, validation, database configuration and tests.

## Data and verification boundaries

Only synthetic records belong in development and integration environments. Enforce authorization server-side on every clinical and administrative operation; UI route guards alone are not sufficient. AI output is assistive and should not be treated as verified clinical advice or diagnoses.

The initial CI builds the client and API independently. The existing server integration suite expects a configured and seeded database; run it with an isolated test database before deployment. Never use real patient records or production credentials in CI.
