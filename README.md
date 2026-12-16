# SharePlate – Food Rescue Platform
An educational full-stack MVP connecting restaurants/hostels with NGOs for surplus-food pickup.

## Stack
Angular 18 + TypeScript | Java 17 + Spring Boot 3.3.5 | Spring Data JPA | H2 file database (local)

## Run
Backend: install Java 17 and Maven; from `backend` run `mvn spring-boot:run` (API on http://localhost:8080).
Frontend: install Node.js 18+; from `frontend` run `npm install` then `npm start` (http://localhost:4200).
H2 console: http://localhost:8080/h2-console; JDBC URL `jdbc:h2:file:./data/shareplate`, user `sa`, blank password.

## Features
Create food listings, browse/filter by city, NGO directory, city-based NGO matching, schedule pickup, update pickup status.
This is an educational MVP. Matching is city-based, not GPS. Before real-world use add verified NGO onboarding, authentication/roles, food-safety workflows, privacy controls and audit logs.
Review/customize the code and make sure you can explain it before presenting it. Be transparent that AI assistance was used.
