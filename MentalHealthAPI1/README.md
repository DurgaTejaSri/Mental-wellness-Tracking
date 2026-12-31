# 🧠 Mental Health API

A RESTful API developed using **Node.js**, **Express.js**, and **MySQL** that helps users manage their mental health by tracking moods, journals, goals, reminders, assessments, triggers, and emergency contacts. The API uses **JWT Authentication** to secure protected endpoints.
## ✨ Features

- User Registration & Login (JWT Authentication)
- User Profile Management
- Mood Tracking
- Journal Management
- Goal Management
- Dashboard Analytics
- Mental Health Assessments (PHQ-9, GAD-7)
- Trigger Tracking & Analytics
- AI-Based Insights
- Reminder Management
- Emergency Contact Management
- Motivational Quotes API
## 🛠️ Tech Stack

### Backend
- Node.js
- Express.js

### Database
- MySQL

### Authentication
- JWT (JSON Web Token)
- bcrypt

### Validation
- express-validator

### Testing
- Postman

### Documentation
- Swagger UI
## 📁 Project Structure

```text
MentalHealthAPI
│── config/
│── controllers/
│── middleware/
│── models/
│── routes/
│── validations/
│── utils/
│── swagger/
│── .env
│── package.json
│── server.js
│── README.md
```
## ⚙️ Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate to the project folder:

```bash
cd MentalHealthAPI
```

Install dependencies:

```bash
npm install
```
## 🔑 Environment Variables

Create a `.env` file and add:

```env
PORT=3000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=mental_health_db

JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=1d
```
## 🚀 Run the Project

Start the server:

```bash
npm start
```

or

```bash
node server.js
```

Server runs at:

```text
http://localhost:3000
```
## 📖 API Documentation

Swagger UI:

http://localhost:3000/api-docs

Swagger JSON:

http://localhost:3000/swagger.json
## 📌 API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register a new user |
| POST | /api/auth/login | User login |

### User
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/user/profile | Get user profile |
| PUT | /api/user/profile | Update user profile |

### Mood
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/mood | Add mood log |
| GET | /api/mood | Get mood history |
| PUT | /api/mood/:id | Update mood |
| DELETE | /api/mood/:id | Disable mood |
| PUT | /api/mood/:id/restore | Restore mood |

### Journal
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/journal | Create journal |
| GET | /api/journal | Get journals |
| PUT | /api/journal/:id | Update journal |
| DELETE | /api/journal/:id | Delete journal |
| PUT | /api/journal/:id/restore | Restore disabled journal |

### Goals
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/goals | Create goal |
| GET | /api/goals | Get goals |
| PUT | /api/goals/:id | Update goal |
| DELETE | /api/goals/:id | Delete goal |
| PUT | /api/goals/:id/restore | Restore disabled goal |

### Dashboard
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/dashboard | Dashboard summary |

### Assessments
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/assessment/phq9 | Submit PHQ-9 assessment |
| POST | /api/assessment/gad7 | Submit GAD-7 assessment |
| GET | /api/assessment/questionnaire | Get questionnaire |
| POST | /api/assessment/questionnaire | Submit questionnaire |
| GET | /api/assessment/analysis | Get questionnaire analysis |
| GET | /api/assessment/history | check assessment history |

### Triggers
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/triggers | Add trigger |
| GET | /api/triggers | Get triggers |
| PUT | /api/triggers/:id | Update trigger |
| DELETE | /api/triggers/:id | Disable trigger |
| PUT | /api/triggers/:id/restore | Restore trigger |

### Trigger Analytics
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/triggers/analytics/summary | Summary |
| GET | /api/triggers/analytics/moods | Mood analytics |
| GET | /api/triggers/analytics/trigger-types | Trigger analytics |
| GET | /api/triggers/analytics/monthly | Monthly analytics |

### AI Insights
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/insights | Personalized insights |

### Reminders
| Method | Endpoint | Description 0|
|--------|----------|-------------|
| POST | /api/reminders | Add reminder |
| GET | /api/reminders | Get reminders |
| PUT | /api/reminders/:id | Update reminder |
| DELETE | /api/reminders/:id | Delete reminder |

### Emergency Contacts
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/emergency-contacts | Add contact |
| GET | /api/emergency-contacts | Get contacts |
| PUT | /api/emergency-contacts/:id | Update contact |
| DELETE | /api/emergency-contacts/:id | Delete contact |

### Quotes
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/quotes | Get all motivational quotes |
| GET | /api/quotes/random | Get a random motivational quote |
| GET | /api/quotes/category/:category | Get quotes by category |
### Mental Health

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/mental-health | Add mental health details |
| GET | /api/mental-health | Get mental health details |
| PUT | /api/mental-health | Update mental health details |
## 🧪 API Testing

All APIs were tested using **Postman**.

Authentication is handled using **JWT Bearer Token** for protected routes.
## 🚀 Future Enhancements

- Email Notifications
- Password Reset
- Role-Based Access Control (RBAC)
- AI Chatbot Integration
- Mobile App Integration