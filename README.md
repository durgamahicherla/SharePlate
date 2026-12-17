# SharePlate – Food Rescue Platform 🌱

A full-stack food rescue platform that connects surplus food donors with local NGOs to reduce food waste and support communities in need.

## 🌐 Live Demo

- **Frontend:** [SharePlate Live Website](https://shareplate-jade-delta.vercel.app/)
- **Backend API:** [SharePlate Backend](https://shareplate-api-l73e.onrender.com)
- **GitHub Repository:** [SharePlate on GitHub](https://github.com/durgamahicherla/SharePlate)

## 📌 About the Project

SharePlate is a food donation platform that allows restaurants, hostels, and other food donors to share surplus food with nearby NGOs.

NGOs can discover available food donations, find matching opportunities based on city, and schedule pickups.

The platform helps simplify food donation management while encouraging food redistribution and reducing food waste.

## ✨ Features

- **Food Donation:** Create and publish food donation listings.
- **Browse Donations:** View available food donations.
- **Search & Filter:** Filter donations by city and food category.
- **NGO Directory:** View registered NGO details.
- **NGO Matching:** Find NGOs based on donation location.
- **Pickup Scheduling:** Schedule pickups with selected NGOs.
- **Donation Status Tracking:** Track Available, Scheduled, and Picked Up statuses.
- **Donation History:** View previous donations and pickup details.
- **Community Dashboard:** View donation statistics and status summaries.
- **Data Persistence:** Store donation and pickup information in PostgreSQL.
- **Cloud Deployment:** Frontend deployed on Vercel and backend deployed on Render.

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | Angular 18, TypeScript, HTML, CSS |
| Backend | Java 17, Spring Boot 3.3.5 |
| Database | Neon PostgreSQL |
| ORM | Spring Data JPA, Hibernate |
| Build Tool | Maven |
| API Testing | Postman |
| Deployment | Vercel, Render |
| Version Control | Git & GitHub |

## 🏗️ Project Structure

```text
SharePlate/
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
│   ├── Dockerfile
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
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/durgamahicherla/SharePlate.git
cd SharePlate
```

### 2. Run the Backend

Open a terminal:

```bash
cd backend
```

Configure the following environment variables with your PostgreSQL database credentials:

- `DATABASE_URL` – JDBC PostgreSQL connection URL
- `DB_USERNAME` – PostgreSQL username
- `DB_PASSWORD` – PostgreSQL password

For local PowerShell testing, set them in your terminal session:

```powershell
$env:DATABASE_URL="jdbc:postgresql://YOUR_HOST/YOUR_DATABASE?sslmode=require"
$env:DB_USERNAME="YOUR_USERNAME"
$env:DB_PASSWORD="YOUR_PASSWORD"
```

Then run:

```bash
mvn spring-boot:run
```

Backend runs at:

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

SharePlate uses **Neon PostgreSQL** as its cloud-hosted relational database.

- Database: PostgreSQL
- Database Provider: Neon
- ORM: Spring Data JPA
- Schema Management: Hibernate (`ddl-auto=update`)

Database credentials are configured using environment variables and are not stored in the source code.

## 🚀 Deployment

| Component | Platform |
|---|---|
| Angular Frontend | Vercel |
| Spring Boot Backend | Render |
| PostgreSQL Database | Neon |

**Live Application:**  
https://shareplate-jade-delta.vercel.app/

## 🔮 Future Enhancements

- User authentication and role-based access.
- GPS-based location matching.
- Email and SMS notifications.
- Food safety and expiry validation.
- NGO verification.
- AI-based donation and NGO recommendations.

## 📌 Project Status

Successfully developed and deployed as a functional full-stack food rescue MVP.

Core features including food donation, NGO matching, pickup scheduling, donation history, dashboard statistics, and database persistence have been tested.

## 👩‍💻 Developer

**Durga Mahicherla**

- GitHub: [durgamahicherla](https://github.com/durgamahicherla)

---

⭐ If you find this project interesting, feel free to explore the repository!
