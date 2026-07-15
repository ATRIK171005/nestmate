# 🪺 NestMate — Roommate & Housing Matching Studio
**Premium, Glassmorphic Campus & Urban Roommate Finder Platform**

[![HTML5 & ES6+](https://img.shields.io/badge/Stack-HTML5%20%7C%20Vanilla%20ES6%2B%20%7C%20CSS3-6C5CE7?style=flat-square)](https://developer.mozilla.org/en-US/)
[![UI: Glassmorphism](https://img.shields.io/badge/UI-Glassmorphism%20%7C%20Dark%20Indigo-FD79A8?style=flat-square)]()
[![Persistence: localStorage](https://img.shields.io/badge/Storage-Client--Side%20localStorage-00B894?style=flat-square)]()
[![License: MIT](https://img.shields.io/badge/License-MIT-A29BFE?style=flat-square)](https://opensource.org/licenses/MIT)

**NestMate** is a state-of-the-art client-side web application designed to connect students, working professionals, and urban hosts searching for compatible roommates or available rooms/apartments. Built entirely with clean vanilla JavaScript, responsive CSS grid/flexbox, and modern glassmorphic aesthetics—requiring zero backend databases or server configurations to run locally or deploy to static hosts.

---

## ✨ Features & Architecture

### 1. 🔍 Multi-Dimensional Filter Engine
* **Real-Time Search & Query:** Search across listing titles, names, locations, and descriptions instantly without page reloads.
* **Granular Filters:**
  * **Location:** Filter by major hubs (`Kolkata`, `Bangalore`, `Delhi`, `Mumbai`, `Chennai`, `Hyderabad`, `Pune`).
  * **Listing Type:** Switch effortlessly between **`Hosting`** (has a room/apartment to share) and **`Looking`** (needs a room/roommate).
  * **Budget Tiers:** Filter by monthly rent (`Under ₹8,000`, `₹8,000 – ₹15,000`, `₹15,000 – ₹25,000`, `Above ₹25,000`).

### 2. 👥 Lifestyle & Compatibility Tagging
* **Custom Lifestyle Badges:** Every profile displays verified tag pills (`Non-Smoker`, `Early Bird`, `Pet Friendly`, `Student`, `Working Professional`, `Vegetarian`, `Gym Enthusiast`, `Night Owl`) to ensure lifestyle compatibility before reaching out.

### 3. 📝 Interactive Listing Creation & Management
* **Post Listing Modal:** Users can publish new room listings or roommate requests in under 60 seconds with validation checks, dynamic room type selection (`Single`, `Shared`, `Apartment`), and multi-select lifestyle tags.
* **Owner Management (`myListings`):** Automatically tracks user-generated listings via session cookies/storage, allowing creators to view detailed modals and delete outdated postings seamlessly.

### 4. 📞 Frictionless Communication & WhatsApp Integration
* **Direct Contact Modal:** Displays verified phone numbers and email addresses with one-click clipboard copy triggers (`navigator.clipboard.writeText`).
* **Instant WhatsApp Connect:** Generates deep-linked `wa.me/phone` URLs pre-filled with customized greeting messages specifying the exact listing of interest.

### 5. 💎 Rich Glassmorphism Design System
* **Deep Dark Indigo & Coral Palette:** `#0a0e1a` body background paired with `#6c5ce7` (Indigo) and `#fd79a8` (Coral) gradient accents.
* **Floating Background Orbs:** Subtle animated background radial glow filters (`blur(120px)`) that float continuously (`@keyframes float`).
* **Staggered Animations:** Smooth card entrance animations (`fadeInUp`) via modern `IntersectionObserver` scroll triggers.
* **Auto-Hiding Toast Notifications:** Clean non-blocking alerts (`Success`, `Error`, `Info`) sliding in from the top right.

---

## 🚀 Quickstart & Setup

Since NestMate is a 100% client-side application, it requires no Node.js compilation, database seeding, or API key configuration.

1. **Clone the repository:**
   ```bash
   git clone https://github.com/ATRIK171005/nestmate.git
   cd nestmate
   ```
2. **Launch a local HTTP server:**
   Using Python (built into most OS distributions):
   ```bash
   python -m http.server 8081
   ```
   Or using Node (`http-server`):
   ```bash
   npx http-server -p 8081
   ```
3. **Open in any modern web browser:**
   ```text
   http://localhost:8081/
   ```

---

## 💾 Data Schema & Seeding
On first load, if `window.localStorage` is empty, the application automatically seeds **8 diverse sample listings** representing Indian campus and metro city scenarios (`Kolkata`, `Bangalore`, `Delhi`, `Mumbai`) across various budgets and room types.

All data is stored under the JSON key `nestmate_listings`:
```json
{
  "id": 1721045000123,
  "type": "hosting",
  "name": "Arjun Mukherjee",
  "age": 22,
  "gender": "Male",
  "location": "Kolkata",
  "rent": 12000,
  "roomType": "Shared",
  "description": "Spacious 2BHK near Jadavpur University campus with high-speed Wi-Fi.",
  "phone": "+91 9876543210",
  "email": "arjun.m@example.com",
  "lifestyle": ["Student", "Non-Smoker", "Night Owl"],
  "postedDate": "2026-07-15T10:00:00.000Z",
  "avatar": "AM"
}
```

---

## 📁 Repository Structure
```text
nestmate/
├── index.html     # Core semantic HTML5 structure & modal templates (800+ lines)
├── style.css      # Complete design tokens, glassmorphism utilities & animations (800+ lines)
├── script.js      # Filter state, localStorage persistence & event controllers (500+ lines)
└── README.md      # Platform documentation
```

---

## 📄 License
Licensed under the **MIT License**. Built by **Atrik Samanta**.
