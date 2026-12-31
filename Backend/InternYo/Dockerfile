FROM maven:3.9-eclipse-temurin-21 as build

COPY src /app/src
COPY pom.xml /app

WORKDIR /app
RUN mvn clean install

FROM eclipse-temurin:21-jre

WORKDIR /app

COPY --from=build /app/target/InternYo-0.0.1-SNAPSHOT.jar /app/app.jar

EXPOSE 8080

CMD ["java", "-jar", "app.jar"]