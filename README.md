# Calculator Web App: Docker + CI/CD + AWS EC2

A simple web calculator that is containerised with Docker and automatically
deployed to an AWS EC2 server by a GitHub Actions pipeline every time I push to `main`.

**Live demo:** http://100.53.113.163:5000 *(available while the EC2 server is running)*

![Calculator](screenshots/calculator.png)
*Screenshot taken from the EC2 deployment. The IP changes when the instance is restarted.*

## Tech stack

HTML, CSS, JavaScript, Docker, Nginx, GitHub Actions, Docker Hub, AWS EC2 (Ubuntu)

## How the pipeline works

1. I push code to the `main` branch.
2. GitHub Actions builds the Docker image.
3. The container is started on the GitHub runner and tested with `curl`.
4. If the test passes, the image is pushed to Docker Hub.
5. The pipeline connects to the EC2 server over SSH, pulls the new image, and restarts the container on port 5000.

![Pipeline](screenshots/pipeline.png)

## Project structure

```
calc-proj-main/
├── .github/workflows/ci.yml   # CI/CD pipeline
├── Dockerfile                 # Nginx image serving the app
├── index.html                 # Page structure
├── style.css                  # Styling
├── script.js                  # Calculator logic
└── README.md
```

## Run locally

Requires Docker.

```bash
docker build -t calculator-app .
docker run -p 8081:80 calculator-app
```

Then open http://localhost:8081

## Setup for the pipeline

**Docker Hub**
- Create an access token with Read & Write permission.

**AWS EC2**
- Launch an Ubuntu instance and install Docker.
- Security group: allow SSH (port 22) and custom TCP port 5000.

**GitHub repository** (Settings → Secrets and variables → Actions)

| Type | Name | Value |
|---|---|---|
| Variable | `DOCKER_USER_NAME` | Docker Hub username |
| Secret | `DOCKER_PASSWORD` | Docker Hub access token |
| Secret | `EC2_HOST` | EC2 public IP address |
| Secret | `EC2_SSH_KEY` | Contents of the `.pem` key file |

## Security notes

- Calculator input is checked against an allow-list of characters (digits and basic operators) before it is evaluated.
- The SSH key and Docker token are stored as GitHub secrets and are never committed to the repository.

## What I learned

- Writing a CI/CD pipeline with GitHub Actions
- Containerising a web app with Docker and Nginx
- Publishing images to Docker Hub
- Launching and configuring an AWS EC2 server, including security groups
- Deploying automatically over SSH
- Troubleshooting failed deployments using pipeline logs

## Possible improvements

- Add automated unit tests for the calculator logic
- Use an Elastic IP and HTTPS with a domain name
- Add a Jenkins version of the pipeline