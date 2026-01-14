📊 CSV Analytics & Validation Tool

A full-stack internal analytics platform that allows users to upload CSV files, preprocess and validate data on the backend, store only valid records, and visualize meaningful insights on a React dashboard.

📂 Project Structure

The project consists of two main components:

🎨 Frontend → React.js + Vite

⚙️ Backend → Node.js + Express + MongoDB

✨ Features
⚙️ Backend Features

📁 CSV file upload API

🧹 Data preprocessing and cleaning

✅ Record validation before database insertion

❌ Invalid data rejection (only valid data stored)

📅 Safe date parsing (DD-MM-YYYY)

📊 Analytics generation with custom metrics

🔍 Filtering by category, status, and date validity

🎨 Frontend Features

📤 CSV upload interface

📋 Records displayed in tabular format

📊 Analytics summary cards

🔎 Filters (category, date = NA / VALID)

🌐 API integration using native fetch

📐 Custom Metrics

Inconsistency Rate
invalidRecords / totalRecords
→ Indicates overall data quality

Completion Efficiency
completedTasks / totalValidTasks
→ Measures task completion performance

These metrics help teams evaluate data reliability and operational efficiency.

🛠️ Tech Stack
🎨 Frontend

⚛️ React.js (18.x)
⚡ Vite
🔀 react-router-dom
🌐 Fetch API
⚙️ Backend
🟢 Node.js
🚀 Express.js
🗄️ MongoDB + Mongoose
📦 Multer (file upload)
📄 csv-parser
🧰 Tools
🧑‍💻 VS Code
🧪 Postman
🌱 Git & GitHub

🚀 Setup Instructions
⚙️ Backend Setup

cd backend
npm install
npm run dev

🎨 Frontend Setup

cd frontend
npm install
npm run dev


🔌 API Endpoints
📤 CSV Upload

POST /api/upload
Upload a CSV file for preprocessing and validation.

📋 Records Management

GET /api/records
Fetch all stored records.

Supported Query Parameters:

category → Filter by category

Example: /api/records?category=Backend

status → Filter by status

Example: /api/records?status=completed

search → Search by task name

Example: /api/records?search=API

date=NA → Records with missing/invalid date

date=VALID → Records with valid date

📝 Notes / Remarks

PATCH /api/records/:id/note
Add or update a note for a specific record.

📊 Analytics

GET /api/analytics/summary
Fetch analytics summary including:

Total records

Valid records

Invalid records

Inconsistency rate

Completion efficiency
🧠 Key Learnings

Real-world CSV ingestion handling
Backend preprocessing and validation pipelines
Fault-tolerant API design
Frontend–backend integration
Git and repository best practices

👨‍💻 Author

Amit Mankar
Backend-focused Full-Stack Developer
