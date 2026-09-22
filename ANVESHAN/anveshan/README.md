# Anveshan — Advanced 3D B.Tech Learning Hub & Study OS

Anveshan is an advanced, high-performance web platform for engineering students designed to eliminate tab overload. Built with modern HTML5, CSS3, and ES6+ JavaScript, featuring WebGL 3D interactive graphics, multi-axis 3D tilt cards with holographic specular sheen, multi-page routing, and a complete client-side session and authentication system.

---

## 🌟 Key Features

### 1. Interactive 3D Visuals & Hover Effects
- **WebGL / Three.js 3D Constellation**: An interactive particle constellation and rotating geometric wireframe that reacts to mouse movement and clicks (with a zero-dependency procedural Canvas 3D fallback for 100% offline reliability).
- **Realistic 3D Tilt & Specular Glare**: Dynamic multi-axis CSS 3D perspectives (`rotateX`, `rotateY`, `scale3d`) combined with a mouse-following radial specular glare layer and border-beam glows.
- **Glassmorphism Design System**: Modern cyber-academic dark aesthetics with frosted panels (`backdrop-filter: blur(20px)`), gold (`#F2B705`) and teal (`#4CC9C0`) lighting, and custom scrollbars.

### 2. Multi-Page Architecture
- **`index.html` (Landing & Overview)**: Hero with 3D canvas backdrop, 3D depth cards, quick stats, curriculum preview, streak ring, and FAQ accordion.
- **`tracks.html` (Subject Tracks & Syllabus Checklists)**: 6 core engineering subjects (DSA, OS, DBMS, Computer Networks, Engineering Math, Machine Learning) broken down into 5 units each with interactive checkboxes. Automatically recalculates mastery percentage and syncs across sessions.
- **`resources.html` (Curated Resource Vault)**: Search bar with instant real-time keyword search, format filters (Video Courses, Lecture Notes, Practice Banks, Cheat Sheets, Standard Texts), and 1-click library bookmarking.
- **`dashboard.html` (Student Study Portal)**: Personalized portal featuring:
  - **3D Interactive Pomodoro Clock**: 25m focus / 5m break / 15m long rest with SVG circular countdown ring.
  - **Ambient Audio Synthesizer**: Web Audio API generated soft rain and white noise drones with zero external audio assets.
  - **Subject Progress Overview**: Real-time progress bars linked with unit checklists.
  - **Saved Library**: Quick access to bookmarked videos, notes, and sheets.
- **`login.html` (Authentication Center)**: 3D glassmorphic card with tabbed Sign In / Create Account forms, form validation, error messaging, and 1-Click Demo Login.

### 3. Session & Authentication Management (`js/auth.js`)
- Persistent client-side session stored in `localStorage`.
- **Pre-configured 1-Click Demo Student**:
  - **Name**: Aryan Sharma
  - **Email**: `aryan@anveshan.edu`
  - **Password**: `password123`
  - **Branch**: Computer Science & Engineering (3rd Year, Sem 6)
- Dynamic navigation bar: shows "Sign In" and "Get Started" when logged out; displays user avatar badge, first name, and dropdown menu (Dashboard, Tracks, Saved, Sign Out) when logged in.
- Floating toast notification system for instant feedback on user actions.

---

## 📂 Project Structure

```
ANVESHAN/
├── index.html          → Home page with 3D Hero stage & interactive canvas
├── tracks.html         → 6 core subjects with 30 unit checklists & progress sync
├── resources.html      → Curated resource vault with live search & filters
├── dashboard.html      → Personalized study portal with 3D Pomodoro clock
├── login.html          → 3D glassmorphic authentication & session center
├── css/
│   └── style.css       → Design tokens, 3D tilt, glare, glassmorphism, responsive
├── js/
│   ├── auth.js         → Session engine, demo account, bookmarks & toasts
│   ├── script.js       → 3D tilt effects, streak ring, FAQ accordion, previews
│   └── three-scene.js  → Three.js particle constellation & Canvas 3D fallback
└── README.md
```

---

## 🚀 How to Run Locally

1. **Directly in Browser**:
   - Double-click `index.html` to open it in any browser (Chrome, Edge, Firefox, Safari).
   - Everything runs client-side with no build tools or servers needed.

2. **Using Python (Recommended)**:
   ```bash
   python -m http.server 8000
   ```
   Open `http://127.0.0.1:8000` in your browser.

3. **Using VS Code Live Server**:
   - Right-click `index.html` → **Open with Live Server**.
