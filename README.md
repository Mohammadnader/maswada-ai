# 📝 Maswada AI (مسودة) | AI-Powered Workspace Assistant

A high-performance, production-ready Full-Stack note-taking and workspace productivity application integrated with ultra-low latency AI capabilities. Developed from scratch by **Mohammad Nader Abu Khoshreef**.

---

## 🚀 About The Project

**Maswada AI** is designed to revolutionize digital note-taking by leveraging state-of-the-art Large Language Models (LLMs) via Groq's LPU architecture to enhance writing workflows. The application features enterprise-grade security, strict request data validation, and built-in native internationalization—offering a seamless bilingual experience (English & Arabic) with dynamic responsive layouts.

---

## 🛠️ Tech Stack

### 🖥️ Backend Architecture
* **Runtime Environment:** Node.js + TypeScript
* **Framework:** Express.js (RESTful API Design)
* **Database:** SQLite managed via Sequelize ORM
* **Authentication & Security:** Clerk SDK (Secure JWT token verification & route protection)
* **Data Validation:** Zod (Strict request schema enforcement)
* **AI Integration:** Direct connection with **Groq Cloud API** utilizing the `llama-3.3-70b-versatile` model for lightning-fast text processing

### 🎨 Frontend Architecture
* **Framework:** React 19 (Latest Release) + TypeScript
* **Build Tool:** Vite (High-performance bundle optimization)
* **Routing:** React Router v7
* **Styling & UI:** Tailwind CSS v4 (Modern aesthetics, dynamic blur/glassmorphism cards, and fluid responsive design)
* **Internationalization (i18n):** `react-intl` featuring dynamic LTR/RTL layout switching and bidirectional text handling

---

## ✨ Core Features Implemented

* **🔐 Enterprise-Grade Authentication:** Full integration with Clerk API to authenticate users securely. Every database operation is tightly scoped to the specific authenticated `userId` to prevent unauthorized cross-user access.
* **📝 Full CRUD Lifecycle:** Comprehensive notes management system enforced by rigid Zod validators ensuring data integrity on every request.
* **🤖 Ultra-Fast AI Capabilities (Powered by Groq Cloud):**
  * **Intelligent Summarization (Summarize):** Condenses lengthy documents into actionable summaries instantly.
  * **Contextual Rewriting (Rewrite):** Refines text quality using 4 distinct writing modes (*shorter*, *clearer*, *formal*, *casual*).
  * **Smart Translation (Translate):** Real-time language detection and fluid translation between English and Arabic.
* **🌍 Native Bilingual Experience (i18n & RTL):** Architected a comprehensive bidirectional layout system that automatically handles LTR (English) and RTL (Arabic) view shifts without disrupting the user interface.

---

## 📐 Project Structure

```text
maswada-ai/
├── backend/           # Express.js API & database management (Runs on port 3001)
│   ├── src/
│   │   ├── config/    # Environment variable configurations
│   │   ├── db/        # Database setup and sync automation
│   │   ├── models/    # Sequelize schemas (Note Model)
│   │   ├── middlewares/ # Authentication & global error handlers
│   │   ├── routes/    # Protected REST API endpoints
│   │   ├── services/  # Core business logic (Notes, Groq Service)
│   │   └── validators/ # Zod request validation schemas
│   └── package.json
│
├── frontend/          # React 19 single-page application (Runs on port 5173)
│   ├── src/
│   │   ├── app/       # Layouts, pages, and React Router v7 mapping
│   │   ├── components/ # Reusable layout atoms & common UI building blocks
│   │   └── contexts/   # Global state management & Locale Context
│   └── package.json
└── README.md
📈 Engineering & Development Phases
The development cycle was executed step-by-step to meet industrial software engineering practices:

[x] Phase A: Backend foundation, TypeScript compiler configuration, and Sequelize SQLite setup.

[x] Phase B: Secure JWT token extraction and Clerk verification middleware construction.

[x] Phase C: Fully validated REST CRUD endpoints secured with Zod schemas.

[x] Phase D: Native Groq SDK integration implementing high-speed text summarization and translation using llama-3.3-70b-versatile.

[x] Phase E: React 19 boilerplate setup, Tailwind v4 initialization, and route guarding.

[x] Phase F: Global API client creation integrating client token generation for Axios/Fetch requests.

[x] Phase G: Bidirectional react-intl mapping providing absolute translation matching across the UI.

[x] Phase H: AI interaction polish, loading animation states, auto-save indicators, and multi-mode rewrite dropdowns.

💻 Local Setup & Installation
1️⃣ Setting Up the Backend Server
Bash
# Navigate to backend and install dependencies
cd backend
npm install

# Configure environment variables
cp .env.example .env  # Add your CLERK_SECRET_KEY and GROQ_API_KEY

# Initialize database and start the server
npm run db:sync       # Synchronizes SQLite DB schema
npm run dev           # Server runs locally at http://localhost:3001
2️⃣ Setting Up the Frontend UI
Bash
# Navigate to frontend and install dependencies
cd frontend
npm install

# Configure environment variables
cp .env.example .env  # Add your VITE_CLERK_PUBLISHABLE_KEY

# Start the development server
npm run dev           # Interface runs locally at http://localhost:5173
👤 Lead Developer
Name: Mohammad Nader Abu Khoshreef

Field: Software Engineering

GitHub Profile: @Mohammadnader

Licensed under the MIT License. Ready for production staging.