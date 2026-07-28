#!/bin/bash
# ==============================================================================
# Fit-AI Backend Automated Deployment Script for Amazon Linux EC2 & Tomcat 10
# ==============================================================================

set -e

TOMCAT_DIR="/root/apache-tomcat-10.1.25"
PROJECT_DIR="/root/Fit-AI/Backend/fitness_backend"
WAR_NAME="backend-0.0.1-SNAPSHOT.war"
FOLDER_NAME="backend-0.0.1-SNAPSHOT"
PORT=8081
HEALTH_URL="http://localhost:${PORT}/${FOLDER_NAME}/"

echo "=========================================="
echo "1. Stopping Apache Tomcat..."
echo "=========================================="
if systemctl is-active --quiet tomcat; then
    sudo systemctl stop tomcat
else
    ${TOMCAT_DIR}/bin/shutdown.sh || true
fi
sleep 3

echo "=========================================="
echo "2. Cleaning old deployments..."
echo "=========================================="
rm -rf ${TOMCAT_DIR}/webapps/${WAR_NAME}
rm -rf ${TOMCAT_DIR}/webapps/${FOLDER_NAME}
rm -rf ${TOMCAT_DIR}/work/Catalina/localhost/${FOLDER_NAME}

echo "=========================================="
echo "3. Pulling latest code and building WAR..."
echo "=========================================="
cd /root/Fit-AI
git pull origin main
cd ${PROJECT_DIR}
mvn clean package -DskipTests

echo "=========================================="
echo "4. Deploying WAR file to Tomcat webapps..."
echo "=========================================="
cp ${PROJECT_DIR}/target/${WAR_NAME} ${TOMCAT_DIR}/webapps/

echo "=========================================="
echo "5. Starting Apache Tomcat..."
echo "=========================================="
if systemctl list-unit-files | grep -q tomcat; then
    sudo systemctl start tomcat
else
    ${TOMCAT_DIR}/bin/startup.sh
fi

echo "=========================================="
echo "6. Waiting for deployment to initialize..."
echo "=========================================="
for i in {1..15}; do
    if netstat -tuln | grep -q ":${PORT} "; then
        echo "Tomcat is listening on port ${PORT}."
        break
    fi
    echo "Waiting for port ${PORT}... ($i/15)"
    sleep 2
done

echo "=========================================="
echo "7. Verifying Health Endpoint..."
echo "=========================================="
HTTP_STATUS=$(curl -o /dev/null -s -w "%{http_code}" ${HEALTH_URL} || echo "000")

if [ "$HTTP_STATUS" -eq 200 ]; then
    echo "SUCCESS: Backend deployed and healthy at ${HEALTH_URL} (HTTP 200)"
else
    echo "WARNING: Backend returned HTTP status ${HTTP_STATUS}. Checking logs..."
    tail -n 50 ${TOMCAT_DIR}/logs/catalina.out
fi
echo "=========================================="
