# Multi-stage production Dockerfile for Java 21 + Spring Boot 3.4.2
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /app

COPY pom.xml .
RUN mvn -B -q dependency:go-offline

COPY src ./src
RUN mvn -B -DskipTests clean package

FROM eclipse-temurin:21-jre-alpine
WORKDIR /app

# Run as non-root user and prepare writable uploads directory
RUN addgroup -S spring && adduser -S spring -G spring \
    && mkdir -p /data/uploads \
    && chown -R spring:spring /app /data/uploads

COPY --from=build /app/target/private-space-backend-1.0.0.jar /app/app.jar

USER spring
EXPOSE 5001

ENTRYPOINT ["java", "-XX:+UseContainerSupport", "-XX:MaxRAMPercentage=75.0", "-jar", "/app/app.jar"]
