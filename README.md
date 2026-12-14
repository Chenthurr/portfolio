# Chenthurr C K — AI / ML Engineer Portfolio

> Personal portfolio showcasing work in Artificial Intelligence, Machine Learning, Computer Vision, Data Engineering, and full-stack development.

## 🌐 Portfolio

**Live Portfolio:** https://chenthurrck-portfolio.netlify.app

## About

I am a B.Tech Artificial Intelligence & Data Science student focused on building practical intelligent systems. My interests include machine learning, computer vision, data engineering, and full-stack AI applications.

This portfolio presents selected projects, technical skills, professional experience, achievements, certifications, education, and resume information.

## Featured Work

- **[Real-Time Computer Vision Queue Management System](https://github.com/Chenthurr/Queue_Analysis_System)** — people detection, ROI analysis, tracking, and queue counting using YOLOv8 and OpenCV.
- **[Loan Approval Prediction](https://github.com/Chenthurr/loan-approval-prediction)** — an educational machine-learning pipeline covering preprocessing, feature engineering, model comparison, evaluation, and inference using synthetic data.
- **[AI Venture Analyst](https://github.com/Chenthurr/ai-venture-analyst)** — a full-stack startup analysis application with document retrieval, cited AI analysis, financial metrics, and valuation methods.
- **[HEFIN](https://github.com/Chenthurr/HEFIN)** — an evidence-grounded assistant prototype with specialist routing, RAG, citations, and a document vault.
- **[PyDebugger](https://github.com/Chenthurr/pydebugger)** — a CLI-based Python debugging utility for runtime error detection, classification, and logging.
- **[Sales Dashboard](https://github.com/Chenthurr/sales-dashboard)** — an interactive Streamlit dashboard for sales and profitability analysis.
- **[Redis Student Management](https://github.com/Chenthurr/redis-student-management)** — a FastAPI CRUD application using MySQL persistence and Redis caching.

## Experience

- **Data Science Intern — GrowYourSkills** | Jun 2025 — Jul 2025
- **Core Python Trainee — VEI Technologies** | Jan 2026 — Feb 2026

## Tech Stack

**Languages:** Python, Java, SQL  
**AI / ML:** Scikit-learn, TensorFlow, OpenCV, YOLOv8, Pandas, NumPy  
**Web Development:** React.js, FastAPI, HTML, CSS, JavaScript, MongoDB  
**Tools & Visualization:** Git, GitHub, Power BI, Matplotlib

## Run Locally

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
git clone https://github.com/Chenthurr/portfolio.git
cd portfolio
npm install
```

### Development

```bash
npm run dev
```

The development server will print a local URL in the terminal.

### Production build

```bash
npm run build
npm run preview
```

## Portfolio Features

- Responsive React + Vite portfolio
- Dedicated sections for projects, skills, experience, achievements, certifications, resume, and contact
- Project filtering and detailed project views
- Interactive navigation and custom cursor
- Browser-based admin interface for editing portfolio content
- LocalStorage-based persistence for edits in the current browser
- Tailwind CSS styling
- Netlify deployment configuration

### Admin and persistence note

The admin interface stores its content changes in the browser's `localStorage`. This is **client-side persistence**, not a shared database or secure multi-user CMS. Changes made in one browser are not automatically synchronized to other visitors or devices, and localStorage must not be treated as an authorization or security boundary. Do not store secrets or sensitive information there.

## Project Structure

```text
portfolio/
├── public/
│   └── assets/
├── src/
│   ├── components/
│   ├── data/
│   ├── hooks/
│   ├── pages/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── netlify.toml
├── package.json
└── vite.config.js
```

## License

This repository contains my personal portfolio and project presentation. Please do not reproduce the portfolio design, personal information, or content as your own.
