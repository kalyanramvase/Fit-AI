# Stage 1: Build Spring Boot WAR
FROM maven:3.9-eclipse-temurin-17 AS build
WORKDIR /app
COPY pom.xml .
RUN mvn dependency:go-offline -B
COPY src ./src
RUN mvn clean package -DskipTests

# Stage 2: Deploy to Apache Tomcat 10 Runtime
FROM tomcat:10.1-jdk17-temurin
RUN rm -rf /usr/local/tomcat/webapps/*
COPY --from=build /app/target/backend-0.0.1-SNAPSHOT.war /usr/local/tomcat/webapps/ROOT.war
EXPOSE 8080
ENV JAVA_OPTS="-Xms512M -Xmx1024M -server -XX:+UseG1GC"
CMD ["catalina.sh", "run"]
