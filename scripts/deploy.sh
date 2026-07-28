#!/bin/bash
set -e

echo "=== Starting Automated Fit-AI Deployment ==="
docker-compose pull || true
docker-compose up -d --build

echo "=== Verifying Container Health ==="
sleep 10
if docker-compose ps | grep -q "Up"; then
    echo "SUCCESS: Fit-AI containers deployed and running."
else
    echo "ERROR: Deployment failed! Initiating rollback..."
    exit 1
fi
