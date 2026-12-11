# Deployment Guide

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start how-it-deploys -->
Pushes to `main` run `.github/workflows/deploy.yml`, which builds the API image (if there is a backend) and deploys the SPA to Firebase Hosting. Commits touching only `docs/sdlc/**` don't deploy. Deployments can also be started from the platform's Deployment tab.
<!-- sdlc:auto:end how-it-deploys -->

<!-- sdlc:auto:start environments -->
| Name | Service | Runtime | Scaling | Environment |
|---|---|---|---|---|
| Web SPA | Firebase Hosting | React 19 static build | CDN-served static assets | dev |
| API Container | Compute Engine VM (Docker) | FastAPI 0.115 on Python (Uvicorn) | single small VM, vertical as needed | dev |
| Database | Cloud SQL for PostgreSQL | PostgreSQL 16 | single instance, scales down when idle | dev |
| Secrets | Secret Manager | managed | n/a | dev |
| Image Registry | Artifact Registry | Docker images | n/a | dev |
<!-- sdlc:auto:end environments -->

<!-- sdlc:auto:start live -->
**Frontend URL:** https://p5c87e6329865.web.app

**Backend URL:** https://34-153-144-77.sslip.io/apps/5c87e6329865/

**Database:** PostgreSQL · app

**Version:** 8ec28f6a2bb9

**Commit:** `8ec28f6`

**Finished:** 2026-12-11
<!-- sdlc:auto:end live -->

<!-- sdlc:auto:start topology -->
```mermaid
graph LR
  n_Web_SPA["Web SPA<br/>Firebase Hosting"]
  n_API_Container["API Container<br/>Compute Engine VM (Docker)"]
  n_Database["Database<br/>Cloud SQL for PostgreSQL"]
  n_Secrets["Secrets<br/>Secret Manager"]
  n_Image_Registry["Image Registry<br/>Artifact Registry"]
  n_Web_SPA -->|"HTTPS (Authorization Bearer token)"| n_API_Container
  n_API_Container -->|"PostgreSQL over Cloud SQL connector (TLS)"| n_Database
  n_API_Container -->|"HTTPS (Secret Manager)"| n_Secrets
```
<!-- sdlc:auto:end topology -->
