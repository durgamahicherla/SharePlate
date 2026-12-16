# SharePlate – Food Rescue Platform 🌱

A full-stack food donation platform that connects surplus food donors with local NGOs to help reduce food waste and support communities in need.

## 📌 About the Project

SharePlate allows food donors such as restaurants and hostels to list their surplus food. NGOs can discover available donations in their city, match with donors, and schedule pickups.

The platform provides a simple way to manage food donations and track their pickup status.

## ✨ Features

- **Food Donation:** Create and publish food donation listings.
- **Browse Donations:** View available food donations.
- **Search & Filter:** Filter donations by city and food category.
- **NGO Directory:** View registered NGO details.
- **NGO Matching:** Find NGOs based on the donation city.
- **Pickup Scheduling:** Schedule food pickups with selected NGOs.
- **Donation Status Tracking:** Track Available, Scheduled, and Picked Up statuses.
- **Donation History:** View previous donations and associated pickup details.
- **Community Dashboard:** View total donations and donation status summaries.
- **Data Persistence:** Store donation and pickup information using an H2 file database.

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | Angular 18, TypeScript, HTML, CSS |
| Backend | Java 17, Spring Boot 3.3.5 |
| Database | H2 Database |
| ORM | Spring Data JPA |
| Build Tool | Maven |
| API Testing | Postman |
| Version Control | Git & GitHub |

## 🏗️ Project Structure

```text
SharePlate_Project/
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   ├── index.html
│   │   └── styles.css
│   ├── package.json
│   └── angular.json
│
├── backend/
│   ├── src/main/java/com/shareplate/
│   │   ├── config/
│   │   ├── controller/
│   │   ├── model/
│   │   └── repository/
│   └── pom.xml
│
├── .gitignore
└── README.md
```

## ⚙️ Installation & Setup

### Prerequisites

- Java 17
- Maven
- Node.js 18 or later
- Angular CLI (if required by your local setup)

### 1. Clone the Repository

```bash
git clone https://github.com/durgamahicherla/SharePlate.git
cd SharePlate
```

### 2. Run the Backend

Open a terminal:

```bash
cd backend
mvn spring-boot:run
```

Backend API runs at:

`http://localhost:8080`

### 3. Run the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm start
```

Open the application:

`http://localhost:4200`

## 🔗 Backend API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/donations` | Retrieve donations |
| POST | `/api/donations` | Create a donation |
| PATCH | `/api/donations/{id}/status` | Update donation status |
| GET | `/api/ngos` | Retrieve NGOs |
| POST | `/api/ngos` | Register an NGO |
| GET | `/api/donations/{id}/matches` | Find matching NGOs |
| GET | `/api/pickups` | Retrieve pickup records |
| GET | `/api/pickups/donation/{id}` | Retrieve pickups for a donation |
| POST | `/api/pickups` | Schedule a pickup |

## 🗄️ Database Configuration

SharePlate currently uses an H2 file-based database for local development.

**H2 Console:**

`http://localhost:8080/h2-console`

**JDBC URL:**

```text
jdbc:h2:file:./data/shareplate
```

**Username:** `sa`

**Password:** Leave blank.

## 🚀 Future Enhancements

- User authentication and role-based access.
- GPS-based location matching.
- Email and SMS notifications.
- Food safety and expiry validation.
- NGO verification.
- Deployment with a production database.

## 📌 Project Status

Currently developed as a functional full-stack MVP for learning and demonstrating Angular, Java, Spring Boot, REST APIs, and database integration.

## 👩‍💻 Developer

**Durga Mahicherla**

- GitHub: [durgamahicherla](https://github.com/durgamahicherla)

---

⭐ If you find this project interesting, feel free to explore the repository!