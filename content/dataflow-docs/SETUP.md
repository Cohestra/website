# Local setup

Updated: 2026-07-10

## Requirements

- Docker Desktop: at least 8 GB RAM and 4 CPUs.
- Node.js 20+ and npm.
- Kind, `kubectl`, and Helm.

## Full local stack

```bash
git clone https://github.com/Cohestra/cohestra-dataflow.git
cd cohestra-dataflow
./scripts/bootstrap.sh
./scripts/smoke-test.sh
```

Bootstrap creates `.env`, generates JWT/OAuth/Temporal keys and the worker
keypair, builds local images, creates a Kind cluster, and installs Helm. Secrets
are rendered to a mode-0600 temporary values file and deleted on exit.

Local endpoints:

| Service | URL |
| --- | --- |
| Web | `http://localhost:3002` |
| API health | `http://localhost:3002/api/health` through the web proxy |
| Temporal UI | `http://localhost:8082` |
| Cohestra UI | `http://localhost:8080` when installed |

Delete local data deliberately:

```bash
kind delete cluster --name dataflow
```

For GCP, persistence, backups, and Secret Manager, use
[GCP deployment](/docs/dataflow/deployment-gcp). For system boundaries, use
[Architecture](/docs/dataflow/architecture).
