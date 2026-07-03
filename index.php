<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>LifeSync - Personal Routine & Reminder Management System</title>
  <!-- SEO Meta Tags -->
  <meta name="description" content="Organize your daily routine, manage reminders, and track your habits with LifeSync. A premium, minimal routine planner.">
  <meta name="keywords" content="routine, reminders, habits, medicine tracker, gym schedule, productivity, calendar, reports">
  <!-- Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
  <!-- CSS Stylesheet -->
  <link rel="stylesheet" href="style.css">
  <!-- PWA Manifest -->
  <link rel="manifest" href="manifest.json">
  <meta name="theme-color" content="#4F46E5">
</head>
<body>

  <!-- Main Device / Web Wrapper -->
  <div id="device-wrapper">
    <div id="device-bezel">
      <div id="device-screen">

        <!-- 1. SPLASH SCREEN -->
        <div id="screen-splash" class="screen active">
          <div class="splash-content">
            <div class="logo-container">
              <div class="logo-icon-pulse">
                <svg viewBox="0 0 24 24" width="64" height="64" class="pulse-logo">
                  <path fill="none" stroke="url(#logo-grad)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 16c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6zm1-9h-2v4H8v2h5v-6z"/>
                  <defs>
                    <linearGradient id="logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stop-color="#4F46E5" />
                      <stop offset="100%" stop-color="#7C3AED" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <h1 class="splash-title">LifeSync</h1>
              <p class="splash-tagline">Plan your day. Never miss what matters.</p>
            </div>
            
            <div class="splash-illustration">
              <!-- Inline SVG Modern Minimal Clock / Calendar Illustration -->
              <svg viewBox="0 0 200 200" width="180" height="180">
                <circle cx="100" cy="100" r="80" fill="none" stroke="#F6F8FC" stroke-width="8" class="ill-circle-bg"/>
                <circle cx="100" cy="100" r="80" fill="none" stroke="url(#ill-grad)" stroke-width="8" stroke-dasharray="502" stroke-dashoffset="150" stroke-linecap="round" class="ill-circle-fg"/>
                <!-- Clock Hands -->
                <line x1="100" y1="100" x2="100" y2="50" stroke="#4F46E5" stroke-width="6" stroke-linecap="round" class="ill-hand-hour"/>
                <line x1="100" y1="100" x2="140" y2="100" stroke="#7C3AED" stroke-width="4" stroke-linecap="round" class="ill-hand-minute"/>
                <circle cx="100" cy="100" r="8" fill="#1F2937"/>
                <!-- Success indicator check -->
                <circle cx="150" cy="50" r="18" fill="#22C55E" class="ill-check-bg"/>
                <path d="M144 50 l4 4 l8 -8" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none" class="ill-check-mark"/>
                <defs>
                  <linearGradient id="ill-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#4F46E5" />
                    <stop offset="100%" stop-color="#7C3AED" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            <div class="splash-actions">
              <button id="btn-get-started" class="btn btn-primary ripple">Get Started</button>
              <button id="btn-splash-login" class="btn btn-secondary ripple">I already have an account</button>
            </div>
          </div>
        </div>

        <!-- 2. LOGIN / REGISTRATION SCREEN (Simple Mock for Premium Flow) -->
        <div id="screen-auth" class="screen">
          <div class="auth-header">
            <button id="btn-back-auth" class="btn-icon-back">
              <svg viewBox="0 0 24 24" width="24" height="24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M19 12H5m7-7l-7 7 7 7"/></svg>
            </button>
            <h2 id="auth-title">Welcome to LifeSync</h2>
          </div>
          <div class="auth-body">
            <p id="auth-subtitle">Create an account or login to sync your reminders across devices.</p>
            
            <form id="form-auth" onsubmit="return false;">
              <div class="form-group">
                <label for="auth-name">Your Full Name</label>
                <input type="text" id="auth-name" class="form-input" placeholder="e.g. John Doe" required>
              </div>
              
              <div class="form-group">
                <label for="auth-email">Email Address</label>
                <input type="email" id="auth-email" class="form-input" placeholder="name@domain.com" required>
              </div>
              
              <div class="form-group">
                <label for="auth-password">Password</label>
                <input type="password" id="auth-password" class="form-input" placeholder="••••••••" required>
              </div>
              
              <button type="submit" id="btn-auth-submit" class="btn btn-primary ripple">Sign Up</button>
            </form>
            
            <div class="auth-toggle">
              <span id="auth-toggle-text">Already have an account? </span>
              <a href="#" id="auth-toggle-link">Login</a>
            </div>
          </div>
        </div>

        <!-- 3. USER TYPE SELECTION SCREEN -->
        <div id="screen-onboarding" class="screen">
          <div class="onboarding-header">
            <h2>Who are you?</h2>
            <p>We'll customize your categories and pre-populate setup tasks for your routine.</p>
          </div>
          <div class="onboarding-body">
            <div class="user-types-grid">
              
              <div class="user-type-card ripple" data-type="senior">
                <div class="user-type-icon">👴</div>
                <div class="user-type-info">
                  <h3>Senior Citizen</h3>
                  <p>Medicines, checkups, health alerts</p>
                </div>
              </div>

              <div class="user-type-card ripple" data-type="student">
                <div class="user-type-icon">🎓</div>
                <div class="user-type-info">
                  <h3>Student</h3>
                  <p>Classes, study planner, assignments</p>
                </div>
              </div>

              <div class="user-type-card ripple" data-type="professional">
                <div class="user-type-icon">💼</div>
                <div class="user-type-info">
                  <h3>Working Professional</h3>
                  <p>Meetings, follow-ups, bill payments</p>
                </div>
              </div>

              <div class="user-type-card ripple" data-type="bodybuilder">
                <div class="user-type-icon">💪</div>
                <div class="user-type-info">
                  <h3>Fitness Enthusiast</h3>
                  <p>Workouts, diet shakes, hydration</p>
                </div>
              </div>

              <div class="user-type-card ripple" data-type="homemaker">
                <div class="user-type-icon">🏠</div>
                <div class="user-type-info">
                  <h3>Homemaker</h3>
                  <p>Cooking, utilities, groceries</p>
                </div>
              </div>

              <div class="user-type-card active ripple" data-type="general">
                <div class="user-type-icon">🧭</div>
                <div class="user-type-info">
                  <h3>General User</h3>
                  <p>Daily routines, work & personal tasks</p>
                </div>
              </div>

            </div>
            
            <button id="btn-onboarding-next" class="btn btn-primary ripple">Continue</button>
          </div>
        </div>

        <!-- 4. APP SHELL (Main Screens with App Header + Bottom Nav) -->
        <div id="app-shell" class="screen">
          
          <!-- App Header -->
          <header class="app-header">
            <div class="header-user-info">
              <span class="greeting" id="lbl-greeting">Good Morning</span>
              <h2 class="user-name" id="lbl-user-name">Guest</h2>
            </div>
            <div class="header-actions">
              <button id="btn-search-toggle" class="header-action-btn" aria-label="Search">
                <svg viewBox="0 0 24 24" width="22" height="22"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
              </button>
              <button id="btn-notification-history-toggle" class="header-action-btn" aria-label="Notifications">
                <svg viewBox="0 0 24 24" width="22" height="22"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>
                <span id="badge-notifications" class="badge">0</span>
              </button>
            </div>
          </header>

          <!-- Search Bar Drawer (Expands below header) -->
          <div id="search-drawer" class="search-drawer">
            <div class="search-input-wrapper">
              <svg viewBox="0 0 24 24" width="18" height="18" class="search-icon"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
              <input type="text" id="search-input" placeholder="Search tasks, categories, priority...">
              <button id="btn-search-clear" class="btn-clear-search">&times;</button>
            </div>
          </div>

          <!-- Main Scrollable Views Content -->
          <main class="app-content">
            
            <!-- VIEW A: HOME DASHBOARD -->
            <section id="view-dashboard" class="app-view active">
              <!-- Today's Date Info & Circular Progress -->
              <div class="dashboard-progress-card">
                <div class="progress-details">
                  <span id="dashboard-date" class="date-label">Thursday, July 2</span>
                  <h3>Today's Progress</h3>
                  <p class="progress-sub" id="dashboard-progress-sub">0 of 0 tasks completed</p>
                </div>
                <div class="progress-wheel-container">
                  <svg viewBox="0 0 100 100" width="84" height="84">
                    <circle cx="50" cy="50" r="40" class="wheel-track" stroke-width="8"></circle>
                    <circle cx="50" cy="50" r="40" class="wheel-fill" stroke-width="8" stroke-dasharray="251.2" stroke-dashoffset="251.2" stroke-linecap="round" id="dashboard-progress-wheel"></circle>
                  </svg>
                  <span class="progress-percentage" id="dashboard-progress-pct">0%</span>
                </div>
              </div>

              <!-- Quick Statistics Badges -->
              <div class="quick-stats-row">
                <div class="stat-badge stat-pending ripple-sm" data-tab-filter="active">
                  <span class="stat-count" id="stat-count-pending">0</span>
                  <span class="stat-title">Pending</span>
                </div>
                <div class="stat-badge stat-completed ripple-sm" data-tab-filter="completed">
                  <span class="stat-count" id="stat-count-completed">0</span>
                  <span class="stat-title">Completed</span>
                </div>
                <div class="stat-badge stat-missed ripple-sm" data-tab-filter="missed">
                  <span class="stat-count" id="stat-count-missed">0</span>
                  <span class="stat-title">Missed</span>
                </div>
              </div>

              <!-- Categories Slider (Quick Filter) -->
              <div class="section-header">
                <h3>Quick Categories</h3>
              </div>
              <div class="categories-carousel-container">
                <div class="categories-carousel" id="dashboard-categories-list">
                  <!-- Generated dynamically in JS -->
                </div>
              </div>

              <!-- Today's Schedule -->
              <div class="section-header">
                <h3>Today's Schedule</h3>
                <span class="current-time" id="dashboard-time">01:30 PM</span>
              </div>

              <div class="schedule-list" id="dashboard-schedule-list">
                <!-- Task items generated here -->
                <div class="empty-state">
                  <div class="empty-state-icon">📝</div>
                  <h4>No tasks for today</h4>
                  <p>Tap the + button to create a new reminder and start building your routine.</p>
                </div>
              </div>
            </section>

            <!-- VIEW B: CALENDAR SCREEN -->
            <section id="view-calendar" class="app-view">
              <div class="calendar-card">
                <!-- Month Selector -->
                <div class="calendar-header-row">
                  <h3 id="calendar-month-year">July 2026</h3>
                  <div class="calendar-controls">
                    <button id="btn-cal-prev" class="cal-nav-btn">&lt;</button>
                    <button id="btn-cal-next" class="cal-nav-btn">&gt;</button>
                  </div>
                </div>
                <!-- Weekdays Header -->
                <div class="calendar-weekdays">
                  <div>Su</div><div>Mo</div><div>Tu</div><div>We</div><div>Th</div><div>Fr</div><div>Sa</div>
                </div>
                <!-- Month Grid Cells -->
                <div class="calendar-days" id="calendar-days-grid">
                  <!-- Generated in JS -->
                </div>
              </div>

              <div class="section-header select-day-header">
                <h3 id="calendar-selected-date-title">Selected Date Schedule</h3>
              </div>
              <div class="schedule-list" id="calendar-day-schedule-list">
                <!-- Selected day tasks list -->
              </div>
            </section>

            <!-- VIEW C: TASKS LIST SCREEN -->
            <section id="view-tasks" class="app-view">
              <!-- Task Tabs -->
              <div class="tasks-tab-bar">
                <button class="task-tab active" data-tab="active">Active</button>
                <button class="task-tab" data-tab="completed">Completed</button>
                <button class="task-tab" data-tab="missed">Missed</button>
              </div>

              <div class="tasks-filter-bar">
                <div class="filter-dropdown">
                  <label for="filter-category">Category</label>
                  <select id="filter-category" class="filter-select">
                    <option value="all">All</option>
                  </select>
                </div>
                <div class="filter-dropdown">
                  <label for="filter-priority">Priority</label>
                  <select id="filter-priority" class="filter-select">
                    <option value="all">All</option>
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
                </div>
              </div>

              <div class="schedule-list swipeable-tasks" id="tasks-list-container">
                <!-- Tasks will appear here -->
              </div>
            </section>

            <!-- VIEW D: REPORTS & METRICS -->
            <section id="view-reports" class="app-view">
              <div class="reports-header-row">
                <h3>Analytical Reports</h3>
                <div class="report-range-selector">
                  <button class="range-btn active" data-range="daily">Today</button>
                  <button class="range-btn" data-range="weekly">Weekly</button>
                  <button class="range-btn" data-range="monthly">Monthly</button>
                </div>
              </div>

              <!-- Report Performance Summary Card -->
              <div class="reports-summary-card">
                <div class="summary-metric">
                  <span class="summary-metric-val" id="rep-completion-rate">0%</span>
                  <span class="summary-metric-lbl">Completion Rate</span>
                </div>
                <div class="summary-divider"></div>
                <div class="summary-metric">
                  <span class="summary-metric-val" id="rep-completed-count">0</span>
                  <span class="summary-metric-lbl">Tasks Done</span>
                </div>
                <div class="summary-divider"></div>
                <div class="summary-metric text-danger">
                  <span class="summary-metric-val" id="rep-missed-count">0</span>
                  <span class="summary-metric-lbl">Missed Tasks</span>
                </div>
              </div>

              <!-- Interactive Charts Container -->
              <div class="chart-section">
                <h4>Routine Distribution</h4>
                <div class="chart-box" id="chart-container-distribution">
                  <!-- SVG Pie/Donut Chart will render here -->
                  <svg viewBox="0 0 100 100" class="donut-chart" id="svg-donut-chart">
                    <circle cx="50" cy="50" r="36" fill="transparent" stroke="#E2E8F0" stroke-width="12"></circle>
                    <!-- Filled dynamically -->
                  </svg>
                  <div class="chart-legend" id="donut-chart-legend">
                    <!-- Legend generated dynamically -->
                  </div>
                </div>
              </div>

              <div class="chart-section">
                <h4 id="bar-chart-title">Activity Levels</h4>
                <div class="chart-box" id="chart-container-activity">
                  <!-- SVG Bar Chart renders here -->
                  <div class="bar-chart-wrapper" id="bar-chart-bars">
                    <!-- Generated dynamically -->
                  </div>
                </div>
              </div>
            </section>

            <!-- VIEW E: PROFILE -->
            <section id="view-profile" class="app-view">
              <div class="profile-card">
                <div class="profile-avatar-container">
                  <div class="profile-avatar" id="profile-avatar-display">JD</div>
                  <button class="btn-avatar-edit" id="btn-edit-avatar">
                    <svg viewBox="0 0 24 24" width="14" height="14"><path fill="currentColor" d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></svg>
                  </button>
                  <input type="file" id="profile-avatar-input" accept="image/*" style="display: none;">
                </div>
                <h3 id="profile-name-display">John Doe</h3>
                <p id="profile-email-display">john.doe@lifesync.com</p>
                <div class="profile-user-badge" id="profile-badge-display">General User</div>
              </div>

              <!-- Profile Options List -->
              <div class="settings-list">
                
                <div class="setting-item ripple-sm" id="prof-btn-usertype">
                  <div class="setting-item-icon">🧭</div>
                  <div class="setting-item-text">
                    <h4>Switch User Type Profile</h4>
                    <p>Change your categories customization</p>
                  </div>
                  <div class="setting-item-arrow">&gt;</div>
                </div>

                <div class="setting-item ripple-sm" id="prof-btn-notifications">
                  <div class="setting-item-icon">🔔</div>
                  <div class="setting-item-text">
                    <h4>Notification Log</h4>
                    <p>View past reminder alert history</p>
                  </div>
                  <div class="setting-item-arrow">&gt;</div>
                </div>

                <div class="setting-item ripple-sm" id="prof-btn-completed">
                  <div class="setting-item-icon">✅</div>
                  <div class="setting-item-text">
                    <h4>Completed Reminders</h4>
                    <p>Archive of all checked routines</p>
                  </div>
                  <div class="setting-item-arrow">&gt;</div>
                </div>

                <div class="setting-item ripple-sm" id="prof-btn-missed">
                  <div class="setting-item-icon">⚠️</div>
                  <div class="setting-item-text">
                    <h4>Missed Routines</h4>
                    <p>History of unchecked routine alarms</p>
                  </div>
                  <div class="setting-item-arrow">&gt;</div>
                </div>

                <div class="setting-item ripple-sm" id="prof-btn-settings">
                  <div class="setting-item-icon">⚙️</div>
                  <div class="setting-item-text">
                    <h4>Settings &amp; Preferences</h4>
                    <p>Adjust dark theme, volume, and backup data</p>
                  </div>
                  <div class="setting-item-arrow">&gt;</div>
                </div>

                <div class="setting-item ripple-sm text-danger" id="prof-btn-logout">
                  <div class="setting-item-icon">🚪</div>
                  <div class="setting-item-text">
                    <h4>Logout</h4>
                    <p>Sign out of the profile session</p>
                  </div>
                  <div class="setting-item-arrow">&gt;</div>
                </div>

              </div>
            </section>

            <!-- VIEW F: SETTINGS -->
            <section id="view-settings" class="app-view">
              <div class="history-header">
                <button id="btn-back-settings" class="btn-icon-back">
                  <svg viewBox="0 0 24 24" width="24" height="24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M19 12H5m7-7l-7 7 7 7"/></svg>
                </button>
                <h3>Preferences</h3>
              </div>
              <div class="settings-list">
                
                <div class="setting-item">
                  <div class="setting-item-icon">🌓</div>
                  <div class="setting-item-text">
                    <h4>Dark Mode</h4>
                    <p>Optimize visuals for night time</p>
                  </div>
                  <label class="toggle-switch">
                    <input type="checkbox" id="set-theme-toggle">
                    <span class="toggle-slider"></span>
                  </label>
                </div>

                <div class="setting-item">
                  <div class="setting-item-icon">🎵</div>
                  <div class="setting-item-text">
                    <h4>Notification Sound</h4>
                    <p>Choose your routine alarm sound</p>
                  </div>
                  <select id="set-sound-select" class="form-input-short">
                    <option value="synth1">Chime Chords</option>
                    <option value="synth2">Ambient Pulse</option>
                    <option value="synth3">Digital Bell</option>
                  </select>
                  <button id="btn-sound-test" class="btn-play-test">
                    <svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M8 5v14l11-7z"/></svg>
                  </button>
                </div>

                <div class="setting-item">
                  <div class="setting-item-icon">🔊</div>
                  <div class="setting-item-text">
                    <h4>Sound Volume</h4>
                    <p>Adjust chime synthesis output level</p>
                  </div>
                  <input type="range" id="set-volume" min="0" max="100" value="80" class="vol-slider">
                </div>

                <div class="setting-item">
                  <div class="setting-item-icon">📳</div>
                  <div class="setting-item-text">
                    <h4>Haptic Vibration</h4>
                    <p>Vibrate device on alarms (if supported)</p>
                  </div>
                  <label class="toggle-switch">
                    <input type="checkbox" id="set-vibrate" checked>
                    <span class="toggle-slider"></span>
                  </label>
                </div>

                <div class="setting-item">
                  <div class="setting-item-icon">🔤</div>
                  <div class="setting-item-text">
                    <h4>Font Size Scale</h4>
                    <p>Adjust display font size</p>
                  </div>
                  <select id="set-fontsize" class="form-input-short">
                    <option value="small">Small</option>
                    <option value="medium" selected>Default</option>
                    <option value="large">Large</option>
                  </select>
                </div>

                <div class="setting-item">
                  <div class="setting-item-icon">🌐</div>
                  <div class="setting-item-text">
                    <h4>Language</h4>
                    <p>Choose application localization</p>
                  </div>
                  <select id="set-lang" class="form-input-short">
                    <option value="en">English</option>
                    <option value="es">Español</option>
                    <option value="fr">Français</option>
                  </select>
                </div>

              </div>

              <div class="section-header">
                <h3>Data Backup &amp; Recovery</h3>
              </div>
              <div class="settings-list">
                
                <div class="setting-item ripple-sm" id="btn-backup-data">
                  <div class="setting-item-icon">📥</div>
                  <div class="setting-item-text">
                    <h4>Export Backup</h4>
                    <p>Download your routine profile &amp; data as JSON</p>
                  </div>
                </div>

                <div class="setting-item ripple-sm" id="btn-restore-trigger">
                  <div class="setting-item-icon">📤</div>
                  <div class="setting-item-text">
                    <h4>Import Backup</h4>
                    <p>Load your routines from a backup JSON file</p>
                  </div>
                  <input type="file" id="file-restore-input" accept=".json" style="display: none;">
                </div>

              </div>

              <div class="settings-footer">
                <p>LifeSync v1.0.0 (Offline Mode)</p>
                <p class="about-link" id="btn-about-app">About LifeSync &amp; Support</p>
              </div>
            </section>

            <!-- VIEW G: LOGS / HISTORY SCREEN -->
            <section id="view-history" class="app-view">
              <div class="history-header">
                <button id="btn-back-history" class="btn-icon-back">
                  <svg viewBox="0 0 24 24" width="24" height="24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M19 12H5m7-7l-7 7 7 7"/></svg>
                </button>
                <h3 id="history-title">Notification Log</h3>
              </div>
              <div class="history-list" id="history-logs-container">
                <!-- Notifications history items generate here -->
              </div>
            </section>

            <!-- VIEW H: ABOUT & HELP SCREEN -->
            <section id="view-about" class="app-view">
              <div class="history-header">
                <button id="btn-back-about" class="btn-icon-back">
                  <svg viewBox="0 0 24 24" width="24" height="24"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="M19 12H5m7-7l-7 7 7 7"/></svg>
                </button>
                <h3>About LifeSync</h3>
              </div>
              <div class="about-content">
                <div class="about-logo">⚙️</div>
                <h4>LifeSync Routine Manager</h4>
                <p class="about-version">Version 1.0.0 (Production-Ready)</p>
                <p class="about-desc">LifeSync is a professional, high-fidelity daily planner designed to ensure you never miss critical activities. Designed with accessibility and elegant minimalist aesthetics in mind.</p>
                <div class="about-features-list">
                  <h5>Core Capabilities:</h5>
                  <ul>
                    <li>Dynamic local databases with JSON configuration storage.</li>
                    <li>Premium light &amp; dark themes with custom styling tokens.</li>
                    <li>Audio Synthesizer-driven notification system running in background loops.</li>
                    <li>User profiling (Elderly, Fitness, Students, Professionals).</li>
                    <li>Fully client-side, zero analytics, private-by-default structure.</li>
                  </ul>
                </div>
                <p class="about-copyright">&copy; 2026 LifeSync Corp. All rights reserved.</p>
              </div>
            </section>

          </main>

          <!-- Bottom Navigation Bar -->
          <footer class="app-nav">
            <button class="nav-item active" data-view="view-dashboard">
              <svg class="nav-icon" viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>
              <span>Home</span>
            </button>
            <button class="nav-item" data-view="view-calendar">
              <svg class="nav-icon" viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/></svg>
              <span>Calendar</span>
            </button>
            
            <!-- Float Action Button -->
            <button class="nav-fab" id="btn-fab-add" aria-label="Add Reminder">
              <svg viewBox="0 0 24 24" width="28" height="28"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" d="M12 5v14M5 12h14"/></svg>
            </button>
            
            <button class="nav-item" data-view="view-tasks">
              <svg class="nav-icon" viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10H7v-2h10v2zm0-4H7V7h10v2zm0 8H7v-2h10v2z"/></svg>
              <span>Tasks</span>
            </button>
            <button class="nav-item" id="btn-nav-profile" data-view="view-profile">
              <svg class="nav-icon" viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
              <span>Profile</span>
            </button>
          </footer>

        </div>

        <!-- 5. DIALOG MODAL: ADD / EDIT REMINDER -->
        <dialog id="dialog-task" class="modal-dialog">
          <form id="form-task" method="dialog" class="modal-content">
            <div class="modal-header">
              <h3 id="modal-task-title">Create Reminder</h3>
              <button type="button" id="btn-task-close" class="modal-close-btn">&times;</button>
            </div>
            
            <div class="modal-body">
              <input type="hidden" id="task-id">
              
              <div class="form-group">
                <label for="task-name">Task Name *</label>
                <input type="text" id="task-name" class="form-input" placeholder="e.g. Taking Medicine" required>
              </div>

              <div class="form-group">
                <label for="task-desc">Description</label>
                <textarea id="task-desc" class="form-input" placeholder="Short description or instructions..." rows="2"></textarea>
              </div>

              <div class="form-group" style="display: none;">
                <label for="task-category">Category</label>
                <select id="task-category" class="form-input" required>
                  <!-- Hydrated in JS -->
                </select>
              </div>
              <div class="form-group">
                <label for="task-priority">Priority</label>
                <select id="task-priority" class="form-input">
                  <option value="low">🟢 Low</option>
                  <option value="medium" selected>🟡 Medium</option>
                  <option value="high">🔴 High</option>
                </select>
              </div>

              <div class="form-row-grid">
                <div class="form-group">
                  <label for="task-date">Date *</label>
                  <input type="date" id="task-date" class="form-input" required>
                </div>
                <div class="form-group">
                  <label for="task-time">Time *</label>
                  <input type="time" id="task-time" class="form-input" required>
                </div>
              </div>

              <div class="form-group">
                <label for="task-duration">Duration</label>
                <select id="task-duration" class="form-input">
                  <option value="0">None</option>
                  <option value="5">5 Mins</option>
                  <option value="15">15 Mins</option>
                  <option value="30" selected>30 Mins</option>
                  <option value="60">1 Hour</option>
                  <option value="120">2 Hours</option>
                </select>
              </div>
              <div class="form-group" style="display: none;">
                <label for="task-repeat">Repeat Schedule</label>
                <select id="task-repeat" class="form-input">
                  <option value="none">Once</option>
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                </select>
              </div>

              <div class="form-row-grid">
                <div class="form-group">
                  <label for="task-sound">Alert Sound</label>
                  <select id="task-sound" class="form-input">
                    <option value="synth1">Chime Chords</option>
                    <option value="synth2">Ambient Pulse</option>
                    <option value="synth3">Digital Bell</option>
                  </select>
                </div>
                <div class="form-group">
                  <label for="task-vibrate">Vibrate</label>
                  <select id="task-vibrate-option" class="form-input">
                    <option value="yes">Yes</option>
                    <option value="no">No</option>
                  </select>
                </div>
              </div>

              <div class="form-group" style="display: none;">
                <label for="task-notes">Private Notes</label>
                <textarea id="task-notes" class="form-input" placeholder="Any additional notes..." rows="1"></textarea>
              </div>
            </div>

            <div class="modal-footer">
              <button type="button" id="btn-task-delete" class="btn btn-secondary btn-danger-style hidden">Delete</button>
              <div class="footer-actions-right">
                <button type="button" id="btn-task-cancel" class="btn btn-secondary">Cancel</button>
                <button type="submit" id="btn-task-save" class="btn btn-primary">Save Reminder</button>
              </div>
            </div>
          </form>
        </dialog>

        <!-- 6. FULL-SCREEN ALARM REMINDER OVERLAY -->
        <div id="alarm-overlay" class="alarm-overlay">
          <div class="alarm-ring-background"></div>
          <div class="alarm-content">
            <div class="alarm-header-anim">
              <div class="alarm-bell-icon">
                <svg viewBox="0 0 24 24" width="72" height="72" class="ringing-bell">
                  <path fill="currentColor" d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2zm-2 1H8v-6c0-2.48 1.51-4.5 4-4.5s4 2.02 4 4.5v6z"/>
                </svg>
              </div>
            </div>
            
            <div class="alarm-info">
              <div class="alarm-category-bubble" id="alarm-category-badge">💊 Medicines</div>
              <h2 class="alarm-task-name" id="alarm-title-display">Morning Medicine</h2>
              <p class="alarm-task-time" id="alarm-time-display">08:00 AM</p>
              <p class="alarm-task-desc" id="alarm-desc-display">Take after breakfast with warm water.</p>
            </div>
            
            <div class="alarm-actions">
              <button id="btn-alarm-complete" class="btn btn-alarm-action btn-complete ripple">
                <svg viewBox="0 0 24 24" width="24" height="24"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>
                Completed
              </button>
              
              <div class="alarm-sub-actions">
                <button id="btn-alarm-snooze" class="btn btn-alarm-action btn-snooze ripple">
                  <svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm1-13h-2v6l5.25 3.15.75-1.23-4.5-2.67V7z"/></svg>
                  Snooze (5m)
                </button>
                <button id="btn-alarm-skip" class="btn btn-alarm-action btn-skip ripple">
                  <svg viewBox="0 0 24 24" width="18" height="18"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M18 6L6 18M6 6l12 12"/></svg>
                  Skip
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- 7. OFFLINE STATUS TOAST -->
        <div id="toast-offline" class="toast-message">
          <span class="toast-icon">📶</span>
          <span class="toast-text">Running Offline Mode</span>
        </div>

      </div>
    </div>
  </div>

  <!-- JavaScript Bundle -->
  <script src="app.js"></script>
</body>
</html>
