/**
 * LifeSync - Personal Routine & Reminder Management System
 * Core Javascript Application Engine
 */

(function () {
  'use strict';

  // 1. APPLICATION STATE
  const state = {
    user: {
      name: 'John Doe',
      email: 'john.doe@lifesync.com',
      userType: 'general',
      avatar: ''
    },
    reminders: [],
    notificationHistory: [],
    settings: {
      theme: 'light',
      sound: 'synth1',
      volume: 80,
      vibrate: true,
      fontSize: 'medium',
      lang: 'en'
    },
    activeView: 'view-dashboard',
    selectedDate: '', // YYYY-MM-DD
    activeAlarmReminder: null // Holds reminder object when alarm overlay is open
  };

  // 2. DEFINE SYSTEM CATEGORIES WITH METADATA (EMOJI, COLOR)
  const CATEGORIES = {
    medicines:   { label: 'Medicines',    emoji: '💊', color: '#EF4444' }, // Red
    food:        { label: 'Food',         emoji: '🍱', color: '#F59E0B' }, // Orange
    water:       { label: 'Water',        emoji: '💧', color: '#3B82F6' }, // Blue
    exercise:    { label: 'Exercise',     emoji: '🏃', color: '#10B981' }, // Green
    gym:         { label: 'Gym',          emoji: '💪', color: '#7C3AED' }, // Purple
    supplements: { label: 'Supplements',  emoji: '🥤', color: '#EC4899' }, // Pink
    study:       { label: 'Study',        emoji: '📚', color: '#4F46E5' }, // Indigo
    office:      { label: 'Office',       emoji: '💼', color: '#6B7280' }, // Gray
    business:    { label: 'Business',     emoji: '📊', color: '#06B6D4' }, // Cyan
    meetings:    { label: 'Meetings',     emoji: '🤝', color: '#14B8A6' }, // Teal
    shopping:    { label: 'Shopping',     emoji: '🛒', color: '#84CC16' }, // Lime
    household:   { label: 'Household',    emoji: '🧹', color: '#D97706' }, // Amber
    bills:       { label: 'Bills',        emoji: '💳', color: '#F43F5E' }, // Rose
    personal:    { label: 'Personal',     emoji: '🧘', color: '#A855F7' }, // Light Purple
    others:      { label: 'Others',       emoji: '⚙️', color: '#9CA3AF' }  // Silver
  };

  // User type specific default categories mapping
  const USER_TYPE_CATEGORIES = {
    senior:       ['medicines', 'food', 'water', 'household', 'bills', 'others'],
    student:      ['study', 'gym', 'water', 'shopping', 'personal', 'others'],
    professional: ['office', 'meetings', 'bills', 'business', 'personal', 'others'],
    bodybuilder:  ['gym', 'supplements', 'food', 'water', 'exercise', 'others'],
    homemaker:    ['household', 'shopping', 'bills', 'food', 'personal', 'others'],
    general:      ['personal', 'medicines', 'food', 'water', 'exercise', 'office', 'bills', 'others']
  };

  // Mock initial reminders to populate dashboard based on selected profile
  const MOCK_REMINDERS = {
    senior: [
      { name: 'Morning Medicine', desc: 'Take high blood pressure pills after breakfast', category: 'medicines', time: '08:00', duration: 15, repeat: 'daily', priority: 'high' },
      { name: 'Blood Sugar Check', desc: 'Measure fasting levels and note in log', category: 'medicines', time: '11:30', duration: 5, repeat: 'daily', priority: 'medium' },
      { name: 'Drink Glass of Water', desc: 'Hydration limit target: 8 glasses daily', category: 'water', time: '14:00', duration: 5, repeat: 'daily', priority: 'low' },
      { name: 'Evening Medicine', desc: 'Take cholesterol tablet with warm water', category: 'medicines', time: '20:30', duration: 15, repeat: 'daily', priority: 'high' }
    ],
    student: [
      { name: 'Data Structures Lecture', desc: 'Classroom Block C, Room 402. Don\'t forget notes.', category: 'study', time: '09:00', duration: 120, repeat: 'weekly', priority: 'high' },
      { name: 'Water Hydration Break', desc: 'Drink 500ml water from bottle', category: 'water', time: '12:00', duration: 5, repeat: 'daily', priority: 'low' },
      { name: 'Assignment Submission', desc: 'Upload PDF to university portal', category: 'study', time: '16:00', duration: 30, repeat: 'none', priority: 'high' },
      { name: 'Gym Training Session', desc: 'Legs and shoulders focused routines', category: 'gym', time: '18:30', duration: 90, repeat: 'daily', priority: 'medium' }
    ],
    professional: [
      { name: 'Daily Scrum Meeting', desc: 'Team standup on Zoom. Prepare progress updates.', category: 'meetings', time: '10:00', duration: 30, repeat: 'daily', priority: 'medium' },
      { name: 'Client Feedback Call', desc: 'Review project milestones with Tech team', category: 'meetings', time: '14:30', duration: 60, repeat: 'none', priority: 'high' },
      { name: 'Pay Credit Card Bill', desc: 'Clear outstanding balance on banking app', category: 'bills', time: '19:15', duration: 15, repeat: 'monthly', priority: 'high' },
      { name: 'Weekly Report Review', desc: 'Verify sprint task progress KPIs', category: 'office', time: '16:00', duration: 45, repeat: 'weekly', priority: 'low' }
    ],
    bodybuilder: [
      { name: 'Supplements: Creatine', desc: 'Take 5g creatine mixed with water', category: 'supplements', time: '07:30', duration: 5, repeat: 'daily', priority: 'medium' },
      { name: 'Gym: Heavy Back Day', desc: 'Focus on deadlifts, lat pulldowns, rows', category: 'gym', time: '09:00', duration: 90, repeat: 'daily', priority: 'high' },
      { name: 'Post-Workout Shake', desc: '2 scoops whey protein isolate + 1 banana', category: 'supplements', time: '11:00', duration: 10, repeat: 'daily', priority: 'high' },
      { name: 'High Protein Lunch', desc: 'Chicken breast, brown rice, broccoli', category: 'food', time: '13:30', duration: 30, repeat: 'daily', priority: 'medium' },
      { name: '1L Water Target', desc: 'Drink remaining water in shaker bottle', category: 'water', time: '16:00', duration: 10, repeat: 'daily', priority: 'low' }
    ],
    homemaker: [
      { name: 'Weekly Grocery Run', desc: 'Pick up fresh vegetables, dairy, eggs', category: 'shopping', time: '10:30', duration: 60, repeat: 'weekly', priority: 'medium' },
      { name: 'Household Cleaning', desc: 'Vacuum living room, tidy kitchen counter', category: 'household', time: '14:00', duration: 45, repeat: 'daily', priority: 'low' },
      { name: 'Pay Electricity & Gas Bill', desc: 'Avoid late fees, pay via home portal', category: 'bills', time: '17:00', duration: 15, repeat: 'monthly', priority: 'high' },
      { name: 'Cook Special Dinner', desc: 'Try new chicken carbonara recipe', category: 'food', time: '18:30', duration: 60, repeat: 'none', priority: 'medium' }
    ],
    general: [
      { name: 'Drink Water (500ml)', desc: 'Keep hydration levels high', category: 'water', time: '08:30', duration: 5, repeat: 'daily', priority: 'low' },
      { name: 'Standup Work Check-in', desc: 'Check today\'s calendar priorities', category: 'office', time: '09:30', duration: 15, repeat: 'daily', priority: 'medium' },
      { name: 'Walk in the Park', desc: '30-minute light jogging exercise', category: 'exercise', time: '17:30', duration: 30, repeat: 'daily', priority: 'low' },
      { name: 'Pay Wifi Internet Bill', desc: 'Renew monthly fiber subscription online', category: 'bills', time: '20:00', duration: 10, repeat: 'monthly', priority: 'high' }
    ]
  };

  // 3. AUDIO SYNTHESIZER ENGINE (Web Audio API)
  const synthEngine = {
    audioCtx: null,
    alarmInterval: null,
    isPlaying: false,

    init() {
      if (!this.audioCtx) {
        this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (this.audioCtx && this.audioCtx.state === 'suspended') {
        this.audioCtx.resume().catch(err => console.warn("AudioContext resume failed:", err));
      }
    },

    playTone(frequency, type, duration, startTime, volume) {
      if (!this.audioCtx) return;
      
      const osc = this.audioCtx.createOscillator();
      const gainNode = this.audioCtx.createGain();
      
      osc.type = type;
      osc.frequency.setValueAtTime(frequency, startTime);
      
      // Volume ramp configuration
      gainNode.gain.setValueAtTime(0, startTime);
      gainNode.gain.linearRampToValueAtTime(volume * 0.01 * 0.25, startTime + 0.05); // Master multiplier
      gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);
      
      osc.connect(gainNode);
      gainNode.connect(this.audioCtx.destination);
      
      osc.start(startTime);
      osc.stop(startTime + duration);
    },

    // Synth Sound 1: Chime Chords (Bright & cheerful major progressions)
    playSynth1(time, vol) {
      // Plays a simple major 7 arpeggio (C - E - G - B)
      const baseTime = time || this.audioCtx.currentTime;
      this.playTone(523.25, 'sine', 0.8, baseTime, vol);       // C5
      this.playTone(659.25, 'sine', 0.8, baseTime + 0.15, vol); // E5
      this.playTone(783.99, 'sine', 0.8, baseTime + 0.3, vol);  // G5
      this.playTone(987.77, 'sine', 1.0, baseTime + 0.45, vol); // B5
    },

    // Synth Sound 2: Ambient Pulse (Subtle, relaxing pulsing pads)
    playSynth2(time, vol) {
      // Triangle waves with resonant intervals
      const baseTime = time || this.audioCtx.currentTime;
      this.playTone(329.63, 'triangle', 1.2, baseTime, vol);       // E4
      this.playTone(493.88, 'triangle', 1.2, baseTime + 0.25, vol); // B4
      this.playTone(659.25, 'triangle', 1.5, baseTime + 0.5, vol);  // E5
    },

    // Synth Sound 3: Digital Bell (Crispy metallic bells)
    playSynth3(time, vol) {
      // FM modulation simulation - pure sine and square mix
      const baseTime = time || this.audioCtx.currentTime;
      this.playTone(880.00, 'sine', 0.6, baseTime, vol);       // A5
      this.playTone(1760.00, 'sine', 0.4, baseTime, vol * 0.5); // A6 (harmonic)
      this.playTone(1318.51, 'square', 0.5, baseTime + 0.15, vol * 0.3); // E6 (Square color)
    },

    play(soundName, volume) {
      this.init();
      const vol = volume !== undefined ? volume : state.settings.volume;
      const sound = soundName || state.settings.sound;

      if (sound === 'synth1') this.playSynth1(0, vol);
      else if (sound === 'synth2') this.playSynth2(0, vol);
      else if (sound === 'synth3') this.playSynth3(0, vol);
    },

    startAlarmLoop(soundName, volume) {
      this.init();
      if (this.isPlaying) return;
      this.isPlaying = true;

      const vol = volume !== undefined ? volume : state.settings.volume;
      const sound = soundName || state.settings.sound;

      const playInstance = () => {
        if (!this.isPlaying) return;
        this.play(sound, vol);
      };

      playInstance();
      this.alarmInterval = setInterval(playInstance, 1800); // Repeat loop every 1.8s
    },

    stopAlarmLoop() {
      this.isPlaying = false;
      if (this.alarmInterval) {
        clearInterval(this.alarmInterval);
        this.alarmInterval = null;
      }
    },

    playSuccessSound() {
      this.init();
      const now = this.audioCtx.currentTime;
      this.playTone(523.25, 'sine', 0.15, now, 80); // C5
      this.playTone(659.25, 'sine', 0.15, now + 0.08, 80); // E5
      this.playTone(783.99, 'sine', 0.3, now + 0.16, 80); // G5
      this.playTone(1046.50, 'sine', 0.5, now + 0.24, 90); // C6
    }
  };

  // 4. DATABASE & STATE MANAGEMENT MODULE
  const db = {
    storageKey: 'lifesync_app_data',

    save() {
      const dataToSave = {
        user: state.user,
        reminders: state.reminders,
        notificationHistory: state.notificationHistory,
        settings: state.settings,
        activeView: state.activeView
      };
      
      // 1. Local fallback cache
      localStorage.setItem(this.storageKey, JSON.stringify(dataToSave));

      // 2. Server Sync
      fetch('api.php', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(dataToSave)
      }).catch(err => console.warn("Offline: Data saved locally, but server sync failed:", err));
    },

    load() {
      const stored = localStorage.getItem(this.storageKey);
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (parsed.user) state.user = parsed.user;
          if (parsed.reminders) state.reminders = parsed.reminders;
          if (parsed.notificationHistory) state.notificationHistory = parsed.notificationHistory;
          if (parsed.settings) state.settings = parsed.settings;
          if (parsed.activeView) state.activeView = parsed.activeView;
          return true;
        } catch (e) {
          console.error("Failed to parse LifeSync local data:", e);
        }
      }
      return false;
    },

    async loadFromServer() {
      try {
        const response = await fetch('api.php');
        if (response.ok) {
          const data = await response.json();
          if (data && data.user) {
            state.user = data.user;
            state.reminders = data.reminders || [];
            state.notificationHistory = data.notificationHistory || [];
            state.settings = data.settings || state.settings;
            if (data.activeView) state.activeView = data.activeView;
            
            // Sync back to local cache
            const dataToSave = {
              user: state.user,
              reminders: state.reminders,
              notificationHistory: state.notificationHistory,
              settings: state.settings,
              activeView: state.activeView
            };
            localStorage.setItem(this.storageKey, JSON.stringify(dataToSave));
            return true;
          }
        }
      } catch (e) {
        console.warn("Failed to fetch data from PHP server, using local cache instead:", e);
      }
      return false;
    },

    seedMockData(userType) {
      state.reminders = [];
      state.notificationHistory = [];
      
      const defaults = MOCK_REMINDERS[userType] || MOCK_REMINDERS.general;
      const todayStr = getLocalDateString(new Date());

      // Hydrate reminders for today with custom structures
      defaults.forEach((mock, idx) => {
        state.reminders.push({
          id: 'mock_' + userType + '_' + idx + '_' + Date.now(),
          name: mock.name,
          desc: mock.desc || '',
          category: mock.category,
          date: todayStr,
          time: mock.time,
          duration: mock.duration || 30,
          repeat: mock.repeat || 'none',
          priority: mock.priority || 'medium',
          sound: state.settings.sound,
          vibrate: true,
          notes: '',
          status: 'active',
          snoozeCount: 0,
          originalTime: mock.time
        });
      });

      // Save seeded state
      this.save();
    }
  };

  // 5. HELPER UTILITY FUNCTIONS
  function getLocalDateString(dateObj) {
    const d = dateObj || new Date();
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function formatTime12(time24) {
    if (!time24) return '';
    const parts = time24.split(':');
    let hrs = parseInt(parts[0], 10);
    const mins = parts[1];
    const ampm = hrs >= 12 ? 'PM' : 'AM';
    hrs = hrs % 12;
    hrs = hrs ? hrs : 12; // The hour '0' should be '12'
    return `${String(hrs).padStart(2, '0')}:${mins} ${ampm}`;
  }

  function getDayName(dateStr) {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const d = new Date(dateStr + 'T00:00:00');
    return days[d.getDay()];
  }

  function getMonthName(monthIdx) {
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    return months[monthIdx];
  }

  // 6. VIEW TRANSITIONS & ROUTER
  const router = {
    screens: ['screen-splash', 'screen-auth', 'screen-onboarding', 'app-shell'],
    views: ['view-dashboard', 'view-calendar', 'view-tasks', 'view-reports', 'view-profile', 'view-settings', 'view-history', 'view-about'],

    navigateToScreen(screenId) {
      this.screens.forEach(s => {
        document.getElementById(s).classList.remove('active');
      });
      document.getElementById(screenId).classList.add('active');

      // Clean up sound chimes if navigating out of full-screen alarm
      if (screenId !== 'app-shell') {
        synthEngine.stopAlarmLoop();
      }
    },

    navigateToView(viewId) {
      this.views.forEach(v => {
        document.getElementById(v).classList.remove('active');
      });
      
      const targetView = document.getElementById(viewId);
      if (targetView) {
        targetView.classList.add('active');
        state.activeView = viewId;
      }

      // Sync active states in bottom navigation items
      document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('data-view') === viewId) {
          item.classList.add('active');
        }
      });

      // Special rendering based on active view
      if (viewId === 'view-dashboard') {
        renderDashboard();
      } else if (viewId === 'view-calendar') {
        renderCalendar();
      } else if (viewId === 'view-tasks') {
        renderTasksList();
      } else if (viewId === 'view-reports') {
        renderReports();
      } else if (viewId === 'view-profile') {
        renderProfile();
      }

      // Close search drawer when navigating views
      document.getElementById('search-drawer').classList.remove('active');
    }
  };

  // 7. REMINDER CRON / ALARM SCHEDULER
  let lastCheckedMinute = '';

  function startScheduler() {
    setInterval(() => {
      const now = new Date();
      const currentMin = String(now.getMinutes()).padStart(2, '0');
      const currentHour = String(now.getHours()).padStart(2, '0');
      const timeStr = `${currentHour}:${currentMin}`;
      const dateStr = getLocalDateString(now);

      // Check once a minute
      if (timeStr !== lastCheckedMinute) {
        lastCheckedMinute = timeStr;
        checkReminders(dateStr, timeStr);
      }

      // Update current status battery time label
      const statusTime = document.getElementById('status-time');
      if (statusTime) {
        statusTime.innerText = formatTime12(timeStr).split(' ')[0];
      }
      
      // Update dashboard real-time clock label
      const timeLabel = document.getElementById('dashboard-time');
      if (timeLabel) {
        timeLabel.innerText = formatTime12(timeStr);
      }
    }, 1000);
  }

  function checkReminders(currentDate, currentTime) {
    state.reminders.forEach(rem => {
      // Only alert active reminders
      if (rem.status === 'active') {
        let isTriggered = false;

        if (rem.repeat === 'none') {
          isTriggered = (rem.date === currentDate && rem.time === currentTime);
        } else if (rem.repeat === 'daily') {
          // Compare only time, date should be today or in the past
          isTriggered = (rem.time === currentTime && rem.date <= currentDate);
        } else if (rem.repeat === 'weekly') {
          // Verify day of the week matches
          const remDay = new Date(rem.date + 'T00:00:00').getDay();
          const todayDay = new Date(currentDate + 'T00:00:00').getDay();
          isTriggered = (rem.time === currentTime && remDay === todayDay && rem.date <= currentDate);
        } else if (rem.repeat === 'monthly') {
          // Verify date day number matches
          const remDateObj = new Date(rem.date + 'T00:00:00');
          const todayDateObj = new Date(currentDate + 'T00:00:00');
          isTriggered = (rem.time === currentTime && remDateObj.getDate() === todayDateObj.getDate() && rem.date <= currentDate);
        }

        if (isTriggered) {
          triggerAlarm(rem);
        }
      }
    });
  }

  function triggerAlarm(reminder) {
    // If there is already an active alarm running, stack or prioritize
    if (state.activeAlarmReminder) return;

    state.activeAlarmReminder = reminder;
    
    // Play synthesis chime alarm loops
    synthEngine.startAlarmLoop(reminder.sound, state.settings.volume);

    // Vibration API
    if (reminder.vibrate && state.settings.vibrate && navigator.vibrate) {
      navigator.vibrate([500, 300, 500, 300, 500]);
    }

    // Populate Alarm UI
    const cat = CATEGORIES[reminder.category] || CATEGORIES.others;
    document.getElementById('alarm-category-badge').innerText = `${cat.emoji} ${cat.label}`;
    document.getElementById('alarm-title-display').innerText = reminder.name;
    document.getElementById('alarm-time-display').innerText = formatTime12(reminder.time);
    document.getElementById('alarm-desc-display').innerText = reminder.desc || 'No description provided.';
    
    // Show Overlay
    document.getElementById('alarm-overlay').classList.add('active');

    // Simulated Web Push Notifications API if Tab is hidden
    if (document.visibilityState === 'hidden' && Notification.permission === 'granted') {
      new Notification(`LifeSync Reminder: ${reminder.name}`, {
        body: reminder.desc || 'Routine alarm triggered.',
        icon: 'assets/logo.png', // Fallback reference
        tag: reminder.id
      });
    }
  }

  function dismissAlarm(action) {
    const rem = state.activeAlarmReminder;
    if (!rem) return;

    synthEngine.stopAlarmLoop();
    document.getElementById('alarm-overlay').classList.remove('active');

    const timestampStr = new Date().toLocaleString();

    if (action === 'complete') {
      synthEngine.playSuccessSound();
      
      // Update status
      if (rem.repeat === 'none') {
        rem.status = 'completed';
      } else {
        // Recurring: log current completion and keep active for next time
        // Create an entry in log histories
      }

      state.notificationHistory.unshift({
        id: 'hist_' + Date.now(),
        reminderName: rem.name,
        reminderId: rem.id,
        timestamp: timestampStr,
        type: 'completed',
        category: rem.category
      });

      showToast("Routine Completed! Well done.");

    } else if (action === 'snooze') {
      // Add 5 minutes to trigger time
      const parts = rem.time.split(':');
      let hrs = parseInt(parts[0], 10);
      let mins = parseInt(parts[1], 10) + 5;
      
      if (mins >= 60) {
        mins = mins - 60;
        hrs = (hrs + 1) % 24;
      }
      
      rem.time = `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
      rem.snoozeCount = (rem.snoozeCount || 0) + 1;

      state.notificationHistory.unshift({
        id: 'hist_' + Date.now(),
        reminderName: rem.name + ` (Snooze #${rem.snoozeCount})`,
        reminderId: rem.id,
        timestamp: timestampStr,
        type: 'snoozed',
        category: rem.category
      });

      showToast(`Snoozed for 5 minutes.`);

    } else if (action === 'skip') {
      if (rem.repeat === 'none') {
        rem.status = 'skipped';
      }

      state.notificationHistory.unshift({
        id: 'hist_' + Date.now(),
        reminderName: rem.name,
        reminderId: rem.id,
        timestamp: timestampStr,
        type: 'skipped',
        category: rem.category
      });

      showToast(`Reminder Skipped.`);
    }

    state.activeAlarmReminder = null;
    db.save();
    
    // Refresh current active view
    router.navigateToView(state.activeView);
  }

  // 8. INTERACTIVE TOAST SYSTEM
  let toastTimeout = null;
  function showToast(text, icon) {
    const toast = document.getElementById('toast-offline');
    toast.querySelector('.toast-text').innerText = text;
    toast.querySelector('.toast-icon').innerText = icon || 'ℹ️';
    
    toast.classList.add('active');
    
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove('active');
    }, 3000);
  }

  // 9. VIEW RENDER MODULES

  // Dashboard Renderer
  function renderDashboard() {
    const dateLabel = document.getElementById('dashboard-date');
    const today = new Date();
    dateLabel.innerText = `${getDayName(getLocalDateString(today))}, ${getMonthName(today.getMonth())} ${today.getDate()}`;

    // Load filter categories based on user profile
    const customCats = USER_TYPE_CATEGORIES[state.user.userType] || USER_TYPE_CATEGORIES.general;
    const catListContainer = document.getElementById('dashboard-categories-list');
    catListContainer.innerHTML = '';
    
    // "All" filter chip
    const allChip = document.createElement('div');
    allChip.className = 'category-chip active';
    allChip.innerText = '🌐 All';
    allChip.setAttribute('data-category', 'all');
    allChip.addEventListener('click', () => filterDashboardByCat('all'));
    catListContainer.appendChild(allChip);

    customCats.forEach(catKey => {
      const cat = CATEGORIES[catKey];
      if (cat) {
        const chip = document.createElement('div');
        chip.className = 'category-chip';
        chip.innerText = `${cat.emoji} ${cat.label}`;
        chip.setAttribute('data-category', catKey);
        chip.addEventListener('click', () => filterDashboardByCat(catKey));
        catListContainer.appendChild(chip);
      }
    });

    // Populate Daily Schedule List
    updateDashboardSchedule('all');
  }

  function filterDashboardByCat(catKey) {
    document.querySelectorAll('.category-chip').forEach(chip => {
      chip.classList.remove('active');
      if (chip.getAttribute('data-category') === catKey) {
        chip.classList.add('active');
      }
    });
    updateDashboardSchedule(catKey);
  }

  function updateDashboardSchedule(catFilter) {
    const todayStr = getLocalDateString(new Date());
    const list = document.getElementById('dashboard-schedule-list');
    list.innerHTML = '';

    // Filter reminders for today (or recurring items)
    const todayTasks = state.reminders.filter(rem => {
      // Match Category Filter
      if (catFilter !== 'all' && rem.category !== catFilter) return false;

      // Match Schedule Dates
      if (rem.repeat === 'none') {
        return rem.date === todayStr;
      } else if (rem.repeat === 'daily') {
        return rem.date <= todayStr;
      } else if (rem.repeat === 'weekly') {
        const remDay = new Date(rem.date + 'T00:00:00').getDay();
        const todayDay = new Date(todayStr + 'T00:00:00').getDay();
        return remDay === todayDay && rem.date <= todayStr;
      } else if (rem.repeat === 'monthly') {
        const remDate = new Date(rem.date + 'T00:00:00').getDate();
        const todayDate = new Date(todayStr + 'T00:00:00').getDate();
        return remDate === todayDate && rem.date <= todayStr;
      }
      return false;
    });

    // Sort Chronologically
    todayTasks.sort((a, b) => a.time.localeCompare(b.time));

    // Stats calculations
    let completedCount = 0;
    let totalCount = todayTasks.length;
    let pendingCount = 0;
    let missedCount = 0;

    todayTasks.forEach(task => {
      if (task.status === 'completed') completedCount++;
      else if (task.status === 'missed' || task.status === 'skipped') missedCount++;
      else pendingCount++;
    });

    // Sync Stats Badges
    document.getElementById('stat-count-pending').innerText = pendingCount;
    document.getElementById('stat-count-completed').innerText = completedCount;
    document.getElementById('stat-count-missed').innerText = missedCount;

    // Progress wheel rendering
    const pct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
    document.getElementById('dashboard-progress-pct').innerText = `${pct}%`;
    document.getElementById('dashboard-progress-sub').innerText = `${completedCount} of ${totalCount} tasks completed`;
    
    // SVG DashOffset circle math (Radius=40, circumference ~ 251.2)
    const offset = 251.2 - (251.2 * pct) / 100;
    document.getElementById('dashboard-progress-wheel').style.strokeDashoffset = offset;

    if (todayTasks.length === 0) {
      list.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">📝</div>
          <h4>No routines for today</h4>
          <p>Tap the + button to create a new reminder and start building your routine.</p>
        </div>
      `;
      return;
    }

    todayTasks.forEach(task => {
      const card = createTaskCardElement(task);
      list.appendChild(card);
    });
  }

  // Task Element factory with inline action drawer
  function createTaskCardElement(task) {
    const container = document.createElement('div');
    container.className = `task-card-outer ${task.status === 'completed' ? 'completed' : ''} ${task.status === 'missed' ? 'missed' : ''}`;
    container.setAttribute('data-id', task.id);

    const catInfo = CATEGORIES[task.category] || CATEGORIES.others;
    const isCompleted = task.status === 'completed';
    const completeBtnText = isCompleted ? '🔄 Reactivate' : '✔️ Complete';
    const completeBtnClass = isCompleted ? 'btn-drawer-reactivate' : 'btn-drawer-complete';

    container.innerHTML = `
      <div class="task-card">
        <div class="task-info-left">
          <div class="task-icon-circle" style="background-color: ${catInfo.color}15; color: ${catInfo.color}">
            ${catInfo.emoji}
          </div>
          <div class="task-meta">
            <h4>${task.name}</h4>
            <div class="task-time-row">
              <span class="priority-dot priority-${task.priority}"></span>
              <span>${formatTime12(task.time)}</span>
              ${task.duration > 0 ? `<span>• ${task.duration}m</span>` : ''}
              ${task.repeat !== 'none' ? `<span class="task-repeat-badge">${task.repeat}</span>` : ''}
            </div>
          </div>
        </div>
        <button class="task-check-btn ripple-sm" aria-label="Mark Complete">
          <svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>
        </button>
      </div>
      <div class="task-actions-drawer">
        <button class="${completeBtnClass} ripple-sm">
          ${completeBtnText}
        </button>
        <button class="btn-drawer-delete ripple-sm">
          🗑️ Delete
        </button>
      </div>
    `;

    const cardInner = container.querySelector('.task-card');
    const checkBtn = container.querySelector('.task-check-btn');
    const drawer = container.querySelector('.task-actions-drawer');
    const completeBtn = container.querySelector(`.${completeBtnClass}`);
    const deleteBtn = container.querySelector('.btn-drawer-delete');

    // Click on Card Body -> edit
    cardInner.addEventListener('click', (e) => {
      if (e.target.closest('.task-check-btn')) return;
      openTaskModal(task);
    });

    // Check button click -> toggle actions drawer
    checkBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isExpanded = drawer.classList.contains('expanded');
      
      // Close any other open drawers first for a clean look
      document.querySelectorAll('.task-actions-drawer').forEach(d => {
        d.classList.remove('expanded');
        d.closest('.task-card-outer').classList.remove('drawer-expanded');
      });

      if (!isExpanded) {
        drawer.classList.add('expanded');
        container.classList.add('drawer-expanded');
      }
    });

    // Complete button click inside drawer
    completeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleTaskCompletion(task.id);
    });

    // Delete button click inside drawer
    deleteBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      deleteTask(task.id);
    });

    return container;
  }

  // Helper to schedule native notifications via Capacitor
  async function syncNativeNotification(task) {
    if (window.Capacitor && window.Capacitor.Plugins.LocalNotifications) {
      const LocalNotifications = window.Capacitor.Plugins.LocalNotifications;
      
      // Request permission if not granted
      try {
        const perm = await LocalNotifications.checkPermissions();
        if (perm.display !== 'granted') {
          await LocalNotifications.requestPermissions();
        }
      } catch (e) {
        console.warn("Permissions check failed", e);
      }

      // Convert taskId string to numeric ID for Android (needs to be 32-bit int)
      const numericId = (parseInt(task.id.replace(/\D/g, '').substring(6)) || Math.floor(Math.random() * 1000000)) % 2147483647;

      // Cancel first to avoid duplicates
      try {
        await LocalNotifications.cancel({ notifications: [{ id: numericId }] });
      } catch (e) {}

      if (task.status === 'active') {
        const notifyTime = new Date(task.date + 'T' + task.time + ':00');
        if (notifyTime > new Date()) {
          try {
            await LocalNotifications.schedule({
              notifications: [
                {
                  id: numericId,
                  title: `LifeSync: ${task.name}`,
                  body: task.desc || "Routine reminder alert",
                  schedule: { at: notifyTime },
                  smallIcon: "res://ic_stat_name",
                  actionTypeId: "alarm"
                }
              ]
            });
            console.log(`Native notification scheduled for ${task.name} at ${notifyTime}`);
          } catch (err) {
            console.error("Failed to schedule native notification:", err);
          }
        }
      }
    }
  }

  async function removeNativeNotification(taskId) {
    if (window.Capacitor && window.Capacitor.Plugins.LocalNotifications) {
      const LocalNotifications = window.Capacitor.Plugins.LocalNotifications;
      const numericId = (parseInt(taskId.replace(/\D/g, '').substring(6)) || 0) % 2147483647;
      try {
        await LocalNotifications.cancel({ notifications: [{ id: numericId }] });
      } catch (e) {
        console.error("Failed to cancel native notification:", e);
      }
    }
  }

  function toggleTaskCompletion(taskId) {
    const task = state.reminders.find(r => r.id === taskId);
    if (!task) return;

    if (task.status === 'completed') {
      task.status = 'active';
      showToast("Routine marked active.", "🔄");
      syncNativeNotification(task); // Re-schedule native notification
    } else {
      task.status = 'completed';
      synthEngine.playSuccessSound();
      removeNativeNotification(task.id); // Cancel native notification
      
      // Log history
      state.notificationHistory.unshift({
        id: 'hist_' + Date.now(),
        reminderName: task.name,
        reminderId: task.id,
        timestamp: new Date().toLocaleString(),
        type: 'completed',
        category: task.category
      });
      
      showToast("Routine Checked! Great Job.", "✅");
    }
    
    db.save();
    router.navigateToView(state.activeView);
  }

  function deleteTask(taskId) {
    state.reminders = state.reminders.filter(r => r.id !== taskId);
    removeNativeNotification(taskId); // Cancel native notification
    db.save();
    showToast("Reminder deleted successfully.", "🗑️");
    router.navigateToView(state.activeView);
  }

  // Calendar Renderer
  let calCurrentYear = 2026;
  let calCurrentMonth = 6; // July (0-indexed)

  function renderCalendar() {
    if (!state.selectedDate) {
      state.selectedDate = getLocalDateString(new Date());
    }

    const monthYearLabel = document.getElementById('calendar-month-year');
    monthYearLabel.innerText = `${getMonthName(calCurrentMonth)} ${calCurrentYear}`;

    const grid = document.getElementById('calendar-days-grid');
    grid.innerHTML = '';

    // Calculate starting weekday and days count
    const firstDay = new Date(calCurrentYear, calCurrentMonth, 1).getDay();
    const daysInMonth = new Date(calCurrentYear, calCurrentMonth + 1, 0).getDate();
    const daysInPrevMonth = new Date(calCurrentYear, calCurrentMonth, 0).getDate();

    // Previous month padding cells
    for (let i = firstDay - 1; i >= 0; i--) {
      const cell = document.createElement('div');
      cell.className = 'cal-day-cell inactive';
      cell.innerText = daysInPrevMonth - i;
      grid.appendChild(cell);
    }

    // Current month cells
    const todayStr = getLocalDateString(new Date());

    for (let day = 1; day <= daysInMonth; day++) {
      const cell = document.createElement('div');
      cell.className = 'cal-day-cell';
      cell.innerText = day;
      
      const thisDateStr = `${calCurrentYear}-${String(calCurrentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      
      if (thisDateStr === todayStr) cell.classList.add('today');
      if (thisDateStr === state.selectedDate) cell.classList.add('selected');

      // Check for reminders on this date to draw color indicator dots
      const dateReminders = state.reminders.filter(r => {
        if (r.repeat === 'none') return r.date === thisDateStr;
        if (r.repeat === 'daily') return r.date <= thisDateStr;
        if (r.repeat === 'weekly') {
          return new Date(r.date + 'T00:00:00').getDay() === new Date(thisDateStr + 'T00:00:00').getDay() && r.date <= thisDateStr;
        }
        if (r.repeat === 'monthly') {
          return new Date(r.date + 'T00:00:00').getDate() === new Date(thisDateStr + 'T00:00:00').getDate() && r.date <= thisDateStr;
        }
        return false;
      });

      if (dateReminders.length > 0) {
        const dotContainer = document.createElement('div');
        dotContainer.className = 'cal-dot-container';
        
        // Show max 3 priority indicator dots
        const uniquePriorities = [...new Set(dateReminders.map(r => r.priority))].slice(0, 3);
        uniquePriorities.forEach(prio => {
          const dot = document.createElement('div');
          dot.className = `cal-dot priority-${prio}`;
          dotContainer.appendChild(dot);
        });
        cell.appendChild(dotContainer);
      }

      cell.addEventListener('click', () => {
        state.selectedDate = thisDateStr;
        renderCalendar(); // Redraw selection outline
      });

      grid.appendChild(cell);
    }

    // Header Selected day label updates
    const titleDate = new Date(state.selectedDate + 'T00:00:00');
    document.getElementById('calendar-selected-date-title').innerText = `${getDayName(state.selectedDate)}, ${getMonthName(titleDate.getMonth())} ${titleDate.getDate()}`;

    // Load Schedule List for selected calendar day
    const calList = document.getElementById('calendar-day-schedule-list');
    calList.innerHTML = '';

    const dayTasks = state.reminders.filter(rem => {
      if (rem.repeat === 'none') return rem.date === state.selectedDate;
      if (rem.repeat === 'daily') return rem.date <= state.selectedDate;
      if (rem.repeat === 'weekly') {
        const remDay = new Date(rem.date + 'T00:00:00').getDay();
        const selDay = new Date(state.selectedDate + 'T00:00:00').getDay();
        return remDay === selDay && rem.date <= state.selectedDate;
      }
      if (rem.repeat === 'monthly') {
        const remDate = new Date(rem.date + 'T00:00:00').getDate();
        const selDate = new Date(state.selectedDate + 'T00:00:00').getDate();
        return remDate === selDate && rem.date <= state.selectedDate;
      }
      return false;
    });

    dayTasks.sort((a, b) => a.time.localeCompare(b.time));

    if (dayTasks.length === 0) {
      calList.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">📅</div>
          <h4>No routines scheduled</h4>
          <p>There are no activities planned for this day.</p>
        </div>
      `;
    } else {
      dayTasks.forEach(task => {
        calList.appendChild(createTaskCardElement(task));
      });
    }
  }

  // Tasks List View Tab Filter
  function renderTasksList() {
    const tab = document.querySelector('.task-tab.active').getAttribute('data-tab');
    const catVal = document.getElementById('filter-category').value;
    const priVal = document.getElementById('filter-priority').value;

    const list = document.getElementById('tasks-list-container');
    list.innerHTML = '';

    let filtered = state.reminders.filter(rem => {
      // Tab Status match
      if (tab === 'active' && rem.status !== 'active') return false;
      if (tab === 'completed' && rem.status !== 'completed') return false;
      if (tab === 'missed' && (rem.status !== 'missed' && rem.status !== 'skipped')) return false;

      // Category match
      if (catVal !== 'all' && rem.category !== catVal) return false;

      // Priority match
      if (priVal !== 'all' && rem.priority !== priVal) return false;

      return true;
    });

    filtered.sort((a, b) => a.time.localeCompare(b.time));

    if (filtered.length === 0) {
      list.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">🔍</div>
          <h4>No matching reminders</h4>
          <p>Try resetting your filters or create a new routine reminder.</p>
        </div>
      `;
      return;
    }

    filtered.forEach(task => {
      list.appendChild(createTaskCardElement(task));
    });
  }

  // Analytics Reports Renderer
  function renderReports() {
    const range = document.querySelector('.range-btn.active').getAttribute('data-range');
    
    // Filter history entries depending on range selection
    const today = new Date();
    const history = state.notificationHistory.filter(hist => {
      const histDate = new Date(hist.timestamp);
      const diffTime = Math.abs(today - histDate);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      if (range === 'daily') return diffDays <= 1;
      if (range === 'weekly') return diffDays <= 7;
      if (range === 'monthly') return diffDays <= 30;
      return true;
    });

    const doneCount = history.filter(h => h.type === 'completed').length;
    const missedCount = history.filter(h => h.type === 'missed').length;
    const skippedCount = history.filter(h => h.type === 'skipped').length;
    const totalCount = doneCount + missedCount + skippedCount;
    
    const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;
    
    document.getElementById('rep-completion-rate').innerText = `${pct}%`;
    document.getElementById('rep-completed-count').innerText = doneCount;
    document.getElementById('rep-missed-count').innerText = missedCount;

    // Donut chart rendering
    const donutSVG = document.getElementById('svg-donut-chart');
    const legendBox = document.getElementById('donut-chart-legend');
    legendBox.innerHTML = '';

    // Calculate category counts in logs
    const catCounts = {};
    history.forEach(h => {
      if (h.type === 'completed') {
        catCounts[h.category] = (catCounts[h.category] || 0) + 1;
      }
    });

    // Remove existing segments
    donutSVG.querySelectorAll('.donut-segment').forEach(s => s.remove());

    const totalCatHits = Object.values(catCounts).reduce((a, b) => a + b, 0);

    if (totalCatHits === 0) {
      // Empty state donut (Gray circle)
      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', '50');
      circle.setAttribute('cy', '50');
      circle.setAttribute('r', '36');
      circle.setAttribute('class', 'donut-segment');
      circle.setAttribute('fill', 'transparent');
      circle.setAttribute('stroke', '#E2E8F0');
      circle.setAttribute('stroke-width', '12');
      donutSVG.appendChild(circle);
      
      legendBox.innerHTML = '<span style="grid-column: span 2; text-align: center; font-size: 0.75rem;">No completed tasks recorded.</span>';
    } else {
      let accumAngle = 0;
      const radius = 36;
      const circ = 2 * Math.PI * radius; // ~ 226.19

      Object.entries(catCounts).forEach(([catKey, val]) => {
        const cat = CATEGORIES[catKey] || CATEGORIES.others;
        const segmentPct = val / totalCatHits;
        const segmentStroke = circ * segmentPct;
        const segmentOffset = circ - (circ * accumAngle);

        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', '50');
        circle.setAttribute('cy', '50');
        circle.setAttribute('r', radius.toString());
        circle.setAttribute('class', 'donut-segment');
        circle.setAttribute('fill', 'transparent');
        circle.setAttribute('stroke', cat.color);
        circle.setAttribute('stroke-width', '12');
        circle.setAttribute('stroke-dasharray', `${segmentStroke} ${circ - segmentStroke}`);
        circle.setAttribute('stroke-dashoffset', segmentOffset.toString());
        donutSVG.appendChild(circle);

        accumAngle += segmentPct;

        // Add legend item
        const legItem = document.createElement('div');
        legItem.className = 'legend-item';
        legItem.innerHTML = `
          <span class="legend-color" style="background-color: ${cat.color}"></span>
          <span>${cat.emoji} ${cat.label} (${Math.round(segmentPct*100)}%)</span>
        `;
        legendBox.appendChild(legItem);
      });
    }

    // Bar chart rendering (Weekly progress logs)
    const barContainer = document.getElementById('bar-chart-bars');
    barContainer.innerHTML = '';
    
    document.getElementById('bar-chart-title').innerText = range === 'weekly' ? 'Weekly Daily Breakdown' : 'Activity Summary logs';

    const weekdayLabels = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
    
    // Generate 7 days metrics
    for (let i = 0; i < 7; i++) {
      const targetDate = new Date();
      targetDate.setDate(targetDate.getDate() - (6 - i));
      const targetDayLabel = weekdayLabels[targetDate.getDay()];
      const targetDateStr = getLocalDateString(targetDate);

      // Check done percentage for this date in logs
      const dayLogs = state.notificationHistory.filter(h => {
        const datePart = h.timestamp.split(',')[0]; // Format standard locale date check
        const logDateStr = getLocalDateString(new Date(h.timestamp));
        return logDateStr === targetDateStr;
      });

      const dayDone = dayLogs.filter(h => h.type === 'completed').length;
      const dayTotal = dayLogs.length;
      const dayPct = dayTotal > 0 ? Math.round((dayDone / dayTotal) * 100) : 0;

      const col = document.createElement('div');
      col.className = 'bar-column';
      col.innerHTML = `
        <div class="bar-fill-container" title="${dayDone} completed of ${dayTotal} alerts">
          <div class="bar-fill" style="height: ${dayPct || 5}%"></div>
        </div>
        <span class="bar-label">${targetDayLabel}</span>
      `;
      barContainer.appendChild(col);
    }
  }

  // Profile view renderer
  function renderProfile() {
    document.getElementById('profile-name-display').innerText = state.user.name;
    document.getElementById('profile-email-display').innerText = state.user.email;
    
    const displayBadge = document.getElementById('profile-badge-display');
    const badgeTextMap = {
      senior: 'Senior Citizen',
      student: 'Student Profile',
      professional: 'Business Professional',
      bodybuilder: 'Fitness Enthusiast',
      homemaker: 'Homemaker Profile',
      general: 'General User'
    };
    displayBadge.innerText = badgeTextMap[state.user.userType] || 'General User';

    const avatar = document.getElementById('profile-avatar-display');
    if (state.user.avatar) {
      avatar.innerHTML = `<img src="${state.user.avatar}" alt="User Avatar">`;
    } else {
      const initials = state.user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
      avatar.innerHTML = initials || 'JD';
    }
  }

  // 10. MODAL DIALOG CRUD MANAGER
  function openTaskModal(taskObj) {
    const dialog = document.getElementById('dialog-task');
    const form = document.getElementById('form-task');
    const deleteBtn = document.getElementById('btn-task-delete');
    
    form.reset();

    // Dynamically populate category selector based on user selection
    const categorySelector = document.getElementById('task-category');
    categorySelector.innerHTML = '';

    const userCats = USER_TYPE_CATEGORIES[state.user.userType] || USER_TYPE_CATEGORIES.general;
    userCats.forEach(catKey => {
      const cat = CATEGORIES[catKey];
      if (cat) {
        const opt = document.createElement('option');
        opt.value = catKey;
        opt.innerText = `${cat.emoji} ${cat.label}`;
        categorySelector.appendChild(opt);
      }
    });

    if (taskObj) {
      // Editing Mode
      document.getElementById('modal-task-title').innerText = 'Edit Reminder';
      document.getElementById('task-id').value = taskObj.id;
      document.getElementById('task-name').value = taskObj.name;
      document.getElementById('task-desc').value = taskObj.desc;
      categorySelector.value = taskObj.category;
      document.getElementById('task-priority').value = taskObj.priority;
      document.getElementById('task-date').value = taskObj.date;
      document.getElementById('task-time').value = taskObj.time;
      document.getElementById('task-duration').value = taskObj.duration.toString();
      document.getElementById('task-repeat').value = taskObj.repeat;
      document.getElementById('task-sound').value = taskObj.sound;
      document.getElementById('task-vibrate-option').value = taskObj.vibrate ? 'yes' : 'no';
      document.getElementById('task-notes').value = taskObj.notes || '';
      
      deleteBtn.classList.remove('hidden');
    } else {
      // Creation Mode
      document.getElementById('modal-task-title').innerText = 'Create Reminder';
      document.getElementById('task-id').value = '';
      document.getElementById('task-date').value = getLocalDateString(new Date());
      document.getElementById('task-time').value = new Date().toTimeString().substring(0, 5);
      
      deleteBtn.classList.add('hidden');
    }

    dialog.showModal();
  }

  // 11. SEARCH ROUTINE IMPLEMENTATION
  function setupSearch() {
    const input = document.getElementById('search-input');
    
    input.addEventListener('input', () => {
      const query = input.value.toLowerCase().trim();
      const list = document.getElementById('dashboard-schedule-list');
      
      if (!query) {
        updateDashboardSchedule('all');
        return;
      }

      list.innerHTML = '';
      const matches = state.reminders.filter(rem => {
        return rem.name.toLowerCase().includes(query) ||
               rem.desc.toLowerCase().includes(query) ||
               (CATEGORIES[rem.category] && CATEGORIES[rem.category].label.toLowerCase().includes(query)) ||
               rem.priority.toLowerCase().includes(query);
      });

      if (matches.length === 0) {
        list.innerHTML = `
          <div class="empty-state">
            <div class="empty-state-icon">🔍</div>
            <h4>No results matches "${query}"</h4>
            <p>Check spelling or create a new reminder task.</p>
          </div>
        `;
        return;
      }

      matches.forEach(task => {
        list.appendChild(createTaskCardElement(task));
      });
    });

    document.getElementById('btn-search-clear').addEventListener('click', () => {
      input.value = '';
      updateDashboardSchedule('all');
    });
  }

  // 12. BACKUP & DATA PORTABILITY (JSON)
  function exportDataBackup() {
    try {
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute("href", dataStr);
      downloadAnchor.setAttribute("download", `LifeSync_Backup_${getLocalDateString(new Date())}.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
      showToast("Data exported successfully!", "📥");
    } catch (e) {
      showToast("Failed to backup data.", "❌");
    }
  }

  function importDataBackup(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(evt) {
      try {
        const imported = JSON.parse(evt.target.result);
        if (imported.reminders && imported.settings) {
          state.user = imported.user || state.user;
          state.reminders = imported.reminders;
          state.notificationHistory = imported.notificationHistory || [];
          state.settings = imported.settings;
          
          db.save();
          applySettings();
          router.navigateToView('view-dashboard');
          showToast("Data restored successfully!", "📤");
        } else {
          showToast("Invalid backup file structure.", "❌");
        }
      } catch(err) {
        showToast("Error parsing backup file.", "❌");
      }
    };
    reader.readAsText(file);
  }

  function applySettings() {
    // Apply theme
    if (state.settings.theme === 'dark') {
      document.body.classList.add('dark-mode');
      document.getElementById('set-theme-toggle').checked = true;
    } else {
      document.body.classList.remove('dark-mode');
      document.getElementById('set-theme-toggle').checked = false;
    }

    // Apply font size scale class
    document.body.classList.remove('font-small', 'font-large');
    if (state.settings.fontSize === 'small') document.body.classList.add('font-small');
    if (state.settings.fontSize === 'large') document.body.classList.add('font-large');

    // Apply selector values
    document.getElementById('set-sound-select').value = state.settings.sound;
    document.getElementById('set-volume').value = state.settings.volume;
    document.getElementById('set-vibrate').checked = state.settings.vibrate;
    document.getElementById('set-fontsize').value = state.settings.fontSize;
    document.getElementById('set-lang').value = state.settings.lang;

    // Seed greeting user label
    document.getElementById('lbl-user-name').innerText = state.user.name;

    // Render Badge alarms counter
    const badge = document.getElementById('badge-notifications');
    badge.innerText = state.notificationHistory.length.toString();
    if (state.notificationHistory.length > 0) badge.classList.add('active');
    else badge.classList.remove('active');
  }

  // 13. DYNAMIC UI EVENT BINDINGS
  function bindUIEvents() {
    // A. SPLASH & ONBOARDING TRIGGERS
    document.getElementById('btn-get-started').addEventListener('click', () => {
      synthEngine.init();
      router.navigateToScreen('screen-auth');
    });

    document.getElementById('btn-splash-login').addEventListener('click', () => {
      synthEngine.init();
      // Toggle Auth page to login mode
      toggleAuthMode(true);
      router.navigateToScreen('screen-auth');
    });

    // Toggle Link inside Auth
    document.getElementById('auth-toggle-link').addEventListener('click', (e) => {
      e.preventDefault();
      const isLogin = document.getElementById('auth-toggle-link').innerText === 'Sign Up';
      toggleAuthMode(!isLogin);
    });

    function toggleAuthMode(isLogin) {
      if (isLogin) {
        document.getElementById('auth-title').innerText = 'Log In';
        document.getElementById('auth-subtitle').innerText = 'Access your routines safely with your password.';
        document.getElementById('auth-name').closest('.form-group').style.display = 'none';
        document.getElementById('auth-name').removeAttribute('required');
        document.getElementById('btn-auth-submit').innerText = 'Log In';
        document.getElementById('auth-toggle-text').innerText = 'Don\'t have an account? ';
        document.getElementById('auth-toggle-link').innerText = 'Sign Up';
      } else {
        document.getElementById('auth-title').innerText = 'Create Account';
        document.getElementById('auth-subtitle').innerText = 'Create an account or login to sync your reminders across devices.';
        document.getElementById('auth-name').closest('.form-group').style.display = 'flex';
        document.getElementById('auth-name').setAttribute('required', 'required');
        document.getElementById('btn-auth-submit').innerText = 'Sign Up';
        document.getElementById('auth-toggle-text').innerText = 'Already have an account? ';
        document.getElementById('auth-toggle-link').innerText = 'Login';
      }
    }

    document.getElementById('btn-back-auth').addEventListener('click', () => {
      router.navigateToScreen('screen-splash');
    });

    // Form Auth submit
    document.getElementById('form-auth').addEventListener('submit', (e) => {
      e.preventDefault();
      state.user.name = document.getElementById('auth-name').value || 'User';
      state.user.email = document.getElementById('auth-email').value;
      db.save();
      router.navigateToScreen('screen-onboarding');
    });

    // Onboarding User type cards clicks
    document.querySelectorAll('.user-type-card').forEach(card => {
      card.addEventListener('click', () => {
        document.querySelectorAll('.user-type-card').forEach(c => c.classList.remove('active'));
        card.classList.add('active');
      });
    });

    document.getElementById('btn-onboarding-next').addEventListener('click', () => {
      const activeCard = document.querySelector('.user-type-card.active');
      const selectedType = activeCard ? activeCard.getAttribute('data-type') : 'general';
      
      state.user.userType = selectedType;
      
      // Seed Database mock data depending on profile
      db.seedMockData(selectedType);
      
      applySettings();
      router.navigateToScreen('app-shell');
      router.navigateToView('view-dashboard');
      
      // Request standard push permissions as premium app experience
      if (window.Notification && Notification.permission === 'default') {
        Notification.requestPermission();
      }
    });

    // B. SHELL BOTTOM NAVIGATION ITEMS
    document.querySelectorAll('.nav-item').forEach(item => {
      item.addEventListener('click', () => {
        const view = item.getAttribute('data-view');
        router.navigateToView(view);
      });
    });

    // Header Search Toggle
    document.getElementById('btn-search-toggle').addEventListener('click', () => {
      const drawer = document.getElementById('search-drawer');
      drawer.classList.toggle('active');
      if (drawer.classList.contains('active')) {
        document.getElementById('search-input').focus();
      }
    });

    // FAB ADD BUTTON click
    document.getElementById('btn-fab-add').addEventListener('click', () => {
      openTaskModal(null);
    });

    // Modal forms dismiss cancel triggers
    document.getElementById('btn-task-close').addEventListener('click', () => {
      document.getElementById('dialog-task').close();
    });
    
    document.getElementById('btn-task-cancel').addEventListener('click', () => {
      document.getElementById('dialog-task').close();
    });

    // Form Task SAVE Reminder Submit
    document.getElementById('form-task').addEventListener('submit', (e) => {
      e.preventDefault();
      
      const tid = document.getElementById('task-id').value;
      const tname = document.getElementById('task-name').value;
      const tdesc = document.getElementById('task-desc').value;
      const tcat = document.getElementById('task-category').value;
      const tprio = document.getElementById('task-priority').value;
      const tdate = document.getElementById('task-date').value;
      const ttime = document.getElementById('task-time').value;
      const tdur = parseInt(document.getElementById('task-duration').value, 10);
      const trep = document.getElementById('task-repeat').value;
      const tsnd = document.getElementById('task-sound').value;
      const tvib = document.getElementById('task-vibrate-option').value === 'yes';
      const tnotes = document.getElementById('task-notes').value;

      if (tid) {
        // Edit Task
        const remIndex = state.reminders.findIndex(r => r.id === tid);
        if (remIndex !== -1) {
          state.reminders[remIndex] = Object.assign(state.reminders[remIndex], {
            name: tname,
            desc: tdesc,
            category: tcat,
            priority: tprio,
            date: tdate,
            time: ttime,
            duration: tdur,
            repeat: trep,
            sound: tsnd,
            vibrate: tvib,
            notes: tnotes
          });
          showToast("Reminder updated.", "💾");
          syncNativeNotification(state.reminders[remIndex]);
        }
      } else {
        // Create Task
        const newTask = {
          id: 'task_' + Date.now(),
          name: tname,
          desc: tdesc,
          category: tcat,
          date: tdate,
          time: ttime,
          duration: tdur,
          repeat: trep,
          priority: tprio,
          sound: tsnd,
          vibrate: tvib,
          notes: tnotes,
          status: 'active',
          snoozeCount: 0,
          originalTime: ttime
        };
        state.reminders.push(newTask);
        showToast("Reminder saved successfully.", "💾");
        syncNativeNotification(newTask);
      }

      db.save();
      document.getElementById('dialog-task').close();
      router.navigateToView(state.activeView);
    });

    // Delete Task inside Modal button
    document.getElementById('btn-task-delete').addEventListener('click', () => {
      const tid = document.getElementById('task-id').value;
      if (tid) {
        deleteTask(tid);
        document.getElementById('dialog-task').close();
      }
    });

    // C. FULL-SCREEN ALARM BUTTON TRIGGERS
    document.getElementById('btn-alarm-complete').addEventListener('click', () => dismissAlarm('complete'));
    document.getElementById('btn-alarm-snooze').addEventListener('click', () => dismissAlarm('snooze'));
    document.getElementById('btn-alarm-skip').addEventListener('click', () => dismissAlarm('skip'));

    // D. SETTINGS EVENT HANDLERS
    document.getElementById('set-theme-toggle').addEventListener('change', (e) => {
      state.settings.theme = e.target.checked ? 'dark' : 'light';
      db.save();
      applySettings();
    });

    document.getElementById('set-sound-select').addEventListener('change', (e) => {
      state.settings.sound = e.target.value;
      db.save();
      // Play a quick test note
      synthEngine.play(e.target.value);
    });

    document.getElementById('btn-sound-test').addEventListener('click', () => {
      synthEngine.play(state.settings.sound);
    });

    document.getElementById('set-volume').addEventListener('input', (e) => {
      state.settings.volume = parseInt(e.target.value, 10);
      db.save();
    });

    document.getElementById('set-vibrate').addEventListener('change', (e) => {
      state.settings.vibrate = e.target.checked;
      db.save();
    });

    document.getElementById('set-fontsize').addEventListener('change', (e) => {
      state.settings.fontSize = e.target.value;
      db.save();
      applySettings();
    });

    document.getElementById('set-lang').addEventListener('change', (e) => {
      state.settings.lang = e.target.value;
      db.save();
      showToast("Language changed successfully.");
    });

    // Backup & restore bindings
    document.getElementById('btn-backup-data').addEventListener('click', exportDataBackup);
    
    document.getElementById('btn-restore-trigger').addEventListener('click', () => {
      document.getElementById('file-restore-input').click();
    });
    
    document.getElementById('file-restore-input').addEventListener('change', importDataBackup);

    // E. CALENDAR HEADER PREV/NEXT MONTH
    document.getElementById('btn-cal-prev').addEventListener('click', () => {
      calCurrentMonth--;
      if (calCurrentMonth < 0) {
        calCurrentMonth = 11;
        calCurrentYear--;
      }
      renderCalendar();
    });

    document.getElementById('btn-cal-next').addEventListener('click', () => {
      calCurrentMonth++;
      if (calCurrentMonth > 11) {
        calCurrentMonth = 0;
        calCurrentYear++;
      }
      renderCalendar();
    });

    // F. REPORTS RANGE FILTER CHIPS
    document.querySelectorAll('.range-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.range-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderReports();
      });
    });

    // G. TASKS LIST TABS AND FILTERS
    document.querySelectorAll('.task-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.task-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        renderTasksList();
      });
    });

    document.getElementById('filter-category').addEventListener('change', renderTasksList);
    document.getElementById('filter-priority').addEventListener('change', renderTasksList);

    // Hydrate filters categories selector in Tasks View
    const filterCatSelector = document.getElementById('filter-category');
    Object.entries(CATEGORIES).forEach(([key, cat]) => {
      const opt = document.createElement('option');
      opt.value = key;
      opt.innerText = `${cat.emoji} ${cat.label}`;
      filterCatSelector.appendChild(opt);
    });

    // H. PROFILE DEEP LINK CHANNELS
    document.getElementById('prof-btn-usertype').addEventListener('click', () => {
      router.navigateToScreen('screen-onboarding');
    });

    document.getElementById('prof-btn-notifications').addEventListener('click', () => {
      router.navigateToView('view-history');
      renderHistoryLogs();
    });

    document.getElementById('btn-back-history').addEventListener('click', () => {
      router.navigateToView('view-profile');
    });

    document.getElementById('btn-notification-history-toggle').addEventListener('click', () => {
      router.navigateToView('view-history');
      renderHistoryLogs();
    });

    // Sub profile sections completed / missed
    document.getElementById('prof-btn-completed').addEventListener('click', () => {
      router.navigateToView('view-tasks');
      document.querySelectorAll('.task-tab').forEach(t => t.classList.remove('active'));
      document.querySelector('.task-tab[data-tab="completed"]').classList.add('active');
      renderTasksList();
    });

    document.getElementById('prof-btn-missed').addEventListener('click', () => {
      router.navigateToView('view-tasks');
      document.querySelectorAll('.task-tab').forEach(t => t.classList.remove('active'));
      document.querySelector('.task-tab[data-tab="missed"]').classList.add('active');
      renderTasksList();
    });

    document.getElementById('prof-btn-settings').addEventListener('click', () => {
      router.navigateToView('view-settings');
    });

    document.getElementById('btn-back-settings').addEventListener('click', () => {
      router.navigateToView('view-profile');
    });

    document.getElementById('prof-btn-logout').addEventListener('click', () => {
      if (confirm("Are you sure you want to log out? All offline progress data is saved locally on this browser.")) {
        router.navigateToScreen('screen-splash');
      }
    });

    // About application deep links
    document.getElementById('btn-about-app').addEventListener('click', () => {
      router.navigateToView('view-about');
    });

    document.getElementById('btn-back-about').addEventListener('click', () => {
      router.navigateToView('view-settings');
    });

    // Profile photo upload mock
    document.getElementById('btn-edit-avatar').addEventListener('click', () => {
      document.getElementById('profile-avatar-input').click();
    });

    document.getElementById('profile-avatar-input').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = function(evt) {
        state.user.avatar = evt.target.result;
        db.save();
        renderProfile();
        showToast("Profile avatar updated successfully!");
      };
      reader.readAsDataURL(file);
    });

    // Dashboard quick stats badges tabs shortcuts
    document.querySelectorAll('.stat-badge').forEach(badge => {
      badge.addEventListener('click', () => {
        const filter = badge.getAttribute('data-tab-filter');
        router.navigateToView('view-tasks');
        document.querySelectorAll('.task-tab').forEach(t => t.classList.remove('active'));
        document.querySelector(`.task-tab[data-tab="${filter}"]`).classList.add('active');
        renderTasksList();
      });
    });
  }

  function renderHistoryLogs() {
    const list = document.getElementById('history-logs-container');
    list.innerHTML = '';

    if (state.notificationHistory.length === 0) {
      list.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">🔔</div>
          <h4>No notifications logged</h4>
          <p>History logs of your alarm notifications will appear here.</p>
        </div>
      `;
      return;
    }

    state.notificationHistory.forEach(log => {
      const cat = CATEGORIES[log.category] || CATEGORIES.others;
      const card = document.createElement('div');
      card.className = 'history-card';
      
      const badgeText = log.type;
      let badgeClass = `history-badge-${log.type}`;

      card.innerHTML = `
        <div class="history-card-icon">${cat.emoji}</div>
        <div class="history-card-info">
          <h5>${log.reminderName}</h5>
          <p>${log.timestamp}</p>
        </div>
        <span class="history-card-badge ${badgeClass}">${badgeText}</span>
      `;
      list.appendChild(card);
    });
  }

  // 14. INITIALIZATION ENTRY POINT
  function init() {
    // Enable AudioContext on first user click/touch
    const enableAudio = () => {
      synthEngine.init();
      document.body.removeEventListener('click', enableAudio);
      document.body.removeEventListener('touchstart', enableAudio);
    };
    document.body.addEventListener('click', enableAudio);
    document.body.addEventListener('touchstart', enableAudio);

    // Set default selected date calendar configs
    const today = new Date();
    calCurrentMonth = today.getMonth();
    calCurrentYear = today.getFullYear();
    state.selectedDate = getLocalDateString(today);

    // Load local storage databases
    const dataLoaded = db.load();
    
    // Bind UI actions
    bindUIEvents();
    
    // Bind Realtime searches
    setupSearch();
    
    // Start interval alarm system
    startScheduler();

    if (dataLoaded) {
      // Direct jump to main application shell if profile already created
      applySettings();
      router.navigateToScreen('app-shell');
      router.navigateToView(state.activeView || 'view-dashboard');
      showToast("Welcome back!", "👋");
    } else {
      // Show onboarding splash sequence
      router.navigateToScreen('screen-splash');
    }

    // Perform background sync with PHP backend
    db.loadFromServer().then(synced => {
      if (synced) {
        applySettings();
        if (state.user && state.user.name) {
          router.navigateToScreen('app-shell');
          router.navigateToView(state.activeView || 'view-dashboard');
        }
      }
    });

    // Register PWA Service Worker for offline installation
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js')
        .then(reg => console.log('LifeSync PWA: Service Worker registered successfully', reg.scope))
        .catch(err => console.error('LifeSync PWA: Service Worker registration failed', err));
    }
  }

  // Run app on page load
  window.addEventListener('DOMContentLoaded', init);

})();
