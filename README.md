# electronic-voting-machine
A secure cloud-based Electronic Voting Machine (EVM) web application with Admin, Officer, and Voter portals, featuring authentication, election management, secure voting, and real-time results.

# 🗳️ Electronic Voting Machine (EVM) Web Application

A secure, cloud-ready Electronic Voting Machine (EVM) web application built with **Next.js**, **TypeScript**, and **MongoDB**. The platform provides role-based access for **Admin**, **Election Officer**, and **Voter**, enabling secure election management, voter authentication, and digital voting with real-time result visualization.

---

## 🚀 Features

### 👨‍💼 Admin Portal
- Admin Authentication
- Create & Manage Elections
- Manage Candidates
- Manage Political Parties
- Approve/Reject Voters
- View Election Analytics
- Monitor Election Status
- Dashboard Overview

### 👮 Election Officer Portal
- Officer Authentication
- Verify Voter Identity
- Monitor Voting Activity
- Manage Election Process
- View Election Statistics

### 🗳️ Voter Portal
- Secure Registration
- Secure Login
- View Active Elections
- Cast Vote
- One Person, One Vote
- Vote Confirmation
- Voting History

### 📊 Results Dashboard
- Live Vote Counting
- Winner Declaration
- Vote Percentage
- Election Statistics
- Real-time Results

---

## 🔒 Security Features

- JWT Authentication
- Password Hashing (bcrypt)
- Role-Based Access Control
- Secure API Routes
- Input Validation
- Vote Integrity
- Protected Dashboards
- One Vote Per Voter

---

## 🛠️ Tech Stack

### Frontend
- Next.js
- React
- TypeScript
- Tailwind CSS

### Backend
- Next.js API Routes
- Node.js

### Database
- MongoDB
- Mongoose

### Authentication
- JWT
- bcrypt

---

## 📂 Project Structure

```
app/
│
├── admin/
├── officer/
├── voter/
├── api/
│
components/
│
models/
│
lib/
│
public/
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/YOUR_USERNAME/electronic-voting-machine.git

cd electronic-voting-machine
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env.local` file.

```env
MONGODB_URI=your_database_url

JWT_SECRET=your_secret_key

NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Run Development Server

```bash
npm run dev
```

Open:

```
http://localhost:3000
```

---

## 📸 Application Modules

- Home Page
- Admin Login
- Officer Login
- Voter Login
- Voter Registration
- Admin Dashboard
- Officer Dashboard
- Voter Dashboard
- Election Management
- Candidate Management
- Voting Machine Interface
- Result Dashboard

---

## 🌟 Future Improvements

- Face Verification
- Aadhaar Verification
- OTP Authentication
- Blockchain-based Vote Storage
- Email Notifications
- SMS Notifications
- AI Fraud Detection
- Multi-language Support
- Cloud Deployment (Azure / AWS)

---

## 📌 Learning Outcomes

- Full Stack Development
- Authentication & Authorization
- API Development
- MongoDB Integration
- Secure Voting Workflow
- Cloud-ready Application Design
- Role-Based Access Control
- Next.js App Router

---

## 👨‍💻 Author

**Ayush Kumar Singh**

Computer Engineering Student | Cloud & Full Stack Developer

GitHub: https://github.com/Ayush-codemen

LinkedIn: https://linkedin.com/in/ayush-kr-singh1

---

## ⭐ Support

If you found this project useful, please consider giving it a ⭐ on GitHub.
## ⚠️ Disclaimer

This project is developed for educational and demonstration purposes only. It is not intended to be used for official government elections. Real-world election systems require specialized hardware, legal compliance, independent security audits, and certified infrastructure.
