import React, { useState, useEffect, useRef } from 'react';
import { Calendar, Clock, Plus, X, Check, Edit2, Trash2, Play, Pause, RotateCcw, ChevronLeft, ChevronRight, Home, BarChart3, Timer, Bell } from 'lucide-react';

const ProductivityApp = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [theme, setTheme] = useState('light');
  const [commandInput, setCommandInput] = useState('');
  const [showThemeMenu, setShowThemeMenu] = useState(false);
  
  // Calendar & Reminders State
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [events, setEvents] = useState([]);
  const [showEventModal, setShowEventModal] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  
  // Day Tracker State
  const [activities, setActivities] = useState([]);
  const [trackerView, setTrackerView] = useState('today');
  const [selectedTrackerDate, setSelectedTrackerDate] = useState(new Date());
  const [showAddAlarmModal, setShowAddAlarmModal] = useState(false);
  const [showAllEventsModal, setShowAllEventsModal] = useState(false);
  const [selectedEventDetail, setSelectedEventDetail] = useState(null);
  const [showCustomTimerModal, setShowCustomTimerModal] = useState(false);
  const [showRecurringModal, setShowRecurringModal] = useState(false);
  const [showCustomFocusModal, setShowCustomFocusModal] = useState(false);
  const [savedRecurringTimers, setSavedRecurringTimers] = useState([]);
  
  // Timer State
  const [timerMode, setTimerMode] = useState('timer');
  const [timerValue, setTimerValue] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerInitial, setTimerInitial] = useState(300);
  const [alarms, setAlarms] = useState([]);
  const [focusSession, setFocusSession] = useState(null);
  const [laps, setLaps] = useState([]);
  
  const timerInterval = useRef(null);
  const alarmCheckInterval = useRef(null);

  const themes = {
    light: {
      bg: 'bg-gray-50',
      card: 'bg-white',
      text: 'text-gray-900',
      textSecondary: 'text-gray-600',
      border: 'border-gray-200',
      hover: 'hover:bg-gray-100',
      accent: 'bg-blue-500',
      accentHover: 'hover:bg-blue-600',
      name: '☀️ Light',
      icon: ''
    },
    dark: {
      bg: 'bg-gray-900',
      card: 'bg-gray-800',
      text: 'text-gray-100',
      textSecondary: 'text-gray-400',
      border: 'border-gray-700',
      hover: 'hover:bg-gray-700',
      accent: 'bg-blue-600',
      accentHover: 'hover:bg-blue-700',
      name: '🌙 Dark',
      icon: ''
    },
    
    forest: {
      bg: 'bg-gradient-to-br from-green-100 to-emerald-100',
      card: 'bg-white',
      text: 'text-green-900',
      textSecondary: 'text-green-700',
      border: 'border-green-200',
      hover: 'hover:bg-green-50',
      accent: 'bg-green-600',
      accentHover: 'hover:bg-green-700',
      name: '🌲 Forest',
      icon: ''
    },
    lavender: {
      bg: 'bg-gradient-to-br from-purple-100 to-pink-100',
      card: 'bg-white',
      text: 'text-purple-900',
      textSecondary: 'text-purple-600',
      border: 'border-purple-200',
      hover: 'hover:bg-purple-50',
      accent: 'bg-gradient-to-r from-purple-500 to-pink-500',
      accentHover: 'hover:from-purple-600 hover:to-pink-600',
      name: '💜 Lavender',
      icon: ''
    },
    midnight: {
      bg: 'bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900',
      card: 'bg-slate-800',
      text: 'text-slate-100',
      textSecondary: 'text-purple-300',
      border: 'border-slate-700',
      hover: 'hover:bg-slate-700',
      accent: 'bg-gradient-to-r from-indigo-500 to-purple-500',
      accentHover: 'hover:from-indigo-600 hover:to-purple-600',
      name: '🌌 Midnight',
      icon: ''
    },
    neon: {
      bg: 'bg-gradient-to-br from-gray-900 via-purple-900 to-violet-900',
      card: 'bg-gray-800 border-2 border-purple-500',
      text: 'text-purple-100',
      textSecondary: 'text-purple-300',
      border: 'border-purple-500',
      hover: 'hover:bg-gray-700',
      accent: 'bg-gradient-to-r from-fuchsia-500 to-purple-500',
      accentHover: 'hover:from-fuchsia-600 hover:to-purple-600',
      name: '⚡ Neon',
      icon: ''
    },
    cherry: {
      bg: 'bg-gradient-to-br from-rose-100 to-red-100',
      card: 'bg-white',
      text: 'text-rose-900',
      textSecondary: 'text-rose-600',
      border: 'border-rose-200',
      hover: 'hover:bg-rose-50',
      accent: 'bg-gradient-to-r from-rose-500 to-red-500',
      accentHover: 'hover:from-rose-600 hover:to-red-600',
      name: '🍒 Cherry',
      icon: ''
    },
   
    cosmic: {
      bg: 'bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900',
      card: 'bg-indigo-800 bg-opacity-50',
      text: 'text-purple-100',
      textSecondary: 'text-purple-300',
      border: 'border-purple-500',
      hover: 'hover:bg-indigo-700',
      accent: 'bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500',
      accentHover: 'hover:from-pink-600 hover:via-purple-600 hover:to-indigo-600',
      name: '🌠 Cosmic',
      icon: ''
    },
    autumn: {
      bg: 'bg-gradient-to-br from-amber-100 to-orange-100',
      card: 'bg-white',
      text: 'text-amber-900',
      textSecondary: 'text-amber-700',
      border: 'border-amber-200',
      hover: 'hover:bg-amber-50',
      accent: 'bg-gradient-to-r from-amber-500 to-orange-600',
      accentHover: 'hover:from-amber-600 hover:to-orange-700',
      name: '🍂 Autumn',
      icon: ''
    }, 
    storm: {
    bg: 'bg-gradient-to-br from-slate-800 to-gray-900',
    card: 'bg-slate-700',
    text: 'text-slate-100',
    textSecondary: 'text-slate-400',
    border: 'border-slate-600',
    hover: 'hover:bg-slate-600',
    accent: 'bg-gradient-to-r from-slate-500 to-gray-500',
    accentHover: 'hover:from-slate-600 hover:to-gray-600',
    name: '⛈ Storm',
    icon: ''
  },
    halloween: {
    bg: 'bg-gradient-to-br from-red-900 via-black to-gray-900',
    card: 'bg-black border-2 border-red-600',
    text: 'text-red-100',
    textSecondary: 'text-red-400',
    border: 'border-red-600',
    hover: 'hover:bg-red-900 hover:bg-opacity-30',
    accent: 'bg-gradient-to-r from-red-600 to-red-800',
    accentHover: 'hover:from-red-700 hover:to-red-900',
    name: '🎃 halloween',
    icon: '',
    customStyle: 'relative overflow-hidden before:content-["₡"] before:absolute before:opacity-10 before:text-6xl before:rotate-12 before:top-4 before:right-4'
  }
  };

  const currentTheme = themes[theme];

  // Event colors
  const eventColors = [
    { name: 'Blue', value: 'bg-blue-500', text: 'text-blue-500' },
    { name: 'Red', value: 'bg-red-500', text: 'text-red-500' },
    { name: 'Green', value: 'bg-green-500', text: 'text-green-500' },
    { name: 'Purple', value: 'bg-purple-500', text: 'text-purple-500' },
    { name: 'Orange', value: 'bg-orange-500', text: 'text-orange-500' },
    { name: 'Pink', value: 'bg-pink-500', text: 'text-pink-500' }
  ];

  const eventTypes = ['Meeting', 'Birthday', 'Work', 'Study', 'Fitness', 'Medication', 'Appointment', 'Other'];
  const activityCategories = ['Work', 'Study', 'Gym', 'Sleep', 'Walk', 'Custom'];

  // Timer Effects
  useEffect(() => {
    if (timerRunning) {
      timerInterval.current = setInterval(() => {
        setTimerValue(prev => {
          if (timerMode === 'timer' && prev <= 0) {
            setTimerRunning(false);
            playNotification();
            return 0;
          } else if (timerMode === 'timer') {
            return prev - 1;
          } else {
            return prev + 1;
          }
        });
      }, 1000);
    } else {
      if (timerInterval.current) clearInterval(timerInterval.current);
    }
    return () => {
      if (timerInterval.current) clearInterval(timerInterval.current);
    };
  }, [timerRunning, timerMode]);

  // Focus Timer Effect
  useEffect(() => {
    if (focusSession && focusSession.running) {
      const interval = setInterval(() => {
        setFocusSession(prev => {
          if (prev.timeLeft <= 0) {
            playNotification();
            
            // Handle recurring timers
            if (prev.isRecurring) {
              return {
                ...prev,
                timeLeft: prev.workDuration,
                completedCycles: prev.completedCycles + 1
              };
            }
            
            // Handle regular focus timers
            if (prev.phase === 'work') {
              return {
                ...prev,
                phase: 'break',
                timeLeft: prev.breakDuration,
                completedCycles: prev.completedCycles + 1
              };
            } else {
              return {
                ...prev,
                phase: 'work',
                timeLeft: prev.workDuration
              };
            }
          }
          return { ...prev, timeLeft: prev.timeLeft - 1 };
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [focusSession?.running]);

  // Alarm Check Effect
  useEffect(() => {
    // Request notification permission on mount
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
    }

    alarmCheckInterval.current = setInterval(() => {
      const now = new Date();
      const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
      
      alarms.forEach(alarm => {
        if (alarm.enabled && alarm.time === currentTime && !alarm.triggered) {
          playNotification();
          if ('Notification' in window && Notification.permission === 'granted') {
            new Notification('Alarm', {
              body: `${alarm.label} - ${alarm.time}`,
              icon: '⏰',
              requireInteraction: true
            });
          }
          // Mark alarm as triggered to prevent repeated notifications
          setAlarms(prev => prev.map(a => 
            a.id === alarm.id ? { ...a, triggered: true } : a
          ));
          
          // Reset triggered status after 1 minute
          setTimeout(() => {
            setAlarms(prev => prev.map(a => 
              a.id === alarm.id ? { ...a, triggered: false } : a
            ));
          }, 60000);
        }
      });
    }, 1000);

    return () => {
      if (alarmCheckInterval.current) clearInterval(alarmCheckInterval.current);
    };
  }, [alarms]);

  const playNotification = () => {
    // Play sound
    const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBStlyO3WjTMIHm7A7+OZSA0PVKXh8bllHAU7kdb0z3opBSh+zPDckTwKF2G56+mhTgwKS6Ld8r1rIAUrlc3v15EwCB9tw/DllzsNEFSp4vC5ZBwGPJPY8dGAKQYpfsrw3I4+ChdhtO3ppU0MC0uh3vO/bCAHKpPM8diRMQkebs/w5JQ9DRBUq+LwuWEcBz2T2fLSgSkHKX/K8NyOPgoXYbHt7KRMDAterubzwm0hBiuUy+/akiwLH27R8OKTPQ0RV63i8LlgGwc+ldn00oEpBymAyPHbjj0LGGCw7e2jSwwLX67n9MRsIQcrls7v25MrDBxv0vDik0ENElau4fG7YRsGPpbZ9NOBKQY=');
    audio.play().catch(() => {});
    
    // Show browser notification
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('Productivity Suite', {
        body: 'Timer completed!',
        icon: '⏰',
        badge: '⏰'
      });
    }
  };

  // Command Parser
  const parseCommand = (cmd) => {
    if (!cmd || cmd.trim() === '') return;
    
    const lower = cmd.toLowerCase().trim();
    
    if (currentPage === 'calendar') {
      parseCalendarCommand(lower);
    } else if (currentPage === 'tracker') {
      parseTrackerCommand(lower);
    } else if (currentPage === 'timer') {
      parseTimerCommand(lower);
    }
    
    setCommandInput('');
  };

  const parseCalendarCommand = (cmd) => {
    // "set a reminder for day after tomorrow for a meeting at 3 PM"
    const dateMatch = cmd.match(/(today|tomorrow|day after tomorrow|(\d{1,2})\/(\d{1,2}))/);
    const timeMatch = cmd.match(/(\d{1,2})\s*(am|pm|:\d{2})/i);
    const typeMatch = eventTypes.find(type => cmd.includes(type.toLowerCase()));
    
    if (dateMatch && timeMatch) {
      let eventDate = new Date();
      
      if (dateMatch[1] === 'tomorrow') {
        eventDate.setDate(eventDate.getDate() + 1);
      } else if (dateMatch[1] === 'day after tomorrow') {
        eventDate.setDate(eventDate.getDate() + 2);
      } else if (dateMatch[2] && dateMatch[3]) {
        eventDate.setMonth(parseInt(dateMatch[2]) - 1);
        eventDate.setDate(parseInt(dateMatch[3]));
      }
      
      const hour = parseInt(timeMatch[1]);
      const isPM = cmd.includes('pm');
      eventDate.setHours(isPM && hour !== 12 ? hour + 12 : hour === 12 && !isPM ? 0 : hour);
      eventDate.setMinutes(0);
      
      const newEvent = {
        id: Date.now(),
        title: typeMatch || 'Event',
        date: eventDate,
        type: typeMatch || 'Other',
        color: eventColors[0].value,
        completed: false,
        notes: cmd
      };
      
      setEvents([...events, newEvent]);
    }
  };

  const parseTrackerCommand = (cmd) => {
    // "I slept for 8 hours, studied for 4 hours, worked for 6 hours"
    const activities = [];
    const regex = /(\w+)\s+for\s+(\d+)\s+hours?/g;
    let match;
    
    while ((match = regex.exec(cmd)) !== null) {
      const category = match[1].charAt(0).toUpperCase() + match[1].slice(1);
      const hours = parseInt(match[2]);
      
      activities.push({
        id: Date.now() + Math.random(),
        date: new Date(),
        category: activityCategories.includes(category) ? category : 'Custom',
        customName: !activityCategories.includes(category) ? category : '',
        hours: hours,
        notes: ''
      });
    }
    
    if (activities.length > 0) {
      setActivities([...activities, ...activities]);
    }
    
    // "Show me yesterday's log"
    if (cmd.includes('yesterday')) {
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      setSelectedTrackerDate(yesterday);
      setTrackerView('today');
    }
  };

  const parseTimerCommand = (cmd) => {
    // "Set a timer for 5 minutes"
    const timerMatch = cmd.match(/timer for (\d+)\s*(minute|min|second|sec|hour)/i);
    if (timerMatch) {
      let seconds = parseInt(timerMatch[1]);
      const unit = timerMatch[2].toLowerCase();
      
      if (unit.startsWith('min')) seconds *= 60;
      else if (unit.startsWith('hour')) seconds *= 3600;
      
      setTimerMode('timer');
      setTimerValue(seconds);
      setTimerInitial(seconds);
      setTimerRunning(true);
    }
    
    // "Start a 25/5 Pomodoro session"
    const pomodoroMatch = cmd.match(/(\d+)\/(\d+)\s*pomodoro/i);
    if (pomodoroMatch) {
      const work = parseInt(pomodoroMatch[1]) * 60;
      const breakTime = parseInt(pomodoroMatch[2]) * 60;
      
      setFocusSession({
        type: 'pomodoro',
        workDuration: work,
        breakDuration: breakTime,
        timeLeft: work,
        phase: 'work',
        running: true,
        completedCycles: 0
      });
      setTimerMode('focus');
    }
  };

  // Calendar Functions
  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    return { daysInMonth, startingDayOfWeek };
  };

  const getEventsForDate = (date) => {
    return events.filter(event => {
      const eventDate = new Date(event.date);
      return eventDate.toDateString() === date.toDateString();
    });
  };

  const addEvent = (eventData) => {
    if (editingEvent) {
      setEvents(events.map(e => e.id === editingEvent.id ? { ...eventData, id: editingEvent.id } : e));
      setEditingEvent(null);
    } else {
      setEvents([...events, { ...eventData, id: Date.now() }]);
    }
    setShowEventModal(false);
  };

  const deleteEvent = (id) => {
    setEvents(events.filter(e => e.id !== id));
  };

  const toggleEventComplete = (id) => {
    setEvents(events.map(e => e.id === id ? { ...e, completed: !e.completed } : e));
  };

  // Custom Timer Modal
  const CustomTimerModal = ({ onClose, onSet }) => {
    const [minutes, setMinutes] = useState('5');

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className={`${currentTheme.card} rounded-xl p-6 max-w-md w-full`}>
          <div className="flex items-center justify-between mb-6">
            <h3 className={`text-xl font-bold ${currentTheme.text}`}>Set Custom Timer</h3>
            <button onClick={onClose} className={`p-2 rounded-lg ${currentTheme.hover}`}>
              <X size={20} />
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className={`block text-sm font-medium ${currentTheme.text} mb-2`}>
                Time in Minutes
              </label>
              <input
                type="number"
                step="0.25"
                min="0.25"
                value={minutes}
                onChange={(e) => setMinutes(e.target.value)}
                className={`w-full px-4 py-3 text-2xl text-center rounded-lg ${currentTheme.card} ${currentTheme.border} border ${currentTheme.text}`}
                placeholder="5"
                autoFocus
              />
              <p className={`text-xs ${currentTheme.textSecondary} mt-2`}>
                Examples: 5 = 5 minutes | 1.5 = 1m 30s | 0.5 = 30 seconds
              </p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={onClose}
                className={`flex-1 px-4 py-2 rounded-lg ${currentTheme.hover} ${currentTheme.text}`}
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  const num = parseFloat(minutes);
                  if (num > 0) {
                    onSet(num);
                    onClose();
                  } else {
                    alert('Please enter a positive number');
                  }
                }}
                className={`flex-1 px-4 py-2 rounded-lg bg-purple-500 text-white hover:bg-purple-600`}
              >
                Set Timer
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Recurring Timer Modal
  const RecurringTimerModal = ({ onClose, onSet, fromHome }) => {
    const [minutes, setMinutes] = useState('30');
    const [startTime, setStartTime] = useState('08:00');
    const [endTime, setEndTime] = useState('20:00');
    const [timerName, setTimerName] = useState('');
    const [saveTimer, setSaveTimer] = useState(false);

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className={`${currentTheme.card} rounded-xl p-6 max-w-md w-full max-h-[90vh] overflow-y-auto`}>
          <div className="flex items-center justify-between mb-6">
            <h3 className={`text-xl font-bold ${currentTheme.text}`}>Set Recurring Timer</h3>
            <button onClick={onClose} className={`p-2 rounded-lg ${currentTheme.hover}`}>
              <X size={20} />
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className={`block text-sm font-medium ${currentTheme.text} mb-2`}>
                Timer Name (Optional)
              </label>
              <input
                type="text"
                value={timerName}
                onChange={(e) => setTimerName(e.target.value)}
                className={`w-full px-4 py-2 rounded-lg ${currentTheme.card} ${currentTheme.border} border ${currentTheme.text}`}
                placeholder="e.g., Water Reminder"
              />
            </div>

            <div>
              <label className={`block text-sm font-medium ${currentTheme.text} mb-2`}>
                Repeat Every (minutes)
              </label>
              <input
                type="number"
                min="1"
                value={minutes}
                onChange={(e) => setMinutes(e.target.value)}
                className={`w-full px-4 py-3 text-2xl text-center rounded-lg ${currentTheme.card} ${currentTheme.border} border ${currentTheme.text}`}
                placeholder="30"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={`block text-sm font-medium ${currentTheme.text} mb-2`}>
                  Start Time
                </label>
                <input
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className={`w-full px-4 py-2 rounded-lg ${currentTheme.card} ${currentTheme.border} border ${currentTheme.text}`}
                />
              </div>
              <div>
                <label className={`block text-sm font-medium ${currentTheme.text} mb-2`}>
                  End Time
                </label>
                <input
                  type="time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className={`w-full px-4 py-2 rounded-lg ${currentTheme.card} ${currentTheme.border} border ${currentTheme.text}`}
                />
              </div>
            </div>

            <div className="flex items-center gap-2 p-3 bg-blue-50 dark:bg-blue-900 rounded-lg">
              <input
                type="checkbox"
                id="saveTimer"
                checked={saveTimer}
                onChange={(e) => setSaveTimer(e.target.checked)}
                className="w-4 h-4"
              />
              <label htmlFor="saveTimer" className={`text-sm ${currentTheme.text} cursor-pointer`}>
                Save this timer for later use
              </label>
            </div>

            <div className={`text-xs ${currentTheme.textSecondary} p-3 bg-gray-100 dark:bg-gray-800 rounded-lg`}>
              Timer will ring every {minutes} minutes from {startTime} to {endTime}
            </div>

            <div className="flex gap-2 pt-4">
              <button
                onClick={onClose}
                className={`flex-1 px-4 py-2 rounded-lg ${currentTheme.hover} ${currentTheme.text}`}
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  const num = parseInt(minutes);
                  if (num > 0) {
                    onSet(num, startTime, endTime, timerName, saveTimer);
                    onClose();
                  } else {
                    alert('Please enter a positive number');
                  }
                }}
                className={`flex-1 px-4 py-2 rounded-lg bg-indigo-500 text-white hover:bg-indigo-600`}
              >
                Start Timer
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Custom Focus Modal
  const CustomFocusModal = ({ onClose, onSet }) => {
    const [workMinutes, setWorkMinutes] = useState('50');
    const [breakMinutes, setBreakMinutes] = useState('10');

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className={`${currentTheme.card} rounded-xl p-6 max-w-md w-full`}>
          <div className="flex items-center justify-between mb-6">
            <h3 className={`text-xl font-bold ${currentTheme.text}`}>Custom Focus Session</h3>
            <button onClick={onClose} className={`p-2 rounded-lg ${currentTheme.hover}`}>
              <X size={20} />
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className={`block text-sm font-medium ${currentTheme.text} mb-2`}>
                Work Duration (minutes)
              </label>
              <input
                type="number"
                min="1"
                value={workMinutes}
                onChange={(e) => setWorkMinutes(e.target.value)}
                className={`w-full px-4 py-3 text-xl text-center rounded-lg ${currentTheme.card} ${currentTheme.border} border ${currentTheme.text}`}
                placeholder="50"
              />
            </div>

            <div>
              <label className={`block text-sm font-medium ${currentTheme.text} mb-2`}>
                Break Duration (minutes)
              </label>
              <input
                type="number"
                min="1"
                value={breakMinutes}
                onChange={(e) => setBreakMinutes(e.target.value)}
                className={`w-full px-4 py-3 text-xl text-center rounded-lg ${currentTheme.card} ${currentTheme.border} border ${currentTheme.text}`}
                placeholder="10"
              />
            </div>

            <div className="flex gap-2 pt-4">
              <button
                onClick={onClose}
                className={`flex-1 px-4 py-2 rounded-lg ${currentTheme.hover} ${currentTheme.text}`}
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  const work = parseInt(workMinutes);
                  const breakTime = parseInt(breakMinutes);
                  if (work > 0 && breakTime > 0) {
                    onSet(work, breakTime);
                    onClose();
                  } else {
                    alert('Please enter positive numbers for both fields');
                  }
                }}
                className={`flex-1 px-4 py-2 rounded-lg bg-green-500 text-white hover:bg-green-600`}
              >
                Start Session
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Add Alarm Modal Component
  const AddAlarmModal = ({ onClose, onSave }) => {
    const [hours, setHours] = useState('07');
    const [minutes, setMinutes] = useState('00');
    const [label, setLabel] = useState('Alarm');

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className={`${currentTheme.card} rounded-xl p-6 max-w-md w-full`}>
          <div className="flex items-center justify-between mb-6">
            <h3 className={`text-xl font-bold ${currentTheme.text}`}>Set New Alarm</h3>
            <button onClick={onClose} className={`p-2 rounded-lg ${currentTheme.hover}`}>
              <X size={20} />
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className={`block text-sm font-medium ${currentTheme.text} mb-2`}>Time</label>
              <div className="flex gap-3 items-center justify-center">
                <input
                  type="number"
                  min="0"
                  max="23"
                  value={hours}
                  onChange={(e) => setHours(e.target.value.padStart(2, '0'))}
                  className={`w-24 px-4 py-3 text-center text-3xl font-bold rounded-lg ${currentTheme.card} ${currentTheme.border} border ${currentTheme.text}`}
                />
                <span className="text-3xl font-bold">:</span>
                <input
                  type="number"
                  min="0"
                  max="59"
                  value={minutes}
                  onChange={(e) => setMinutes(e.target.value.padStart(2, '0'))}
                  className={`w-24 px-4 py-3 text-center text-3xl font-bold rounded-lg ${currentTheme.card} ${currentTheme.border} border ${currentTheme.text}`}
                />
              </div>
            </div>

            <div>
              <label className={`block text-sm font-medium ${currentTheme.text} mb-2`}>Label</label>
              <input
                type="text"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                className={`w-full px-4 py-2 rounded-lg ${currentTheme.card} ${currentTheme.border} border ${currentTheme.text}`}
                placeholder="Alarm label"
              />
            </div>

            <div className="flex gap-2 pt-4">
              <button
                onClick={onClose}
                className={`flex-1 px-4 py-2 rounded-lg ${currentTheme.hover} ${currentTheme.text}`}
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  onSave({
                    id: Date.now(),
                    time: `${hours.padStart(2, '0')}:${minutes.padStart(2, '0')}`,
                    enabled: true,
                    label: label,
                    triggered: false
                  });
                  onClose();
                }}
                className={`flex-1 px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600`}
              >
                Set Alarm
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // All Events Modal
  const AllEventsModal = ({ onClose }) => {
    const allEvents = [...events].sort((a, b) => new Date(a.date) - new Date(b.date));

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className={`${currentTheme.card} rounded-xl p-6 max-w-3xl w-full max-h-[80vh] overflow-y-auto`}>
          <div className="flex items-center justify-between mb-6">
            <h3 className={`text-2xl font-bold ${currentTheme.text}`}>All Events & Reminders</h3>
            <button onClick={onClose} className={`p-2 rounded-lg ${currentTheme.hover}`}>
              <X size={20} />
            </button>
          </div>

          <div className="space-y-2">
            {allEvents.length === 0 ? (
              <p className={`text-center py-8 ${currentTheme.textSecondary}`}>No events or reminders</p>
            ) : (
              allEvents.map(event => (
                <div
                  key={event.id}
                  className={`flex items-center justify-between p-4 rounded-lg ${currentTheme.hover} group border ${currentTheme.border}`}
                >
                  <div className="flex items-center gap-3 flex-1">
                    <div className={`w-3 h-3 rounded-full ${event.color}`}></div>
                    <div className="flex-1">
                      <div className={`font-medium ${currentTheme.text} ${event.completed ? 'line-through opacity-50' : ''}`}>
                        {event.title}
                      </div>
                      <div className={`text-sm ${currentTheme.textSecondary}`}>
                        {new Date(event.date).toLocaleDateString('en-US', { 
                          weekday: 'short', 
                          month: 'short', 
                          day: 'numeric', 
                          year: 'numeric',
                          hour: 'numeric',
                          minute: '2-digit'
                        })} • {event.type}
                      </div>
                      {event.notes && (
                        <div className={`text-sm ${currentTheme.textSecondary} mt-1`}>{event.notes}</div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => toggleEventComplete(event.id)}
                      className={`p-2 rounded-lg ${event.completed ? 'bg-green-500 text-white' : currentTheme.hover}`}
                    >
                      <Check size={16} />
                    </button>
                    <button
                      onClick={() => {
                        setEditingEvent(event);
                        setShowEventModal(true);
                        onClose();
                      }}
                      className={`p-2 rounded-lg ${currentTheme.hover} ${currentTheme.text}`}
                    >
                      <Edit2 size={16} />
                    </button>
                    <button
                      onClick={() => deleteEvent(event.id)}
                      className={`p-2 rounded-lg ${currentTheme.hover} text-red-500`}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    );
  };

  // Event Detail Modal
  const EventDetailModal = ({ event, onClose }) => {
    if (!event) return null;

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className={`${currentTheme.card} rounded-xl p-6 max-w-md w-full`}>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className={`w-4 h-4 rounded-full ${event.color}`}></div>
              <h3 className={`text-xl font-bold ${currentTheme.text}`}>{event.title}</h3>
            </div>
            <button onClick={onClose} className={`p-2 rounded-lg ${currentTheme.hover}`}>
              <X size={20} />
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className={`text-sm font-medium ${currentTheme.textSecondary}`}>Type</label>
              <p className={`${currentTheme.text} font-medium`}>{event.type}</p>
            </div>
            
            <div>
              <label className={`text-sm font-medium ${currentTheme.textSecondary}`}>Date & Time</label>
              <p className={`${currentTheme.text} font-medium`}>
                {new Date(event.date).toLocaleDateString('en-US', { 
                  weekday: 'long',
                  month: 'long', 
                  day: 'numeric', 
                  year: 'numeric',
                  hour: 'numeric',
                  minute: '2-digit'
                })}
              </p>
            </div>

            {event.notes && (
              <div>
                <label className={`text-sm font-medium ${currentTheme.textSecondary}`}>Notes</label>
                <p className={`${currentTheme.text}`}>{event.notes}</p>
              </div>
            )}

            <div>
              <label className={`text-sm font-medium ${currentTheme.textSecondary}`}>Status</label>
              <p className={`${currentTheme.text} font-medium`}>
                {event.completed ? '✓ Completed' : 'Pending'}
              </p>
            </div>

            <div className="flex gap-2 pt-4 border-t ${currentTheme.border}">
              <button
                onClick={() => {
                  toggleEventComplete(event.id);
                  onClose();
                }}
                className={`flex-1 px-4 py-2 rounded-lg ${event.completed ? 'bg-gray-500' : 'bg-green-500'} text-white hover:opacity-90`}
              >
                {event.completed ? 'Mark Incomplete' : 'Mark Complete'}
              </button>
              <button
                onClick={() => {
                  setEditingEvent(event);
                  setShowEventModal(true);
                  onClose();
                }}
                className={`px-4 py-2 rounded-lg ${currentTheme.accent} text-white ${currentTheme.accentHover}`}
              >
                <Edit2 size={18} />
              </button>
              <button
                onClick={() => {
                  if (confirm('Delete this event?')) {
                    deleteEvent(event.id);
                    onClose();
                  }
                }}
                className={`px-4 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600`}
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Day Tracker Functions
  const getActivitiesForDate = (date) => {
    return activities.filter(activity => {
      const activityDate = new Date(activity.date);
      return activityDate.toDateString() === date.toDateString();
    });
  };

  const getWeekActivities = (date) => {
    const weekStart = new Date(date);
    weekStart.setDate(date.getDate() - date.getDay());
    
    const weekData = [];
    for (let i = 0; i < 7; i++) {
      const day = new Date(weekStart);
      day.setDate(weekStart.getDate() + i);
      const dayActivities = getActivitiesForDate(day);
      
      weekData.push({
        date: day,
        activities: dayActivities,
        total: dayActivities.reduce((sum, a) => sum + a.hours, 0)
      });
    }
    return weekData;
  };

  const getMonthActivities = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    const monthData = [];
    for (let i = 1; i <= daysInMonth; i++) {
      const day = new Date(year, month, i);
      const dayActivities = getActivitiesForDate(day);
      
      monthData.push({
        date: day,
        activities: dayActivities,
        total: dayActivities.reduce((sum, a) => sum + a.hours, 0)
      });
    }
    return monthData;
  };

  const addActivity = (activity) => {
    setActivities([...activities, { ...activity, id: Date.now() }]);
  };

  // Timer Functions
  const formatTime = (seconds) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hrs > 0) {
      return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const startTimer = () => setTimerRunning(true);
  const pauseTimer = () => setTimerRunning(false);
  const resetTimer = () => {
    setTimerRunning(false);
    if (timerMode === 'timer') {
      setTimerValue(timerInitial);
    } else {
      setTimerValue(0);
      setLaps([]);
    }
  };

  const addLap = () => {
    setLaps([...laps, timerValue]);
  };

  // Navigation
  const NavBar = () => (
    <div className={`${currentTheme.card} ${currentTheme.border} border-b`}>
      <div className="flex items-center justify-between p-4">
        <h1 className={`text-2xl font-bold ${currentTheme.text}`}>Productivity Suite</h1>
        <div className="flex gap-2 relative">
          <button
            onClick={() => setShowThemeMenu(!showThemeMenu)}
            className={`px-4 py-2 rounded-lg ${currentTheme.hover} ${currentTheme.text} transition-colors`}
          >
             {currentTheme.name}
          </button>
          {showThemeMenu && (
            <div className={`absolute top-full right-0 mt-2 ${currentTheme.card} ${currentTheme.border} border rounded-lg shadow-lg z-50 min-w-[200px]`}>
              <div className="p-2 space-y-1">
                {Object.keys(themes).map((themeKey) => (
                  <button
                    key={themeKey}
                    onClick={() => {
                      setTheme(themeKey);
                      setShowThemeMenu(false);
                    }}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-colors flex items-center gap-3 ${
                      theme === themeKey 
                        ? `${themes[themeKey].accent} text-white` 
                        : `${currentTheme.hover} ${currentTheme.text}`
                    }`}
                  >
                    <span className="text-xl">{themes[themeKey].icon}</span>
                    <span className="font-medium">{themes[themeKey].name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="flex gap-1 px-4 pb-4">
        {[
          { id: 'home', icon: Home, label: 'Home' },
          { id: 'calendar', icon: Calendar, label: 'Calendar' },
          { id: 'tracker', icon: BarChart3, label: 'Tracker' },
          { id: 'timer', icon: Timer, label: 'Timers' }
        ].map(page => (
          <button
            key={page.id}
            onClick={() => setCurrentPage(page.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
              currentPage === page.id
                ? `${currentTheme.accent} text-white`
                : `${currentTheme.hover} ${currentTheme.text}`
            }`}
          >
            <page.icon size={18} />
            {page.label}
          </button>
        ))}
      </div>
    </div>
  );

  // Command Input Bar
  const CommandBar = React.memo(() => {
    const [localInput, setLocalInput] = React.useState('');

    const handleExecute = () => {
      if (!localInput || localInput.trim() === '') return;
      
      const lower = localInput.toLowerCase().trim();
      
      // Universal commands that work on any page
      if (lower.includes('timer for')) {
        const timerMatch = lower.match(/timer for (\d+)\s*(minute|min|second|sec|hour)/i);
        if (timerMatch) {
          let seconds = parseInt(timerMatch[1]);
          const unit = timerMatch[2].toLowerCase();
          
          if (unit.startsWith('min')) seconds *= 60;
          else if (unit.startsWith('hour')) seconds *= 3600;
          
          setTimerMode('timer');
          setTimerValue(seconds);
          setTimerInitial(seconds);
          setTimerRunning(true);
          setCurrentPage('timer');
          setLocalInput('');
          return;
        }
      }

      if (lower.includes('pomodoro')) {
        const pomodoroMatch = lower.match(/(\d+)\/(\d+)\s*pomodoro/i);
        if (pomodoroMatch) {
          const work = parseInt(pomodoroMatch[1]) * 60;
          const breakTime = parseInt(pomodoroMatch[2]) * 60;
          
          setFocusSession({
            type: 'pomodoro',
            workDuration: work,
            breakDuration: breakTime,
            timeLeft: work,
            phase: 'work',
            running: true,
            completedCycles: 0
          });
          setTimerMode('focus');
          setCurrentPage('timer');
          setLocalInput('');
          return;
        }
      }

      // Calendar commands
      if (lower.includes('reminder') || lower.includes('event') || lower.includes('meeting')) {
        const dateMatch = lower.match(/(today|tomorrow|day after tomorrow)/);
        const timeMatch = lower.match(/(\d{1,2})\s*(am|pm)/i);
        
        let eventDate = new Date();
        
        if (dateMatch) {
          if (dateMatch[1] === 'tomorrow') {
            eventDate.setDate(eventDate.getDate() + 1);
          } else if (dateMatch[1] === 'day after tomorrow') {
            eventDate.setDate(eventDate.getDate() + 2);
          }
        }
        
        if (timeMatch) {
          const hour = parseInt(timeMatch[1]);
          const isPM = lower.includes('pm');
          eventDate.setHours(isPM && hour !== 12 ? hour + 12 : hour === 12 && !isPM ? 0 : hour);
          eventDate.setMinutes(0);
        }
        
        let eventType = 'Other';
        if (lower.includes('meeting')) eventType = 'Meeting';
        else if (lower.includes('birthday')) eventType = 'Birthday';
        else if (lower.includes('work')) eventType = 'Work';
        else if (lower.includes('study')) eventType = 'Study';
        
        const newEvent = {
          id: Date.now(),
          title: eventType,
          date: eventDate,
          type: eventType,
          color: eventColors[0].value,
          completed: false,
          notes: localInput
        };
        
        setEvents([...events, newEvent]);
        setCurrentPage('calendar');
        setLocalInput('');
        return;
      }

      // Tracker commands
      if (lower.includes('slept') || lower.includes('studied') || lower.includes('worked') || lower.includes('gym')) {
        const newActivities = [];
        const regex = /(\w+)\s+(?:for\s+)?(\d+)\s+hours?/g;
        let match;
        
        while ((match = regex.exec(lower)) !== null) {
          const activityName = match[1].charAt(0).toUpperCase() + match[1].slice(1);
          const hours = parseInt(match[2]);
          
          let category = 'Custom';
          let customName = activityName;
          
          if (activityName === 'Slept' || activityName === 'Sleep') {
            category = 'Sleep';
            customName = '';
          } else if (activityName === 'Studied' || activityName === 'Study') {
            category = 'Study';
            customName = '';
          } else if (activityName === 'Worked' || activityName === 'Work') {
            category = 'Work';
            customName = '';
          } else if (activityName === 'Gym') {
            category = 'Gym';
            customName = '';
          }
          
          newActivities.push({
            id: Date.now() + Math.random(),
            date: new Date(),
            category: category,
            customName: customName,
            hours: hours,
            notes: ''
          });
        }
        
        if (newActivities.length > 0) {
          setActivities([...activities, ...newActivities]);
          setCurrentPage('tracker');
          setLocalInput('');
          return;
        }
      }

      // Alarm command
      if (lower.includes('alarm')) {
        const timeMatch = lower.match(/(\d{1,2}):(\d{2})|(\d{1,2})\s*(am|pm)/i);
        if (timeMatch) {
          let hours, mins;
          
          if (timeMatch[1] && timeMatch[2]) {
            // Format: 07:00
            hours = timeMatch[1].padStart(2, '0');
            mins = timeMatch[2];
          } else if (timeMatch[3] && timeMatch[4]) {
            // Format: 7 AM or 3 PM
            let hour = parseInt(timeMatch[3]);
            const isPM = timeMatch[4].toLowerCase() === 'pm';
            if (isPM && hour !== 12) hour += 12;
            if (!isPM && hour === 12) hour = 0;
            hours = hour.toString().padStart(2, '0');
            mins = '00';
          }
          
          if (hours && mins) {
            setAlarms([...alarms, {
              id: Date.now(),
              time: `${hours}:${mins}`,
              enabled: true,
              label: 'Alarm',
              triggered: false
            }]);
            setTimerMode('alarm');
            setCurrentPage('timer');
            setLocalInput('');
            return;
          }
        }
      }

      setLocalInput('');
    };

    return (
      <div className={`sticky top-0 z-40 p-4 ${currentTheme.card} ${currentTheme.border} border-b shadow-sm`}>
        <div className="max-w-7xl mx-auto">
          <div className="flex gap-3 items-center">
            <div className="flex-1 relative">
              <input
                type="text"
                value={localInput}
                onChange={(e) => setLocalInput(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleExecute();
                  }
                }}
                placeholder="Type a command: 'Set reminder for tomorrow at 3 PM' or 'I studied for 4 hours' or 'Timer for 5 minutes'"
                className="w-full px-5 py-3 rounded-xl border-2 border-gray-300 focus:border-blue-500 focus:outline-none text-rose-900 bg-white placeholder-gray-500 text-base shadow-sm"
                autoComplete="off"
                spellCheck="false"
              />
            </div>
            <button
              onClick={handleExecute}
              className="px-8 py-3 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-semibold transition-all shadow-sm hover:shadow-md whitespace-nowrap"
            >
              Execute
            </button>
          </div>
          <div className={`mt-2 text-xs ${currentTheme.textSecondary} flex flex-wrap gap-x-4 gap-y-1`}>
            
            <span>"Set reminder tomorrow at 3 PM"</span>
            <span>"I slept 8 hours, studied 4 hours"</span>
            <span>"Timer for 25 minutes"</span>
            <span>"Start 25/5 pomodoro"</span>
            
            <span>"Set alarm at 7 AM"</span>
          </div>
        </div>
      </div>
    );
  });

  // Home Page
  const HomePage = () => {
    const todayEvents = getEventsForDate(new Date());
    const todayActivities = getActivitiesForDate(new Date());
    const todayTotal = todayActivities.reduce((sum, a) => sum + a.hours, 0);

    const focusPresets = [
      { name: 'Pomodoro', work: 25, break: 5, icon: '🍅', color: 'from-red-500 to-orange-500' },
      { name: 'Deep Work', work: 90, break: 20, icon: '🎯', color: 'from-blue-500 to-cyan-500' },
      { name: 'Short Sprint', work: 15, break: 3, icon: '⚡', color: 'from-yellow-500 to-orange-500' },
      { name: 'Ultra Focus', work: 120, break: 30, icon: '🔥', color: 'from-purple-500 to-pink-500' }
    ];

    return (
      <div className="p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className={`${currentTheme.card} rounded-xl p-6 ${currentTheme.border} border`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className={`text-lg font-semibold ${currentTheme.text}`}>Today's Events</h3>
              <Calendar className={currentTheme.textSecondary} size={20} />
            </div>
            <div className="space-y-2">
              {todayEvents.length === 0 ? (
                <p className={currentTheme.textSecondary}>No events today</p>
              ) : (
                todayEvents.slice(0, 3).map(event => (
                  <div key={event.id} className={`flex items-center gap-2 p-2 rounded-lg ${currentTheme.hover}`}>
                    <div className={`w-2 h-2 rounded-full ${event.color}`}></div>
                    <span className={currentTheme.text}>{event.title}</span>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className={`${currentTheme.card} rounded-xl p-6 ${currentTheme.border} border`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className={`text-lg font-semibold ${currentTheme.text}`}>Today's Activities</h3>
              <BarChart3 className={currentTheme.textSecondary} size={20} />
            </div>
            <div className="space-y-2">
              <div className={`text-3xl font-bold ${currentTheme.text}`}>{todayTotal}h</div>
              <p className={currentTheme.textSecondary}>{todayActivities.length} activities logged</p>
            </div>
          </div>

          <div className={`${currentTheme.card} rounded-xl p-6 ${currentTheme.border} border`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className={`text-lg font-semibold ${currentTheme.text}`}>Quick Timer</h3>
              <Timer className={currentTheme.textSecondary} size={20} />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  setTimerMode('timer');
                  setTimerValue(300);
                  setTimerInitial(300);
                  setTimerRunning(true);
                  setCurrentPage('timer');
                }}
                className={`px-4 py-2 rounded-lg ${currentTheme.accent} text-white ${currentTheme.accentHover}`}
              >
                5 min
              </button>
              <button
                onClick={() => {
                  setTimerMode('timer');
                  setTimerValue(600);
                  setTimerInitial(600);
                  setTimerRunning(true);
                  setCurrentPage('timer');
                }}
                className={`px-4 py-2 rounded-lg ${currentTheme.accent} text-white ${currentTheme.accentHover}`}
              >
                10 min
              </button>
              <button
                onClick={() => {
                  setTimerMode('timer');
                  setTimerValue(900);
                  setTimerInitial(900);
                  setTimerRunning(true);
                  setCurrentPage('timer');
                }}
                className={`px-4 py-2 rounded-lg ${currentTheme.accent} text-white ${currentTheme.accentHover}`}
              >
                15 min
              </button>
              <button
                onClick={() => {
                  setTimerMode('timer');
                  setTimerValue(1500);
                  setTimerInitial(1500);
                  setTimerRunning(true);
                  setCurrentPage('timer');
                }}
                className={`px-4 py-2 rounded-lg ${currentTheme.accent} text-white ${currentTheme.accentHover}`}
              >
                25 min
              </button>
            </div>
          </div>
        </div>

        {/* Focus Timer Presets */}
        <div className={`${currentTheme.card} rounded-xl p-6 ${currentTheme.border} border`}>
          <h3 className={`text-lg font-semibold ${currentTheme.text} mb-4 flex items-center gap-2`}>
            <span>🎯</span> Quick Focus Sessions
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {focusPresets.map((preset, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setFocusSession({
                    type: preset.name.toLowerCase(),
                    workDuration: preset.work * 60,
                    breakDuration: preset.break * 60,
                    timeLeft: preset.work * 60,
                    phase: 'work',
                    running: true,
                    completedCycles: 0
                  });
                  setTimerMode('focus');
                  setCurrentPage('timer');
                }}
                className={`p-5 rounded-xl bg-gradient-to-br ${preset.color} text-white hover:scale-105 transition-transform text-left`}
              >
                <div className="text-3xl mb-2">{preset.icon}</div>
                <div className="font-bold text-lg mb-1">{preset.name}</div>
                <div className="text-sm opacity-90">{preset.work}min work + {preset.break}min break</div>
              </button>
            ))}
          </div>
        </div>

        {/* Recurring Timer Section */}
        <div className={`${currentTheme.card} rounded-xl p-6 ${currentTheme.border} border`}>
  <h3 className={`text-lg font-semibold ${currentTheme.text} mb-4 flex items-center gap-2`}>
    <span>🔄</span> Recurring Timer
  </h3>
  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
    <button
      onClick={() => {
        setCurrentPage('timer'); // Navigate to timer page first
        setTimeout(() => {
          setShowRecurringModal(true); // Then show the modal
        }, 100);
      }}
      className="p-5 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 text-white hover:scale-105 transition-transform cursor-pointer"
    >
      <div className="text-2xl mb-2">⏰</div>
      <div className="font-bold">Custom Recurring</div>
      <div className="text-sm opacity-90">Set your own interval</div>
    </button>
    
    <button
      onClick={() => {
        setCurrentPage('timer'); // Navigate to timer page first
        setTimeout(() => {
          setFocusSession({
            type: 'water-reminder',
            workDuration: 30 * 60,
            breakDuration: 0,
            timeLeft: 30 * 60,
            phase: 'work',
            running: true,
            completedCycles: 0,
            isRecurring: true
          });
          setTimerMode('focus');
        }, 100);
      }}
      className={`p-5 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 text-white hover:scale-105 transition-transform cursor-pointer`}
    >
      <div className="text-2xl mb-2">💧</div>
      <div className="font-bold">Water Reminder</div>
      <div className="text-sm opacity-90">Every 30 minutes</div>
    </button>

    <button
      onClick={() => {
        setCurrentPage('timer'); // Navigate to timer page first
        setTimeout(() => {
          setFocusSession({
            type: 'hourly',
            workDuration: 60 * 60,
            breakDuration: 0,
            timeLeft: 60 * 60,
            phase: 'work',
            running: true,
            completedCycles: 0,
            isRecurring: true
          });
          setTimerMode('focus');
        }, 100);
      }}
      className={`p-5 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 text-white hover:scale-105 transition-transform cursor-pointer`}
    >
      <div className="text-2xl mb-2">🕐</div>
      <div className="font-bold">Hourly Bell</div>
      <div className="text-sm opacity-90">Every 60 minutes</div>
    </button>
  </div>
</div>

        <div className={`${currentTheme.card} rounded-xl p-6 ${currentTheme.border} border`}>
          <h3 className={`text-lg font-semibold ${currentTheme.text} mb-4`}>Quick Actions</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button
              onClick={() => {
                setCurrentPage('calendar');
                setShowEventModal(true);
              }}
              className={`p-4 rounded-lg ${currentTheme.hover} ${currentTheme.text} text-left transition-colors`}
            >
              <Plus className="mb-2" size={20} />
              <div className={`font-medium ${currentTheme.text}`}>Add Event</div>
            </button>
            <button
              onClick={() => setCurrentPage('tracker')}
              className={`p-4 rounded-lg ${currentTheme.hover} ${currentTheme.text} text-left transition-colors`}
            >
              <BarChart3 className="mb-2" size={20} />
              <div className="font-medium">Log Activity</div>
            </button>
            <button
              onClick={() => setCurrentPage('timer')}
              className={`p-4 rounded-lg ${currentTheme.hover} ${currentTheme.text} text-left transition-colors`}
            >
              <Timer className="mb-2" size={20} />
              <div className="font-medium">Start Timer</div>
            </button>
            <button
              onClick={() => setCurrentPage('calendar')}
              className={`p-4 rounded-lg ${currentTheme.hover} ${currentTheme.text} text-left transition-colors`}
            >
              <Calendar className="mb-2" size={20} />
              <div className="font-medium">View Calendar</div>
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Calendar Page
  const CalendarPage = () => {
    const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentDate);
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    return (
      <div className="p-6">
        <div className={`${currentTheme.card} rounded-xl ${currentTheme.border} border overflow-hidden`}>
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between mb-6">
              <h2 className={`text-2xl font-bold ${currentTheme.text}`}>
                {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </h2>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    const newDate = new Date(currentDate);
                    newDate.setMonth(newDate.getMonth() - 1);
                    setCurrentDate(newDate);
                  }}
                  className={`p-2 rounded-lg ${currentTheme.hover} ${currentTheme.text}`}
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={() => setCurrentDate(new Date())}
                  className={`px-4 py-2 rounded-lg ${currentTheme.hover} ${currentTheme.text}`}
                >
                  Today
                </button>
                <button
                  onClick={() => {
                    const newDate = new Date(currentDate);
                    newDate.setMonth(newDate.getMonth() + 1);
                    setCurrentDate(newDate);
                  }}
                  className={`p-2 rounded-lg ${currentTheme.hover} ${currentTheme.text}`}
                >
                  <ChevronRight size={20} />
                </button>
                <button
                  onClick={() => setShowAllEventsModal(true)}
                  className={`px-4 py-2 rounded-lg bg-purple-500 text-white hover:bg-purple-600 flex items-center gap-2 ml-2`}
                >
                  <Calendar size={18} />
                  All Events
                </button>
                <button
                  onClick={() => {
                    setShowEventModal(true);
                    setEditingEvent(null);
                  }}
                  className={`px-4 py-2 rounded-lg ${currentTheme.accent} text-white ${currentTheme.accentHover} flex items-center gap-2`}
                >
                  <Plus size={18} />
                  Add Event
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-2 mb-2">
        {days.map(day => (
    <div
      key={day}
      className={`
        text-center font-semibold ${currentTheme.textSecondary} py-2 border-2 border rounded-xl`}
    >
      {day}
    </div>
  ))}
</div>

          </div>

          <div className="p-6">
            <div className="grid grid-cols-7 gap-2">
              {Array.from({ length: startingDayOfWeek }).map((_, i) => (
                <div key={`empty-${i}`} className="aspect-square"></div>
              ))}
              
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const day = i + 1;
                const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
                const dayEvents = getEventsForDate(date);
                const isToday = date.toDateString() === new Date().toDateString();
                const isSelected = date.toDateString() === selectedDate.toDateString();

                return (
                 <div
  key={day}
  onClick={() => setSelectedDate(date)}
  onDoubleClick={() => {
    const dayEvents = getEventsForDate(date);
    if (dayEvents.length === 1) {
      setSelectedEventDetail(dayEvents[0]);
    } else if (dayEvents.length > 1) {
      setSelectedDate(date);
    }
  }}
  className={`
    aspect-square 
    p-2 
    cursor-pointer 
    transition-all 
    flex flex-col items-center    /* centers inner content horizontally */
    border-2 border        /* white border on every square */
    rounded-xl                    /* round edges */
    justify-start                 /* puts day number at the top */
    ${isToday ? 'ring-2 ring-blue-500' : ''}
    ${isSelected ? currentTheme.accent + ' text-white' : currentTheme.hover}
  `}
>
  <div className={`text-base font-bold mb-1 text-center  /* centered day number */
    ${isSelected ? 'text-white' : currentTheme.text}`}>
    {day}
  </div>

  <div className="w-full space-y-1 text-center">   {/* centers event text */}
    {dayEvents.slice(0, 2).map(event => (
      <div
        key={event.id}
        onClick={(e) => {
          e.stopPropagation();
          setSelectedEventDetail(event);
        }}
        className={`
          text-xs px-1 py-0.5 rounded 
          ${event.color} text-white truncate hover:scale-105 transition-transform
          ${event.completed ? 'opacity-50 line-through' : ''}
        `}
        title={event.title}
      >
        {event.title}
      </div>
    ))}

    {dayEvents.length > 2 && (
      <div className={`text-xs text-center ${currentTheme.textSecondary}`}>
        +{dayEvents.length - 2} more
      </div>
    )}
  </div>
</div>

                );
              })}
            </div>
          </div>
        </div>

        {/* Selected Date Events */}
        <div className={`mt-6 ${currentTheme.card} rounded-xl p-6 ${currentTheme.border} border`}>
          <h3 className={`text-lg font-semibold ${currentTheme.text} mb-4`}>
            Events for {selectedDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </h3>
          <div className="space-y-2">
            {getEventsForDate(selectedDate).length === 0 ? (
              <div className="text-center py-8">
                <p className={`${currentTheme.textSecondary} mb-4`}>No events on this date</p>
                <button
                  onClick={() => {
                    setShowEventModal(true);
                    setEditingEvent(null);
                  }}
                  className={`px-6 py-2 rounded-lg ${currentTheme.accent} text-white ${currentTheme.accentHover} inline-flex items-center gap-2`}
                >
                  <Plus size={18} />
                  Add Event for This Day
                </button>
              </div>
            ) : (
              getEventsForDate(selectedDate).map(event => (
                <div
                  key={event.id}
                  className={`flex items-center justify-between p-4 rounded-lg ${currentTheme.hover} group`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${event.color}`}></div>
                    <div>
                      <div className={`font-medium ${currentTheme.text} ${event.completed ? 'line-through opacity-50' : ''}`}>
                        {event.title}
                      </div>
                      <div className={`text-sm ${currentTheme.textSecondary}`}>
                        {new Date(event.date).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })} • {event.type}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => toggleEventComplete(event.id)}
                      className={`p-2 rounded-lg ${event.completed ? 'bg-green-500 text-white' : currentTheme.hover}`}
                    >
                      <Check size={16} />
                    </button>
                    <button
                      onClick={() => {
                        setEditingEvent(event);
                        setShowEventModal(true);
                      }}
                      className={`p-2 rounded-lg ${currentTheme.hover} ${currentTheme.text}`}
                    >
                      <Edit2 size={16} />
                    </button>
                    <button
                      onClick={() => deleteEvent(event.id)}
                      className={`p-2 rounded-lg ${currentTheme.hover} text-red-500`}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Event Modal */}
        {showEventModal && (
          <EventModal
            onClose={() => {
              setShowEventModal(false);
              setEditingEvent(null);
            }}
            onSave={addEvent}
            editEvent={editingEvent}
            selectedDate={selectedDate}
          />
        )}

        {/* All Events Modal */}
        {showAllEventsModal && (
          <AllEventsModal onClose={() => setShowAllEventsModal(false)} />
        )}

        {/* Event Detail Modal */}
        {selectedEventDetail && (
          <EventDetailModal
            event={selectedEventDetail}
            onClose={() => setSelectedEventDetail(null)}
          />
        )}
      </div>
    );
  };

  // Event Modal Component
  const EventModal = ({ onClose, onSave, editEvent, selectedDate }) => {
    const [formData, setFormData] = useState({
      title: editEvent?.title || '',
      date: editEvent?.date || selectedDate,
      type: editEvent?.type || 'Meeting',
      color: editEvent?.color || eventColors[0].value,
      notes: editEvent?.notes || '',
      completed: editEvent?.completed || false,
      recurring: editEvent?.recurring || false,
      recurringConfig: editEvent?.recurringConfig || {
        startTime: '08:00',
        endTime: '20:00',
        frequency: 60
      }
    });

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className={`${currentTheme.card} rounded-xl p-6 max-w-md w-full max-h-[90vh] overflow-y-auto`}>
          <div className="flex items-center justify-between mb-6">
            <h3 className={`text-xl font-bold ${currentTheme.text}`}>
              {editEvent ? 'Edit Event' : 'New Event'}
            </h3>
            <button onClick={onClose} className={`p-2 rounded-lg ${currentTheme.hover}`}>
              <X size={20} />
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className={`block text-sm font-medium ${currentTheme.text} mb-2`}>Title</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className={`w-full px-4 py-2 rounded-lg ${currentTheme.card} ${currentTheme.border} border ${currentTheme.text}`}
                placeholder="Event title"
              />
            </div>

            <div>
              <label className={`block text-sm font-medium ${currentTheme.text} mb-2`}>Type</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className={`w-full px-4 py-2 rounded-lg ${currentTheme.card} ${currentTheme.border} border ${currentTheme.text}`}
              >
                {eventTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div>
              <label className={`block text-sm font-medium ${currentTheme.text} mb-2`}>Date & Time</label>
              <input
                type="datetime-local"
                value={new Date(formData.date).toISOString().slice(0, 16)}
                onChange={(e) => setFormData({ ...formData, date: new Date(e.target.value) })}
                className={`w-full px-4 py-2 rounded-lg ${currentTheme.card} ${currentTheme.border} border ${currentTheme.text}`}
              />
            </div>

            <div>
              <label className={`block text-sm font-medium ${currentTheme.text} mb-2`}>Color</label>
              <div className="flex gap-2">
                {eventColors.map(color => (
                  <button
                    key={color.value}
                    onClick={() => setFormData({ ...formData, color: color.value })}
                    className={`w-10 h-10 rounded-lg ${color.value} ${
                      formData.color === color.value ? 'ring-2 ring-offset-2 ring-blue-500' : ''
                    }`}
                  />
                ))}
              </div>
            </div>

            <div>
              <label className={`block text-sm font-medium ${currentTheme.text} mb-2`}>Notes</label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className={`w-full px-4 py-2 rounded-lg ${currentTheme.card} ${currentTheme.border} border ${currentTheme.text}`}
                rows={3}
                placeholder="Additional details..."
              />
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={formData.recurring}
                onChange={(e) => setFormData({ ...formData, recurring: e.target.checked })}
                className="w-4 h-4"
              />
              <label className={`text-sm ${currentTheme.text}`}>Recurring reminder</label>
            </div>

            {formData.recurring && (
              <div className="space-y-3 pl-6 border-l-2 border-blue-500">
                <div>
                  <label className={`block text-xs font-medium ${currentTheme.textSecondary} mb-1`}>Start Time</label>
                  <input
                    type="time"
                    value={formData.recurringConfig.startTime}
                    onChange={(e) => setFormData({
                      ...formData,
                      recurringConfig: { ...formData.recurringConfig, startTime: e.target.value }
                    })}
                    className={`w-full px-3 py-1 rounded ${currentTheme.card} ${currentTheme.border} border text-sm`}
                  />
                </div>
                <div>
                  <label className={`block text-xs font-medium ${currentTheme.textSecondary} mb-1`}>End Time</label>
                  <input
                    type="time"
                    value={formData.recurringConfig.endTime}
                    onChange={(e) => setFormData({
                      ...formData,
                      recurringConfig: { ...formData.recurringConfig, endTime: e.target.value }
                    })}
                    className={`w-full px-3 py-1 rounded ${currentTheme.card} ${currentTheme.border} border text-sm`}
                  />
                </div>
                <div>
                  <label className={`block text-xs font-medium ${currentTheme.textSecondary} mb-1`}>Every (minutes)</label>
                  <input
                    type="number"
                    value={formData.recurringConfig.frequency}
                    onChange={(e) => setFormData({
                      ...formData,
                      recurringConfig: { ...formData.recurringConfig, frequency: parseInt(e.target.value) }
                    })}
                    className={`w-full px-3 py-1 rounded ${currentTheme.card} ${currentTheme.border} border text-sm`}
                    min="1"
                  />
                </div>
              </div>
            )}

            <div className="flex gap-2 pt-4">
              <button
                onClick={onClose}
                className={`flex-1 px-4 py-2 rounded-lg ${currentTheme.hover} ${currentTheme.text}`}
              >
                Cancel
              </button>
              <button
                onClick={() => onSave(formData)}
                className={`flex-1 px-4 py-2 rounded-lg ${currentTheme.accent} text-white ${currentTheme.accentHover}`}
              >
                {editEvent ? 'Update' : 'Create'}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Day Tracker Page
  const TrackerPage = () => {
    const [showActivityModal, setShowActivityModal] = useState(false);

    const renderDayView = () => {
      const dayActivities = getActivitiesForDate(selectedTrackerDate);
      
      // Calculate hours by category
      const categoryTotals = {
        Work: 0,
        Study: 0,
        Gym: 0,
        Sleep: 0,
        Walk: 0,
        Custom: 0
      };
      
      dayActivities.forEach(activity => {
        if (activity.category === 'Custom' && activity.customName) {
          categoryTotals.Custom += activity.hours;
        } else {
          categoryTotals[activity.category] = (categoryTotals[activity.category] || 0) + activity.hours;
        }
      });
      
      const totalHours = Object.values(categoryTotals).reduce((sum, h) => sum + h, 0);

      const categoryColors = {
        Work: { bg: 'bg-blue-100', text: 'text-blue-600', dot: 'bg-blue-500' },
        Study: { bg: 'bg-purple-100', text: 'text-purple-600', dot: 'bg-purple-500' },
        Gym: { bg: 'bg-green-100', text: 'text-green-600', dot: 'bg-green-500' },
        Sleep: { bg: 'bg-indigo-100', text: 'text-indigo-600', dot: 'bg-indigo-500' },
        Walk: { bg: 'bg-teal-100', text: 'text-teal-600', dot: 'bg-teal-500' },
        Custom: { bg: 'bg-orange-100', text: 'text-orange-600', dot: 'bg-orange-500' }
      };

      return (
        <div className="space-y-6">
          {/* Header */}
          <div className={`${currentTheme.card} rounded-2xl p-6 ${currentTheme.border} border shadow-sm`}>
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <BarChart3 className="text-cyan-500" size={32} />
                  <h2 className={`text-3xl font-bold ${currentTheme.text}`}>Day Tracker</h2>
                </div>
                <p className={`text-sm ${currentTheme.textSecondary}`}>Log and visualize your daily activities</p>
              </div>
              <button
                onClick={() => setShowActivityModal(true)}
                className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-semibold transition-all shadow-sm hover:shadow-md flex items-center gap-2"
              >
                <Plus size={20} />
                Add Entry
              </button>
            </div>

            {/* Date Navigation */}
            <div className="flex items-center justify-center gap-3 mb-6">
              <button
                onClick={() => {
                  const newDate = new Date(selectedTrackerDate);
                  newDate.setDate(newDate.getDate() - 1);
                  setSelectedTrackerDate(newDate);
                }}
                className={`p-2 rounded-lg ${currentTheme.hover} transition-colors`}
              >
                <ChevronLeft size={20} />
              </button>
              <div className="flex gap-2">
                <button
                  onClick={() => setTrackerView('today')}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    trackerView === 'today' ? 'bg-gray-900 text-white' : `${currentTheme.hover} ${currentTheme.text}`
                  }`}
                >
                  Today
                </button>
                <button
                  onClick={() => setTrackerView('week')}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    trackerView === 'week' ? 'bg-gray-900 text-white' : `${currentTheme.hover} ${currentTheme.text}`
                  }`}
                >
                  This Week
                </button>
                <button
                  onClick={() => setTrackerView('month')}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    trackerView === 'month' ? 'bg-gray-900 text-white' : `${currentTheme.hover} ${currentTheme.text}`
                  }`}
                >
                  This Month
                </button>
              </div>
              <button
                onClick={() => {
                  const newDate = new Date(selectedTrackerDate);
                  newDate.setDate(newDate.getDate() + 1);
                  setSelectedTrackerDate(newDate);
                }}
                className={`p-2 rounded-lg ${currentTheme.hover} transition-colors`}
              >
                <ChevronRight size={20} />
              </button>
            </div>

            {/* Category Cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
              {Object.keys(categoryColors).map(category => (
                <div key={category} className={`${categoryColors[category].bg} rounded-xl p-4 border border-gray-200`}>
                  <div className="flex items-center gap-2 mb-2">
                    <div className={`w-3 h-3 rounded-full ${categoryColors[category].dot}`}></div>
                    <span className={`text-sm font-medium ${categoryColors[category].text}`}>{category}</span>
                  </div>
                  <div className={`text-2xl font-bold ${categoryColors[category].text}`}>
                    {categoryTotals[category].toFixed(1)}h
                  </div>
                </div>
              ))}
            </div>

            {/* Total Hours */}
            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-6 text-center">
              <p className="text-gray-600 text-sm mb-2">Total Hours</p>
              <p className="text-5xl font-bold text-cyan-500">{totalHours.toFixed(1)}h</p>
            </div>
          </div>

          {/* Recent Entries */}
          <div className={`${currentTheme.card} rounded-2xl p-6 ${currentTheme.border} border shadow-sm`}>
            <h3 className={`text-xl font-bold ${currentTheme.text} mb-4`}>Recent Entries</h3>
            <div className="space-y-3">
              {dayActivities.length === 0 ? (
                <div className="text-center py-12">
                  <p className={`${currentTheme.textSecondary} text-lg`}>No entries yet</p>
                </div>
              ) : (
                dayActivities.map(activity => {
                  const category = activity.category === 'Custom' ? 'Custom' : activity.category;
                  const colors = categoryColors[category];
                  const displayName = activity.category === 'Custom' ? activity.customName : activity.category;
                  
                  return (
                    <div key={activity.id} className={`flex items-center justify-between p-4 rounded-xl ${colors.bg} border border-gray-200 group`}>
                      <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full ${colors.dot}`}></div>
                        <div>
                          <div className={`font-semibold ${colors.text}`}>{displayName}</div>
                          {activity.notes && (
                            <div className={`text-sm ${currentTheme.textSecondary} mt-1`}>{activity.notes}</div>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className={`text-xl font-bold ${colors.text}`}>{activity.hours}h</div>
                        <button
                          onClick={() => setActivities(activities.filter(a => a.id !== activity.id))}
                          className="opacity-0 group-hover:opacity-100 p-2 rounded-lg hover:bg-red-100 text-red-500 transition-all"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      );
    };

    const renderWeekView = () => {
      const weekData = getWeekActivities(selectedTrackerDate);
      
      // Calculate category totals for the week
      const categoryTotals = {
        Work: 0,
        Study: 0,
        Gym: 0,
        Sleep: 0,
        Walk: 0,
        Custom: 0
      };
      
      let totalWeekHours = 0;
      let daysWithData = 0;
      
      weekData.forEach(day => {
        if (day.activities.length > 0) daysWithData++;
        day.activities.forEach(activity => {
          if (activity.category === 'Custom' && activity.customName) {
            categoryTotals.Custom += activity.hours;
          } else {
            categoryTotals[activity.category] = (categoryTotals[activity.category] || 0) + activity.hours;
          }
          totalWeekHours += activity.hours;
        });
      });

      const categoryColors = {
        Work: { bg: 'bg-blue-100', text: 'text-blue-600', dot: 'bg-blue-500' },
        Study: { bg: 'bg-purple-100', text: 'text-purple-600', dot: 'bg-purple-500' },
        Gym: { bg: 'bg-green-100', text: 'text-green-600', dot: 'bg-green-500' },
        Sleep: { bg: 'bg-indigo-100', text: 'text-indigo-600', dot: 'bg-indigo-500' },
        Walk: { bg: 'bg-teal-100', text: 'text-teal-600', dot: 'bg-teal-500' },
        Custom: { bg: 'bg-orange-100', text: 'text-orange-600', dot: 'bg-orange-500' }
      };

      return (
        <div className="space-y-6">
          {/* Header */}
          <div className={`${currentTheme.card} rounded-2xl p-6 ${currentTheme.border} border shadow-sm`}>
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <BarChart3 className="text-cyan-500" size={32} />
                  <h2 className={`text-3xl font-bold ${currentTheme.text}`}>Weekly Summary</h2>
                </div>
                <p className={`text-sm ${currentTheme.textSecondary}`}>
                  {weekData[0].date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - {weekData[6].date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </p>
              </div>
              <button
                onClick={() => setTrackerView('today')}
                className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-semibold transition-all shadow-sm hover:shadow-md"
              >
                Back to Today
              </button>
            </div>

            {/* Category Cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
              {Object.keys(categoryColors).map(category => (
                <div key={category} className={`${categoryColors[category].bg} rounded-xl p-4 border border-gray-200`}>
                  <div className="flex items-center gap-2 mb-2">
                    <div className={`w-3 h-3 rounded-full ${categoryColors[category].dot}`}></div>
                    <span className={`text-sm font-medium ${categoryColors[category].text}`}>{category}</span>
                  </div>
                  <div className={`text-2xl font-bold ${categoryColors[category].text}`}>
                    {categoryTotals[category].toFixed(1)}h
                  </div>
                  <div className={`text-xs ${categoryColors[category].text} mt-1`}>
                    Avg: {daysWithData > 0 ? (categoryTotals[category] / daysWithData).toFixed(1) : '0.0'}h/day
                  </div>
                </div>
              ))}
            </div>

            {/* Total Hours */}
            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-6 text-center mb-6">
              <p className="text-gray-600 text-sm mb-2">Total Week Hours</p>
              <p className="text-5xl font-bold text-cyan-500">{totalWeekHours.toFixed(1)}h</p>
              <p className="text-sm text-gray-600 mt-2">Average: {daysWithData > 0 ? (totalWeekHours / daysWithData).toFixed(1) : '0.0'}h per day</p>
            </div>

            {/* Daily Breakdown */}
            <div>
              <h4 className={`text-lg font-semibold ${currentTheme.text} mb-4`}>Daily Breakdown</h4>
              <div className="space-y-3">
                {weekData.map((day, idx) => (
                  <div key={idx} className={`p-4 rounded-xl ${currentTheme.hover} border ${currentTheme.border}`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className={`font-semibold ${currentTheme.text}`}>
                        {day.date.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}
                      </span>
                      <span className={`font-bold text-cyan-500`}>{day.total}h</span>
                    </div>
                    {day.activities.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-2">
                        {day.activities.map((activity, actIdx) => {
                          const category = activity.category === 'Custom' ? 'Custom' : activity.category;
                          const colors = categoryColors[category];
                          return (
                            <span key={actIdx} className={`text-xs px-2 py-1 rounded ${colors.bg} ${colors.text}`}>
                              {activity.category === 'Custom' ? activity.customName : activity.category}: {activity.hours}h
                            </span>
                          );
                        })}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    };

    const renderMonthView = () => {
      const monthData = getMonthActivities(selectedTrackerDate);
      
      // Calculate category totals for the month
      const categoryTotals = {
        Work: 0,
        Study: 0,
        Gym: 0,
        Sleep: 0,
        Walk: 0,
        Custom: 0
      };
      
      let totalMonthHours = 0;
      let daysWithData = 0;
      
      monthData.forEach(day => {
        if (day.activities.length > 0) daysWithData++;
        day.activities.forEach(activity => {
          if (activity.category === 'Custom' && activity.customName) {
            categoryTotals.Custom += activity.hours;
          } else {
            categoryTotals[activity.category] = (categoryTotals[activity.category] || 0) + activity.hours;
          }
          totalMonthHours += activity.hours;
        });
      });

      const categoryColors = {
        Work: { bg: 'bg-blue-100', text: 'text-blue-600', dot: 'bg-blue-500' },
        Study: { bg: 'bg-purple-100', text: 'text-purple-600', dot: 'bg-purple-500' },
        Gym: { bg: 'bg-green-100', text: 'text-green-600', dot: 'bg-green-500' },
        Sleep: { bg: 'bg-indigo-100', text: 'text-indigo-600', dot: 'bg-indigo-500' },
        Walk: { bg: 'bg-teal-100', text: 'text-teal-600', dot: 'bg-teal-500' },
        Custom: { bg: 'bg-orange-100', text: 'text-orange-600', dot: 'bg-orange-500' }
      };

      const weeks = [];
      let week = [];

      monthData.forEach((day, idx) => {
        if (idx === 0) {
          for (let i = 0; i < day.date.getDay(); i++) {
            week.push(null);
          }
        }
        week.push(day);
        if (week.length === 7 || idx === monthData.length - 1) {
          weeks.push([...week]);
          week = [];
        }
      });

      return (
        <div className="space-y-6">
          {/* Header */}
          <div className={`${currentTheme.card} rounded-2xl p-6 ${currentTheme.border} border shadow-sm`}>
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <BarChart3 className="text-cyan-500" size={32} />
                  <h2 className={`text-3xl font-bold ${currentTheme.text}`}>Monthly Summary</h2>
                </div>
                <p className={`text-sm ${currentTheme.textSecondary}`}>
                  {selectedTrackerDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                </p>
              </div>
              <button
                onClick={() => setTrackerView('today')}
                className="px-6 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-semibold transition-all shadow-sm hover:shadow-md"
              >
                Back to Today
              </button>
            </div>

            {/* Category Cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
              {Object.keys(categoryColors).map(category => (
                <div key={category} className={`${categoryColors[category].bg} rounded-xl p-4 border border-gray-200`}>
                  <div className="flex items-center gap-2 mb-2">
                    <div className={`w-3 h-3 rounded-full ${categoryColors[category].dot}`}></div>
                    <span className={`text-sm font-medium ${categoryColors[category].text}`}>{category}</span>
                  </div>
                  <div className={`text-2xl font-bold ${categoryColors[category].text}`}>
                    {categoryTotals[category].toFixed(1)}h
                  </div>
                  <div className={`text-xs ${categoryColors[category].text} mt-1`}>
                    Avg: {daysWithData > 0 ? (categoryTotals[category] / daysWithData).toFixed(1) : '0.0'}h/day
                  </div>
                </div>
              ))}
            </div>

            {/* Total Hours */}
            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-6 text-center mb-6">
              <p className="text-gray-600 text-sm mb-2">Total Month Hours</p>
              <p className="text-5xl font-bold text-cyan-500">{totalMonthHours.toFixed(1)}h</p>
              <p className="text-sm text-gray-600 mt-2">Average: {daysWithData > 0 ? (totalMonthHours / daysWithData).toFixed(1) : '0.0'}h per day</p>
            </div>

            {/* Calendar View */}
            <div>
              <h4 className={`text-lg font-semibold ${currentTheme.text} mb-4`}>Calendar View</h4>
              <div className="space-y-2">
                <div className="grid grid-cols-7 gap-2">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <div key={day} className={`text-center text-sm font-semibold ${currentTheme.textSecondary}`}>
                      {day}
                    </div>
                  ))}
                </div>
                {weeks.map((week, weekIdx) => (
                  <div key={weekIdx} className="grid grid-cols-7 gap-2">
                    {week.map((day, dayIdx) => (
                      <div
                        key={dayIdx}
                        className={`aspect-square p-2 rounded-lg ${day ? currentTheme.hover + ' border ' + currentTheme.border : ''} ${
                          day?.date.toDateString() === new Date().toDateString() ? 'ring-2 ring-cyan-500' : ''
                        }`}
                      >
                        {day && (
                          <>
                            <div className={`text-sm font-semibold ${currentTheme.text}`}>{day.date.getDate()}</div>
                            <div className={`text-xs font-bold ${day.total > 0 ? 'text-cyan-500' : currentTheme.textSecondary}`}>
                              {day.total > 0 ? `${day.total}h` : '-'}
                            </div>
                          </>
                        )}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );
    };

    return (
      <div className="p-6">
        {trackerView === 'today' && renderDayView()}
        {trackerView === 'week' && renderWeekView()}
        {trackerView === 'month' && renderMonthView()}

        {showActivityModal && (
          <ActivityModal
            onClose={() => setShowActivityModal(false)}
            onSave={(activity) => {
              addActivity(activity);
              setShowActivityModal(false);
            }}
          />
        )}
      </div>
    );
  };

  // Activity Modal
  const ActivityModal = ({ onClose, onSave }) => {
    const [formData, setFormData] = useState({
      category: 'Work',
      customName: '',
      hours: 1,
      notes: '',
      date: selectedTrackerDate
    });

    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className={`${currentTheme.card} rounded-xl p-6 max-w-md w-full`}>
          <div className="flex items-center justify-between mb-6">
            <h3 className={`text-xl font-bold ${currentTheme.text}`}>Log Activity</h3>
            <button onClick={onClose} className={`p-2 rounded-lg ${currentTheme.hover}`}>
              <X size={20} />
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <label className={`block text-sm font-medium ${currentTheme.text} mb-2`}>Date</label>
              <input
                type="date"
                value={formData.date.toISOString().split('T')[0]}
                onChange={(e) => setFormData({ ...formData, date: new Date(e.target.value) })}
                className={`w-full px-4 py-2 rounded-lg ${currentTheme.card} ${currentTheme.border} border ${currentTheme.text}`}
              />
            </div>

            <div>
              <label className={`block text-sm font-medium ${currentTheme.text} mb-2`}>Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className={`w-full px-4 py-2 rounded-lg ${currentTheme.card} ${currentTheme.border} border ${currentTheme.text}`}
              >
                {activityCategories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {formData.category === 'Custom' && (
              <div>
                <label className={`block text-sm font-medium ${currentTheme.text} mb-2`}>Activity Name</label>
                <input
                  type="text"
                  value={formData.customName}
                  onChange={(e) => setFormData({ ...formData, customName: e.target.value })}
                  className={`w-full px-4 py-2 rounded-lg ${currentTheme.card} ${currentTheme.border} border ${currentTheme.text}`}
                  placeholder="e.g., Reading, Cooking"
                />
              </div>
            )}

            <div>
              <label className={`block text-sm font-medium ${currentTheme.text} mb-2`}>Hours</label>
              <input
                type="number"
                value={formData.hours}
                onChange={(e) => setFormData({ ...formData, hours: parseFloat(e.target.value) })}
                className={`w-full px-4 py-2 rounded-lg ${currentTheme.card} ${currentTheme.border} border ${currentTheme.text}`}
                min="0.5"
                step="0.5"
              />
            </div>

            <div>
              <label className={`block text-sm font-medium ${currentTheme.text} mb-2`}>Notes (Optional)</label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className={`w-full px-4 py-2 rounded-lg ${currentTheme.card} ${currentTheme.border} border ${currentTheme.text}`}
                rows={2}
                placeholder="Additional details..."
              />
            </div>

            <div className="flex gap-2 pt-4">
              <button
                onClick={onClose}
                className={`flex-1 px-4 py-2 rounded-lg ${currentTheme.hover} ${currentTheme.text}`}
              >
                Cancel
              </button>
              <button
                onClick={() => onSave(formData)}
                className={`flex-1 px-4 py-2 rounded-lg ${currentTheme.accent} text-white ${currentTheme.accentHover}`}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Timer Page
  const TimerPage = () => {
    return (
      <div className="p-6">
        <div className="mb-6 flex gap-2">
          {['timer', 'stopwatch', 'alarm', 'focus'].map(mode => (
            <button
              key={mode}
              onClick={() => setTimerMode(mode)}
              className={`px-4 py-2 rounded-lg capitalize ${
                timerMode === mode ? `${currentTheme.accent} text-white` : `${currentTheme.hover} ${currentTheme.text}`
              }`}
            >
              {mode}
            </button>
          ))}
        </div>

        {timerMode === 'timer' && (
          <div className={`${currentTheme.card} rounded-xl p-8 ${currentTheme.border} border text-center`}>
            <div className={`text-6xl font-bold ${currentTheme.text} mb-8`}>
              {formatTime(timerValue)}
            </div>
            <div className="flex gap-4 justify-center mb-6 flex-wrap">
              <button
                onClick={() => setShowCustomTimerModal(true)}
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white font-bold transition-all shadow-lg hover:shadow-xl text-lg cursor-pointer"
              >
                ⚙️ Set Custom Time
              </button>
              {!timerRunning ? (
                <button
                  onClick={startTimer}
                  className={`px-6 py-3 rounded-lg ${currentTheme.accent} text-white ${currentTheme.accentHover} flex items-center gap-2`}
                >
                  <Play size={20} />
                  Start
                </button>
              ) : (
                <button
                  onClick={pauseTimer}
                  className={`px-6 py-3 rounded-lg ${currentTheme.accent} text-white ${currentTheme.accentHover} flex items-center gap-2`}
                >
                  <Pause size={20} />
                  Pause
                </button>
              )}
              <button
                onClick={resetTimer}
                className={`px-6 py-3 rounded-lg ${currentTheme.hover} ${currentTheme.text} flex items-center gap-2`}
              >
                <RotateCcw size={20} />
                Reset
              </button>
            </div>
            <div className={`mb-3 text-sm font-semibold ${currentTheme.textSecondary}`}>Quick Presets:</div>
            <div className="flex gap-2 justify-center flex-wrap">
              {[1, 5, 10, 15, 20, 25, 30, 45, 60].map(mins => (
                <button
                  key={mins}
                  onClick={() => {
                    setTimerValue(mins * 60);
                    setTimerInitial(mins * 60);
                  }}
                  className={`px-4 py-2 rounded-lg ${currentTheme.hover} ${currentTheme.text} hover:bg-blue-100 transition-colors`}
                >
                  {mins}m
                </button>
              ))}
            </div>
          </div>
        )}

        {timerMode === 'stopwatch' && (
          <div className={`${currentTheme.card} rounded-xl p-8 ${currentTheme.border} border text-center`}>
            <div className={`text-6xl font-bold ${currentTheme.text} mb-8`}>
              {formatTime(timerValue)}
            </div>
            <div className="flex gap-4 justify-center mb-6">
              {!timerRunning ? (
                <button
                  onClick={startTimer}
                  className={`px-6 py-3 rounded-lg ${currentTheme.accent} text-white ${currentTheme.accentHover} flex items-center gap-2`}
                >
                  <Play size={20} />
                  Start
                </button>
              ) : (
                <>
                  <button
                    onClick={pauseTimer}
                    className={`px-6 py-3 rounded-lg ${currentTheme.accent} text-white ${currentTheme.accentHover} flex items-center gap-2`}
                  >
                    <Pause size={20} />
                    Pause
                  </button>
                  <button
                    onClick={addLap}
                    className={`px-6 py-3 rounded-lg ${currentTheme.hover} ${currentTheme.text}`}
                  >
                    Lap
                  </button>
                </>
              )}
              <button
                onClick={resetTimer}
                className={`px-6 py-3 rounded-lg ${currentTheme.hover} ${currentTheme.text} flex items-center gap-2`}
              >
                <RotateCcw size={20} />
                Reset
              </button>
            </div>
            {laps.length > 0 && (
              <div className="mt-6 space-y-2">
                <h4 className={`font-semibold ${currentTheme.text} mb-2`}>Laps</h4>
                {laps.map((lap, idx) => (
                  <div key={idx} className={`flex justify-between px-4 py-2 rounded-lg ${currentTheme.hover}`}>
                    <span className={currentTheme.text}>Lap {idx + 1}</span>
                    <span className={currentTheme.text}>{formatTime(lap)}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {timerMode === 'focus' && (
          <div className="space-y-6">
            {!focusSession ? (
              <div className={`${currentTheme.card} rounded-xl p-8 ${currentTheme.border} border`}>
                <h3 className={`text-xl font-bold ${currentTheme.text} mb-6`}>Start Focus Session</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <button
                    onClick={() => setFocusSession({
                      type: 'pomodoro',
                      workDuration: 25 * 60,
                      breakDuration: 5 * 60,
                      timeLeft: 25 * 60,
                      phase: 'work',
                      running: true,
                      completedCycles: 0,
                      isRecurring: false
                    })}
                    className={`p-6 rounded-lg ${currentTheme.hover} text-left hover:scale-105 transition-transform cursor-pointer`}
                  >
                    <div className={`text-lg font-semibold ${currentTheme.text} mb-2`}>🍅 Pomodoro</div>
                    <div className={currentTheme.textSecondary}>25 min work + 5 min break</div>
                  </button>
                  
                  <button
                    onClick={() => setFocusSession({
                      type: 'deep-work',
                      workDuration: 90 * 60,
                      breakDuration: 20 * 60,
                      timeLeft: 90 * 60,
                      phase: 'work',
                      running: true,
                      completedCycles: 0,
                      isRecurring: false
                    })}
                    className={`p-6 rounded-lg ${currentTheme.hover} text-left hover:scale-105 transition-transform cursor-pointer`}
                  >
                    <div className={`text-lg font-semibold ${currentTheme.text} mb-2`}>🎯 Deep Work</div>
                    <div className={currentTheme.textSecondary}>90 min work + 20 min break</div>
                  </button>
                  
                  <button
                    onClick={() => setShowRecurringModal(true)}
                    className="p-6 rounded-lg bg-yellow-100 hover:bg-yellow-200 text-left hover:scale-105 transition-transform cursor-pointer border-2 border-yellow-400"
                  >
                    <div className="text-lg font-semibold text-yellow-900 mb-2">🔄 Recurring</div>
                    <div className="text-yellow-700">Set custom repeating interval</div>
                  </button>
                  
                  <button
                    onClick={() => setShowCustomFocusModal(true)}
                    className="p-6 rounded-lg bg-green-100 hover:bg-green-200 text-left hover:scale-105 transition-transform cursor-pointer border-2 border-green-400"
                  >
                    <div className="text-lg font-semibold text-green-900 mb-2">⚙️ Custom</div>
                    <div className="text-green-700">Set your own intervals</div>
                  </button>
                </div>
              </div>
            ) : (
              <div className={`${currentTheme.card} rounded-xl p-8 ${currentTheme.border} border text-center`}>
                <div className={`text-2xl font-semibold ${currentTheme.text} mb-4`}>
                  {focusSession.isRecurring ? '🔄 Recurring Timer' : focusSession.phase === 'work' ? '🎯 Work Time' : '☕ Break Time'}
                </div>
                <div className={`text-6xl font-bold ${currentTheme.text} mb-4`}>
                  {formatTime(focusSession.timeLeft)}
                </div>
                <div className={`text-lg ${currentTheme.textSecondary} mb-8`}>
                  Completed cycles: {focusSession.completedCycles}
                </div>
                <div className="flex gap-4 justify-center">
                  <button
                    onClick={() => setFocusSession({ ...focusSession, running: !focusSession.running })}
                    className={`px-6 py-3 rounded-lg ${currentTheme.accent} text-white ${currentTheme.accentHover} flex items-center gap-2`}
                  >
                    {focusSession.running ? <Pause size={20} /> : <Play size={20} />}
                    {focusSession.running ? 'Pause' : 'Resume'}
                  </button>
                  <button
                    onClick={() => {
                      setFocusSession({
                        ...focusSession,
                        timeLeft: focusSession.phase === 'work' ? focusSession.workDuration : focusSession.breakDuration,
                        running: false
                      });
                    }}
                    className={`px-6 py-3 rounded-lg ${currentTheme.hover} ${currentTheme.text} flex items-center gap-2`}
                  >
                    <RotateCcw size={20} />
                    Reset Phase
                  </button>
                  <button
                    onClick={() => setFocusSession(null)}
                    className={`px-6 py-3 rounded-lg ${currentTheme.hover} text-red-500 flex items-center gap-2`}
                  >
                    <X size={20} />
                    End Session
                  </button>
                </div>
                <div className="mt-6 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-blue-500 h-2 rounded-full transition-all"
                    style={{
                      width: `${((focusSession.phase === 'work' || focusSession.isRecurring ? focusSession.workDuration : focusSession.breakDuration) - focusSession.timeLeft) / (focusSession.phase === 'work' || focusSession.isRecurring ? focusSession.workDuration : focusSession.breakDuration) * 100}%`
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {timerMode === 'alarm' && (
          <div className="space-y-6">
            {/* Header */}
            <div className={`${currentTheme.card} rounded-2xl p-6 ${currentTheme.border} border shadow-sm`}>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <Bell className="text-red-500" size={32} />
                    <h2 className={`text-3xl font-bold ${currentTheme.text}`}>Alarms</h2>
                  </div>
                  <p className={`text-sm ${currentTheme.textSecondary}`}>Set alarms to remind you at specific times</p>
                </div>
                <button
                  onClick={() => setShowAddAlarmModal(true)}
                  className="px-6 py-3 rounded-xl bg-red-500 hover:bg-red-600 text-white font-semibold transition-all shadow-sm hover:shadow-md flex items-center gap-2"
                >
                  <Plus size={20} />
                  New Alarm
                </button>
              </div>

              {/* Quick Alarm Buttons */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                {[
                  { time: '06:00', label: '6:00 AM', icon: '🌅' },
                  { time: '07:00', label: '7:00 AM', icon: '☀️' },
                  { time: '08:00', label: '8:00 AM', icon: '🌞' },
                  { time: '12:00', label: '12:00 PM', icon: '🕛' }
                ].map(preset => (
                  <button
                    key={preset.time}
                    onClick={() => {
                      const exists = alarms.some(a => a.time === preset.time);
                      if (!exists) {
                        setAlarms([...alarms, {
                          id: Date.now(),
                          time: preset.time,
                          enabled: true,
                          label: preset.label,
                          triggered: false
                        }]);
                      }
                    }}
                    className={`p-4 rounded-xl ${currentTheme.hover} border ${currentTheme.border} text-center transition-all hover:scale-105`}
                  >
                    <div className="text-2xl mb-1">{preset.icon}</div>
                    <div className={`font-semibold ${currentTheme.text}`}>{preset.label}</div>
                  </button>
                ))}
              </div>

              {/* Alarms List */}
              <div className="space-y-3">
                {alarms.length === 0 ? (
                  <div className="text-center py-12 bg-gray-50 rounded-xl">
                    <Bell className="mx-auto mb-3 text-gray-300" size={48} />
                    <p className={`${currentTheme.textSecondary} text-lg mb-2`}>No alarms set</p>
                    <p className={`text-sm ${currentTheme.textSecondary}`}>
                      Click "New Alarm" to add one, or try: "Set alarm at 7 AM" in command bar
                    </p>
                  </div>
                ) : (
                  alarms.map(alarm => (
                    <div 
                      key={alarm.id} 
                      className={`p-5 rounded-xl transition-all ${
                        alarm.enabled 
                          ? 'bg-gradient-to-r from-red-50 to-orange-50 border-2 border-red-200' 
                          : 'bg-gray-50 border-2 border-gray-200 opacity-60'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className={`text-5xl font-bold ${alarm.enabled ? 'text-red-600' : 'text-gray-400'}`}>
                            {alarm.time}
                          </div>
                          <div>
                            <div className={`font-semibold text-lg ${alarm.enabled ? 'text-red-700' : 'text-gray-500'}`}>
                              {alarm.label}
                            </div>
                            <div className={`text-sm ${alarm.enabled ? 'text-red-600' : 'text-gray-400'}`}>
                              {alarm.enabled ? '✓ Active' : 'Disabled'}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          {/* Toggle Switch */}
                          <button
                            onClick={() => setAlarms(alarms.map(a =>
                              a.id === alarm.id ? { ...a, enabled: !a.enabled } : a
                            ))}
                            className={`relative w-16 h-8 rounded-full transition-all ${
                              alarm.enabled ? 'bg-red-500' : 'bg-gray-300'
                            }`}
                          >
                            <div className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform ${
                              alarm.enabled ? 'transform translate-x-8' : ''
                            }`}></div>
                          </button>
                          
                          {/* Edit Button */}
                          <button
                            onClick={() => {
                              const newLabel = prompt('Edit alarm label:', alarm.label);
                              if (newLabel) {
                                setAlarms(alarms.map(a =>
                                  a.id === alarm.id ? { ...a, label: newLabel } : a
                                ));
                              }
                            }}
                            className="p-3 rounded-xl hover:bg-white transition-all"
                          >
                            <Edit2 size={20} className={alarm.enabled ? 'text-red-600' : 'text-gray-400'} />
                          </button>
                          
                          {/* Delete Button */}
                          <button
                            onClick={() => {
                              if (confirm('Delete this alarm?')) {
                                setAlarms(alarms.filter(a => a.id !== alarm.id));
                              }
                            }}
                            className="p-3 rounded-xl hover:bg-red-100 transition-all"
                          >
                            <Trash2 size={20} className="text-red-500" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Info Card */}
            {alarms.length > 0 && (
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">
                <div className="flex items-start gap-3">
                  <Bell className="text-blue-500 mt-0.5" size={24} />
                  <div>
                    <p className="font-semibold text-blue-900 mb-2">Browser Notifications Enabled</p>
                    <p className="text-sm text-blue-700">
                      Alarms will trigger browser notifications at the scheduled time. Make sure you have allowed notifications for this site. Active alarms are shown with red borders.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Add Alarm Modal */}
        {showAddAlarmModal && (
          <AddAlarmModal
            onClose={() => setShowAddAlarmModal(false)}
            onSave={(alarm) => {
              setAlarms([...alarms, alarm]);
              setShowAddAlarmModal(false);
            }}
          />
        )}

        {/* Custom Timer Modal */}
        {showCustomTimerModal && (
          <CustomTimerModal
            onClose={() => setShowCustomTimerModal(false)}
            onSet={(mins) => {
              const seconds = Math.floor(mins * 60);
              setTimerValue(seconds);
              setTimerInitial(seconds);
            }}
          />
        )}

        {/* Recurring Timer Modal */}
        {showRecurringModal && (
          <RecurringTimerModal
            onClose={() => setShowRecurringModal(false)}
            fromHome={currentPage === 'home'}
            onSet={(mins, startTime, endTime, name, shouldSave) => {
              const newTimer = {
                type: 'recurring-timer',
                name: name,
                workDuration: mins * 60,
                breakDuration: 0,
                timeLeft: mins * 60,
                phase: 'work',
                running: true,
                completedCycles: 0,
                isRecurring: true,
                startTime: startTime,
                endTime: endTime
              };
              
              // Save timer if checkbox was checked
              if (shouldSave) {
                setSavedRecurringTimers([
                  ...savedRecurringTimers,
                  {
                    id: Date.now(),
                    name: name || 'Recurring Timer',
                    interval: mins,
                    startTime: startTime,
                    endTime: endTime
                  }
                ]);
              }
              
              // Start the timer
              setFocusSession(newTimer);
              setTimerMode('focus');
              // Don't change page if we're on home
            }}
          />
        )}

        {/* Custom Focus Modal */}
        {showCustomFocusModal && (
          <CustomFocusModal
            onClose={() => setShowCustomFocusModal(false)}
            onSet={(work, breakTime) => {
              setFocusSession({
                type: 'custom-focus',
                workDuration: work * 60,
                breakDuration: breakTime * 60,
                timeLeft: work * 60,
                phase: 'work',
                running: true,
                completedCycles: 0,
                isRecurring: false
              });
            }}
          />
        )}
      </div>
    );
  };

  return (
    <div className={`min-h-screen ${currentTheme.bg} transition-colors duration-300`}>
      <NavBar />
      <CommandBar />
      <div className="w-screen" onClick={() => setShowThemeMenu(false)}>
        {currentPage === 'home' && <HomePage />}
        {currentPage === 'calendar' && <CalendarPage />}
        {currentPage === 'tracker' && <TrackerPage />}
        {currentPage === 'timer' && <TimerPage />}
      </div>
    </div>
  );
};

export default ProductivityApp;