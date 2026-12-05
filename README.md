# SwiftTrack - Phase 2

## Project Description
SwiftTrack is a package tracking application containerized using Podman.
The project contains three main services:
- Frontend: Angular application served using Nginx.
- Backend: FastAPI application using Python.
- Database: PostgreSQL.

## Project Structure
- Backend/: Backend source code and Containerfile.
- Frontend/: Frontend source code, Nginx configuration, and Containerfile.
- Database/: Database Containerfile.
- compose.yaml: Podman Compose configuration.
- .env.example: Example environment configuration.

## Technologies
- Podman
- Podman Compose
- FastAPI
- Angular
- Nginx
- PostgreSQL

## Docker Hub Images
- Backend: docker.io/danieloo2/swifttrack-backend:latest
- Frontend: docker.io/danieloo2/swifttrack-frontend:latest
- Database: docker.io/danieloo2/swifttrack-database:latest

## Prerequisites
- Podman
- Python
- podman-compose

Install Podman Compose:
pip install podman-compose

## Setup

Create the Podman network:
podman network create swifttrack-network

Create the persistent database volume:
podman volume create swifttrack-db-data

Create the secrets:
podman secret create db_password ./secrets/db_password.txt
podman secret create jwt_secret ./secrets/jwt_secret.txt

Make sure the secrets files exist locally before running these commands.
Never upload the secrets folder or .env file to GitHub.

## Approach 1 - Manual Deployment

Build the images from the project root:

podman build -t localhost/swifttrack-backend:latest -f Backend/Containerfile .
podman build -t localhost/swifttrack-frontend:latest -f Frontend/Containerfile .
podman build -t localhost/swifttrack-database:latest -f Database/Containerfile .

Run the database, backend, and frontend containers manually using Podman.
Connect all containers to swifttrack-network and configure the required environment variables, secrets, ports, and volume.

Access the application:
http://localhost:8080

Backend API documentation:
http://localhost:8000/docs

## Approach 2 - Podman Compose

Start all services:
podman-compose up -d

Check service status:
podman-compose ps

Stop all services:
podman-compose down

Access the application:
http://localhost:8080

## Verification
The application was tested using both manual Podman deployment and Podman Compose.
The frontend communicates with the backend, and the backend connects to PostgreSQL.
The database uses a persistent named volume.

## Security
Passwords and JWT credentials are managed using Podman Secrets.
Sensitive environment and secret files are excluded using .gitignore.
