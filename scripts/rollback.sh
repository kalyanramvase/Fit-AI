#!/bin/bash
echo "=== Initiating Automatic Rollback ==="
docker-compose down
git checkout HEAD~1
docker-compose up -d --build
echo "=== Rollback Completed ==="
