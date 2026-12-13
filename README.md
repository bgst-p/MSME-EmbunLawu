# Business Profile & Landing Page — Embun Lawu Refillable Drinking Water

A business profile landing page for **UMKM Depot Air Embun Lawu Solo** (an MSME refillable drinking water station), designed to expand digital marketing reach, showcase products and refill services, and make it easy for customers to connect directly with the store.

🌐 **Live Demo:** [embunlawu.netlify.app](https://embunlawu.netlify.app)

---

## Key Features

* **Business & Product Profile:** Detailed information on refillable drinking water services, hygiene standards, and Embun Lawu's product advantages.
* **Company Profile Video Integration:** Features a promotional profile video to build trust with prospective customers.
* **Location Navigation & Quick Contact:** Direct link to Google Maps for directions alongside a quick-order button via WhatsApp.
* **Responsive Design (Bootstrap 5):** Built with Bootstrap 5's grid system and components to ensure an optimal layout across both mobile and desktop devices.

## Tech Stack

* **Frontend Framework:** React
* **UI & Styling Framework:** Bootstrap 5, CSS3
* **Build Tool & Linter:** Vite, ESLint
* **Languages:** JavaScript (ES6+), HTML5
* **Deployment:** Netlify

## Project Structure

```text
├── public/              # Public static assets (favicon, images)
├── src/
│   ├── assets/          # Local images, icons, and media
│   ├── component/       # Modular UI components (Navbar, Footer, etc.)
│   ├── pages/           # Main pages and landing page sections
│   ├── App.css          # Component-specific styles for App
│   ├── App.jsx          # Root application component
│   ├── index.css        # Global stylesheet
│   └── main.jsx         # React entry point & Bootstrap 5 import setup
├── .gitignore           # Files and folders ignored by Git
├── eslint.config.js     # ESLint configuration
├── index.html           # Main HTML template
├── package.json         # Project dependencies and build scripts
└── vite.config.js       # Vite configuration
```

## Running Locally

This project is a static frontend application and **does not require any `.env` configuration**. To run it on your local machine:

1. **Clone the repository**
   ```bash
   git clone [https://github.com/your-username/your-repository.git](https://github.com/your-username/your-repository.git)
   cd your-repository
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   Open the local URL displayed in your terminal (typically `http://localhost:5173`).

4. **Build for production (optional)**
   ```bash
   npm run build
   ```
   The production-ready build files will be generated in the `dist/` directory.

## Project Context & Publication

This website was developed as part of an undergraduate internship (*Kerja Praktek*) project focused on digitalizing MSME promotional media, and was published in a community service journal article titled *"Digitalisasi Media Promosi UMKM Depot Air Embun Lawu melalui Pengembangan Website dan Video Profil"* (Digitalization of Promotional Media for MSME Depot Air Embun Lawu through Website and Profile Video Development).

---

**Developed by:** Bagas Satria Pambudi
