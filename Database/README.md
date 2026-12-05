# Database Configuration

SwiftTrack uses PostgreSQL 16 Alpine.

## Configuration
The database is configured through the Podman Compose file.

- POSTGRES_DB: swifttrack
- POSTGRES_USER: swifttrack_user
- POSTGRES_PASSWORD_FILE: /run/secrets/db_password

## Persistent Storage
The named Podman volume swifttrack-db-data is mounted at:
/var/lib/postgresql/data

This ensures database data remains available when the container is recreated.

## Security
The database password is provided through Podman Secrets.
It is not hard-coded in the Containerfile.

## Container Image
The Database/Containerfile builds the custom PostgreSQL image.
