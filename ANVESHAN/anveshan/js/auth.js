/* ============================================================
   Anveshan — Client-Side Authentication & Session Engine
   Multi-Page Navigation, Persistence, Toast Alerts & Bookmarks
   ============================================================ */

const AnveshanAuth = (function () {
  const STORAGE_KEYS = {
    SESSION: "anveshan_session",
    USERS: "anveshan_users",
    PROGRESS: "anveshan_progress",
    BOOKMARKS: "anveshan_bookmarks",
    STREAK: "anveshan_streak",
  };

  // Pre-configured Demo Student
  const DEMO_USER = {
    id: "user_demo_01",
    name: "Aryan Sharma",
    email: "aryan@anveshan.edu",
    password: "password123",
    branch: "Computer Science & Engineering",
    year: "3rd Year · Sem 6",
    college: "NIT Trichy",
    avatar: "AS",
    joinedDate: "2025-08-15",
  };

  // Seed default demo user and default progress if missing
  function seedDefaults() {
    let users = [];
    try {
      users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS)) || [];
    } catch (e) {
      users = [];
    }

    if (!users.some((u) => u.email === DEMO_USER.email)) {
      users.push(DEMO_USER);
      localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    }

    // Default progress for demo
    if (!localStorage.getItem(STORAGE_KEYS.PROGRESS)) {
      const initialProgress = {
        dsa: 65,
        os: 40,
        dbms: 80,
        cn: 30,
        maths: 50,
        ml: 25,
      };
      localStorage.setItem(STORAGE_KEYS.PROGRESS, JSON.stringify(initialProgress));
    }

    // Default bookmarks for demo
    if (!localStorage.getItem(STORAGE_KEYS.BOOKMARKS)) {
      const initialBookmarks = [
        {
          id: "res_leetcode150",
          title: "LeetCode — Top Interview 150",
          sub: "Structured curated coding practice for placements",
          kind: "practice",
          url: "https://leetcode.com/studyplan/top-interview-150/",
        },
        {
          id: "res_abdulbari_dsa",
          title: "Abdul Bari — DSA Playlist",
          sub: "Master core algorithms and data structures visually",
          kind: "video",
          url: "https://www.youtube.com/results?search_query=abdul+bari+data+structures",
        },
      ];
      localStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(initialBookmarks));
    }
  }
  seedDefaults();

  /* ---------------- AUTH API ---------------- */
  function getCurrentUser() {
    try {
      const session = localStorage.getItem(STORAGE_KEYS.SESSION);
      return session ? JSON.parse(session) : null;
    } catch (e) {
      return null;
    }
  }

  function isAuthenticated() {
    return getCurrentUser() !== null;
  }

  function login(email, password) {
    const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || "[]");
    const user = users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
    );

    if (user) {
      const sessionData = { ...user };
      delete sessionData.password;
      localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(sessionData));
      showToast(`Welcome back, ${user.name.split(" ")[0]}!`, "success");
      return { success: true, user: sessionData };
    }
    return { success: false, message: "Invalid email or password." };
  }

  function loginAsDemo() {
    const sessionData = { ...DEMO_USER };
    delete sessionData.password;
    localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(sessionData));
    showToast("Signed in as Demo Student: Aryan Sharma", "success");
    return { success: true, user: sessionData };
  }

  function register(userData) {
    const users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || "[]");
    const exists = users.some(
      (u) => u.email.toLowerCase() === userData.email.trim().toLowerCase()
    );

    if (exists) {
      return { success: false, message: "An account with this email already exists." };
    }

    const newUser = {
      id: "user_" + Date.now(),
      name: userData.name.trim(),
      email: userData.email.trim().toLowerCase(),
      password: userData.password,
      branch: userData.branch || "Computer Science",
      year: userData.year || "3rd Year",
      college: userData.college || "Engineering College",
      avatar: (userData.name.trim().charAt(0) || "U").toUpperCase(),
      joinedDate: new Date().toISOString().split("T")[0],
    };

    users.push(newUser);
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));

    // Automatically log them in
    const sessionData = { ...newUser };
    delete sessionData.password;
    localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(sessionData));
    showToast("Account created successfully! Welcome to Anveshan.", "success");
    return { success: true, user: sessionData };
  }

  function logout() {
    localStorage.removeItem(STORAGE_KEYS.SESSION);
    showToast("You have been signed out.", "info");
    setTimeout(() => {
      // If currently on dashboard, redirect to home
      if (window.location.pathname.endsWith("dashboard.html")) {
        window.location.href = "index.html";
      } else {
        renderNavAuth();
      }
    }, 400);
  }

  /* ---------------- BOOKMARKS API ---------------- */
  function getBookmarks() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.BOOKMARKS)) || [];
    } catch (e) {
      return [];
    }
  }

  function isBookmarked(resId) {
    const bookmarks = getBookmarks();
    return bookmarks.some((b) => b.id === resId);
  }

  function toggleBookmark(resource) {
    if (!isAuthenticated()) {
      showToast("Please sign in to save resources to your library.", "warning");
      setTimeout(() => {
        window.location.href = "login.html";
      }, 1200);
      return false;
    }

    let bookmarks = getBookmarks();
    const index = bookmarks.findIndex((b) => b.id === resource.id);

    if (index >= 0) {
      bookmarks.splice(index, 1);
      localStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(bookmarks));
      showToast(`Removed "${resource.title}" from saved library`, "info");
      return false;
    } else {
      bookmarks.push(resource);
      localStorage.setItem(STORAGE_KEYS.BOOKMARKS, JSON.stringify(bookmarks));
      showToast(`Saved "${resource.title}" to your library!`, "success");
      return true;
    }
  }

  /* ---------------- TOAST NOTIFICATION SYSTEM ---------------- */
  function showToast(message, type = "info") {
    let container = document.getElementById("toast-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "toast-container";
      document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;

    let icon = "ℹ️";
    if (type === "success") icon = "✅";
    if (type === "warning") icon = "⚠️";
    if (type === "danger") icon = "❌";

    toast.innerHTML = `
      <span class="toast-icon">${icon}</span>
      <span class="toast-msg">${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add("toast-out");
      setTimeout(() => {
        toast.remove();
      }, 260);
    }, 3200);
  }

  /* ---------------- NAVIGATION AUTH WIDGET ---------------- */
  function renderNavAuth() {
    const authWrap = document.getElementById("navAuth");
    if (!authWrap) return;

    const user = getCurrentUser();

    if (user) {
      const initial = user.avatar || user.name.charAt(0).toUpperCase();
      const firstName = user.name.split(" ")[0];

      authWrap.innerHTML = `
        <div class="user-menu-wrap" id="userMenuWrap">
          <button class="user-badge" id="userBadgeBtn" aria-expanded="false" aria-label="Open user menu">
            <div class="user-avatar">${initial}</div>
            <span>${firstName}</span>
            <span style="font-size: 0.75rem; color: var(--muted); margin-left:2px;">▾</span>
          </button>
          <div class="user-dropdown" id="userDropdown">
            <div class="dropdown-header">
              <div class="dropdown-name">${user.name}</div>
              <div class="dropdown-sub">${user.branch || "B.Tech Student"}</div>
            </div>
            <a href="dashboard.html" class="dropdown-link">📊 Study Dashboard</a>
            <a href="tracks.html" class="dropdown-link">📚 Subject Tracks</a>
            <a href="resources.html" class="dropdown-link">🔖 Saved Library</a>
            <button class="dropdown-link logout-link" id="navLogoutBtn">🚪 Sign Out</button>
          </div>
        </div>
      `;

      const badgeBtn = document.getElementById("userBadgeBtn");
      const dropdown = document.getElementById("userDropdown");
      const logoutBtn = document.getElementById("navLogoutBtn");

      if (badgeBtn && dropdown) {
        badgeBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          const isOpen = dropdown.classList.toggle("open");
          badgeBtn.setAttribute("aria-expanded", String(isOpen));
        });

        document.addEventListener("click", () => {
          dropdown.classList.remove("open");
          badgeBtn.setAttribute("aria-expanded", "false");
        });
      }

      if (logoutBtn) {
        logoutBtn.addEventListener("click", (e) => {
          e.preventDefault();
          logout();
        });
      }
    } else {
      authWrap.innerHTML = `
        <a href="login.html" class="btn btn-sm btn-ghost">Sign In</a>
        <a href="login.html?mode=signup" class="btn btn-sm btn-primary">Get Started</a>
      `;
    }
  }

  // Auto initialize nav auth
  document.addEventListener("DOMContentLoaded", () => {
    renderNavAuth();
  });

  return {
    getCurrentUser,
    isAuthenticated,
    login,
    loginAsDemo,
    register,
    logout,
    renderNavAuth,
    showToast,
    getBookmarks,
    isBookmarked,
    toggleBookmark,
    STORAGE_KEYS,
  };
})();

// Export globally
window.AnveshanAuth = AnveshanAuth;
