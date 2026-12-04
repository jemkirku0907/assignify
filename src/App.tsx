import { useCallback, useEffect, useRef, useState } from 'react';
import { IosApp } from './components/IosApp';
import { MarketingSite } from './components/MarketingSite';
import { DEFAULT_TASKS, INITIAL_NOTIFICATIONS } from './data/mockData';
import type { NotificationItem, ScreenId, SpaceCategory, TaskItem, ThemeMode } from './types';

const VALID_SCREENS: ScreenId[] = [
  'welcome',
  'home',
  'tasks',
  'academic',
  'templates',
  'detail',
  'notifications',
  'account',
];

function getInitialScreen(): { appMode: boolean; screen: ScreenId } {
  const hash = window.location.hash.slice(1) as ScreenId;
  if (VALID_SCREENS.includes(hash)) {
    return { appMode: true, screen: hash };
  }
  return { appMode: false, screen: 'welcome' };
}

function getInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem('assignifyTheme');
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore storage errors
  }
  return 'light';
}

function getInitialUserTasks(): TaskItem[] {
  try {
    const saved = JSON.parse(localStorage.getItem('assignifyTasks') || '[]') as Array<{
      name: string;
      category: SpaceCategory;
      date?: string;
    }>;
    return saved.map((t, idx) => ({
      id: `user-${idx}-${t.name}`,
      name: t.name,
      category: t.category,
      dueLabel: t.date || 'No due date',
      badge: 'New',
      badgeVariant: 'blue',
      isUserCreated: true,
    }));
  } catch {
    return [];
  }
}

export function App() {
  const initial = getInitialScreen();
  const [appMode, setAppMode] = useState<boolean>(initial.appMode);
  const [screen, setScreen] = useState<ScreenId>(initial.screen);
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [userTasks, setUserTasks] = useState<TaskItem[]>(getInitialUserTasks);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#000000' : '#f5f5f7');
    try {
      localStorage.setItem('assignifyTheme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToastMessage(null), 2400);
  }, []);

  const navigate = useCallback((nextScreen: ScreenId) => {
    setAppMode(true);
    setScreen(nextScreen);
    window.history.replaceState(null, '', `#${nextScreen}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const showSite = useCallback(() => {
    setAppMode(false);
    window.history.replaceState(null, '', window.location.pathname);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const addTask = useCallback((name: string, category: SpaceCategory, dueLabel: string) => {
    const newTask: TaskItem = {
      id: `user-${Date.now()}`,
      name,
      category,
      dueLabel,
      badge: 'New',
      badgeVariant: 'blue',
      isUserCreated: true,
    };
    setUserTasks((prev) => {
      const updated = [newTask, ...prev];
      try {
        localStorage.setItem(
          'assignifyTasks',
          JSON.stringify(updated.map((t) => ({ name: t.name, category: t.category, date: t.dueLabel }))),
        );
      } catch {
        // ignore storage errors
      }
      return updated;
    });
  }, []);

  const markAllRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    showToast('All notifications marked as read');
  }, [showToast]);

  const allTasks = [...userTasks, ...DEFAULT_TASKS];

  if (!appMode) {
    return (
      <MarketingSite
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenApp={navigate}
      />
    );
  }

  return (
    <IosApp
      screen={screen}
      theme={theme}
      tasks={allTasks}
      notifications={notifications}
      toastMessage={toastMessage}
      onNavigate={navigate}
      onShowSite={showSite}
      onToggleTheme={toggleTheme}
      onAddTask={addTask}
      onMarkAllRead={markAllRead}
      onShowToast={showToast}
    />
  );
}
