<div align="center">
  <h1>🚀 Digital Complaint & Feedback Portal</h1>
  <p><i>A full-stack modern web application for seamless grievance registration, real-time status tracking, and continuous feedback resolution.</i></p>
</div>

<br />

## 📖 Overview
The **Digital Complaint & Feedback Portal** is a robust, responsive, and secure platform built using the MERN stack (MongoDB, Express.js, React.js, Node.js). It is designed to empower students and campus members to voice their concerns efficiently while providing administrators with a powerful dashboard to manage, track, and resolve issues systematically.

Recently overhauled with a premium **dark-mode glassmorphic UI**, the portal provides an incredibly engaging user experience using dynamic CSS animations, vibrant gradients, and intuitive user flows.

---

## ✨ Key Features

### 🎓 For Students (Users)
- **Secure Authentication:** JWT-based login and registration to ensure user data privacy.
- **Complaint Registration:** Submit detailed complaints specifying categories (Academic, Infrastructure, Hostel, etc.), descriptions, and optional file attachments (images/PDFs).
- **Anonymous Submission:** Option to submit complaints anonymously to protect identity.
- **Real-Time Tracking:** A visual, animated status timeline indicating if a complaint is *Pending*, *In Progress*, *Resolved*, or *Rejected*.
- **Interactive Feedback System:** Submit ratings and comments on resolved issues or general campus facilities to help administration improve services.
- **Responsive Dashboard:** A personalized dashboard to view all historical complaints and their current resolutions.

### 🛡️ For Administrators
- **Admin Dashboard & Analytics:** High-level overview of total complaints, pending items, and resolution rates.
- **Complaint Management:** View full details of any complaint, download attachments, and update the status in real-time.
- **Direct Responses:** Provide official administrative responses to specific complaints for students to read.
- **Feedback Monitoring:** View all student feedback, ratings, and comments in a centralized table to identify areas for campus improvement.

---

## 🛠️ Technology Stack

### Frontend (Client-side)
- **React.js** (v18)
- **Vite** (Next-generation frontend tooling)
- **React Router DOM** (For seamless SPA navigation)
- **Custom CSS Design System:**
  - Glassmorphism & Frosted glass effects (`backdrop-filter`)
  - Vibrant Neon Gradients (Violet/Cyan & Pink/Orange)
  - CSS Keyframe Micro-animations & Shimmer effects
- **Axios** (For API requests)

### Backend (Server-side)
- **Node.js** & **Express.js**
- **MongoDB** & **Mongoose** (Database & ODM)
- **JSON Web Tokens (JWT)** (Stateless secure authentication)
- **Bcrypt.js** (Password hashing)
- **Multer** (For handling multipart/form-data file uploads locally)
- **Cors** & **Dotenv** (Middleware & Configuration)

---

## 📁 Project Structure

```text
Digital-Complaint-Feedback-Portal/
├── backend/                  # Express.js Server
│   ├── config/               # Database & Cloud configurations
│   ├── controllers/          # Request handlers (Auth, Complaints, Feedback)
│   ├── middleware/           # JWT Auth guard & Multer upload config
│   ├── models/               # Mongoose schemas (User, Complaint, Feedback)
│   ├── routes/               # API endpoint definitions
│   ├── uploads/              # Local storage for attachments
│   └── server.js             # Application entry point
│
├── frontend/                 # React.js Client
│   ├── public/               # Static assets & images
│   ├── src/
│   │   ├── components/       # Reusable UI (Navbar, Footer, Sidebars)
│   │   ├── layouts/          # Page wrappers (AdminLayout)
│   │   ├── pages/            # Core views (Auth, Home, Dashboards)
│   │   ├── routes/           # AppRoutes and ProtectedRoute logic
│   │   ├── services/         # Axios API configuration
│   │   ├── App.jsx           # Root React component
│   │   └── index.css         # Global Design System & Variables
│   └── vite.config.js        # Vite bundler configuration
│
└── README.md                 # Project documentation
```

---

## ⚙️ Local Setup & Installation

### Prerequisites
- [Node.js](https://nodejs.org/) (v16 or higher)
- [MongoDB](https://www.mongodb.com/) (Running locally on port 27017, or an Atlas URI)
- Git

### 1. Clone the repository
```bash
git clone git@github.com:adityakqumar/Digital_Complaint_-_Feedback_Portal.git
cd Digital_Complaint_-_Feedback_Portal
```

### 2. Backend Setup
```bash
cd backend
npm install
```
Create a `.env` file inside the `backend` folder and add the following variables:
```env
PORT=5001
MONGO_URI=mongodb://127.0.0.1:27017/digital_complaint
JWT_SECRET=your_super_secret_jwt_key
```
Start the backend server:
```bash
npm run dev
```

### 3. Frontend Setup
Open a new terminal window and navigate to the frontend folder:
```bash
cd frontend
npm install
```
Create a `.env.development` file inside the `frontend` folder:
```env
VITE_API_URL=http://localhost:5001/api
```
Start the frontend development server:
```bash
npm run dev
```
Visit `http://localhost:3000` in your browser.

---

## 🔌 API Endpoints Reference

### Authentication (`/api/auth`)
- `POST /register` - Register a new user
- `POST /login` - Authenticate user & receive JWT

### Complaints (`/api/complaints`, `/api/track`, `/api/details`)
- `POST /` - Submit a new complaint (with Multer file upload)
- `GET /user` - Fetch all complaints for the logged-in student
- `GET /:id` - Get specific complaint details by ID
- `GET /track/:id` - Track real-time status of a complaint

### Administrator (`/api/admin`)
- `GET /complaints` - Fetch all complaints globally
- `GET /complaints/stats` - Get aggregated status counts for the dashboard
- `GET /complaints/:id` - View a specific complaint
- `PUT /complaints/:id` - Update status and add an administrative response

### Feedback (`/api/feedback`)
- `POST /` - Submit new feedback and rating
- `GET /` - Fetch all feedback (Admin)

---

## 🎨 UI/UX Design Highlights
This project was meticulously designed to feel like a premium, state-of-the-art application:
- **Glassmorphism:** Navigation bars, sidebars, and data cards utilize frosted glass effects (`backdrop-filter`) floating above dark gradient backgrounds.
- **Micro-interactions:** Buttons feature subtle shimmer effects and scale animations on hover. Table rows and cards emit neon glows (`box-shadow`) upon interaction.
- **Typography:** Driven entirely by the `Inter` font family for high legibility and a modern aesthetic.

---

## 👨‍💻 Author
**Aditya Kumar**
- Role: Full-Stack Developer
- Email: 221FA04725@gmail.com
- GitHub: [@adityakqumar](https://github.com/adityakqumar)

---
*Feel free to star ⭐ this repository if you find it helpful!*
