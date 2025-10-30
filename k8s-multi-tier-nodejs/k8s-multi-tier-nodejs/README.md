# Kubernetes Multi-Tier Application (Node.js)

**Short description**  
This repository contains a small, resume-ready multi-tier application (frontend + backend) built with Node.js and deployed using Kubernetes manifests. It is designed for fresher DevOps engineers to demonstrate containerization, Kubernetes Deployments & Services, and basic ingress configuration.

## Highlights (resume lines)
- Containerized frontend and backend Node.js services and deployed them to Kubernetes using Deployments, Services, and an optional Ingress.
- Implemented service-to-service communication (frontend → backend) and provided YAML manifests for a quick local cluster (Minikube / kind) deployment.
- Included `Dockerfile`s, Kubernetes manifests, and clear instructions for reproduction.

---

## Tech stack
- Node.js (Express)
- Docker
- Kubernetes (Deployments, Services, Ingress)
- kubectl, Minikube or kind

## Folder structure
```
k8s-multi-tier-nodejs/
├── frontend/
│   ├── app.js
│   ├── package.json
│   └── Dockerfile
├── backend/
│   ├── app.js
│   ├── package.json
│   └── Dockerfile
├── k8s/
│   ├── backend-deployment.yaml
│   ├── backend-service.yaml
│   ├── frontend-deployment.yaml
│   ├── frontend-service.yaml
│   └── ingress.yaml
├── .gitignore
└── README.md
```

## How to run locally (Docker)
Build images:
```bash
docker build -t k8s-frontend:local ./frontend
docker build -t k8s-backend:local ./backend
```
Run (for quick local test without Kubernetes):
```bash
docker run -d -p 4000:4000 --name backend k8s-backend:local
docker run -d -p 3000:3000 --name frontend -e BACKEND_URL="http://host.docker.internal:4000" k8s-frontend:local
```
Then open http://localhost:3000

## Deploy to Kubernetes (Minikube / kind)
1. Ensure cluster is running (minikube start or kind create cluster).
2. Option A - Use local images with minikube/docker-env or push to a registry:
   - For minikube: `eval $(minikube docker-env)` then build images inside minikube's docker daemon.
3. Apply manifests:
   ```bash
   kubectl apply -f k8s/
   ```
4. For Minikube, expose Ingress or use `minikube service frontend-service --url`.

## What to customize
- `k8s/ingress.yaml`: update host name or remove if not using ingress.
- Container image names in YAML: replace with your registry (e.g., `dockerhubuser/frontend:tag`) if deploying to cloud.

## Resume-ready project description
> Deployed a containerized multi-tier Node.js application on Kubernetes using Deployments, Services and Ingress. Demonstrated service-to-service communication, container builds, and cluster deployment workflows.

---
*Note: This project is for learning and portfolio use. Replace placeholders and hostnames before production use.*
