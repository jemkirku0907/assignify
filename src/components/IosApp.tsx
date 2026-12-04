import { useState, type FC, type FormEvent } from 'react';
import {
  Bell,
  BookOpen,
  Briefcase,
  Check,
  CheckCircle2,
  CheckSquare,
  ChevronLeft,
  Code2,
  Globe,
  GraduationCap,
  Heart,
  Home,
  Layers,
  LayoutGrid,
  List,
  Moon,
  MoreHorizontal,
  Plus,
  RotateCcw,
  Search,
  Sigma,
  Sun,
  User,
  Users,
} from 'lucide-react';
import { SUBJECTS, TEMPLATES } from '../data/mockData';
import type {
  NotificationItem,
  PillVariant,
  ScreenId,
  SpaceCategory,
  TaskItem,
  ThemeMode,
} from '../types';

interface IosAppProps {
  screen: ScreenId;
  theme: ThemeMode;
  tasks: TaskItem[];
  notifications: NotificationItem[];
  toastMessage: string | null;
  onNavigate: (screen: ScreenId) => void;
  onShowSite: () => void;
  onToggleTheme: () => void;
  onAddTask: (name: string, category: SpaceCategory, dueLabel: string) => void;
  onMarkAllRead: () => void;
  onShowToast: (message: string) => void;
}

const PILL_STYLES: Record<PillVariant, string> = {
  blue: 'bg-[#007aff]/12 text-[#007aff] dark:bg-[#0a84ff]/20 dark:text-[#409cff]',
  green: 'bg-[#34c759]/14 text-[#248a3d] dark:bg-[#30d158]/20 dark:text-[#30d158]',
  orange: 'bg-[#ff9500]/14 text-[#c97300] dark:bg-[#ff9f0a]/20 dark:text-[#ff9f0a]',
  red: 'bg-[#ff3b30]/12 text-[#ff3b30] dark:bg-[#ff453a]/20 dark:text-[#ff453a]',
};

const SUBJECT_TINTS = {
  blue: 'bg-[#007aff]/12 text-[#007aff] dark:bg-[#0a84ff]/20 dark:text-[#409cff]',
  indigo: 'bg-[#5856d6]/12 text-[#5856d6] dark:bg-[#5e5ce6]/20 dark:text-[#9f9dff]',
  green: 'bg-[#34c759]/14 text-[#248a3d] dark:bg-[#30d158]/20 dark:text-[#30d158]',
  orange: 'bg-[#ff9500]/14 text-[#c97300] dark:bg-[#ff9f0a]/20 dark:text-[#ff9f0a]',
  purple: 'bg-[#af52de]/12 text-[#af52de] dark:bg-[#bf5af2]/20 dark:text-[#d68aff]',
};

const StatusBar: FC = () => (
  <div className="relative z-10 flex h-[50px] items-center justify-between px-2.5 pt-2 text-[14px] font-semibold tracking-[-0.02em] tabular-nums">
    <span>9:41</span>
    <span className="flex items-center gap-1.5" aria-hidden="true">
      <svg viewBox="0 0 18 12" className="h-3 w-auto" fill="currentColor">
        <rect x="0" y="7" width="3" height="5" rx="1" />
        <rect x="5" y="5" width="3" height="7" rx="1" />
        <rect x="10" y="2.5" width="3" height="9.5" rx="1" />
        <rect x="15" y="0" width="3" height="12" rx="1" />
      </svg>
      <svg
        viewBox="0 0 16 12"
        className="h-3 w-auto"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      >
        <path d="M1.5 4.2a9.8 9.8 0 0 1 13 0" />
        <path d="M4.2 7a6 6 0 0 1 7.6 0" />
        <circle cx="8" cy="10.2" r="1" fill="currentColor" stroke="none" />
      </svg>
      <svg viewBox="0 0 25 12" className="h-3 w-auto" fill="none">
        <rect
          x=".75"
          y=".75"
          width="21"
          height="10.5"
          rx="3"
          stroke="currentColor"
          strokeWidth="1.2"
          opacity=".45"
        />
        <rect x="2.5" y="2.5" width="16" height="7" rx="1.6" fill="currentColor" />
        <path
          d="M23 4.2v3.6"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity=".5"
        />
      </svg>
    </span>
  </div>
);

interface BottomNavProps {
  active: 'home' | 'tasks' | 'templates' | 'account';
  onNavigate: (screen: ScreenId) => void;
}

const BottomNav: FC<BottomNavProps> = ({ active, onNavigate }) => {
  const items: Array<{ id: 'home' | 'tasks' | 'templates' | 'account'; label: string; Icon: typeof Home }> = [
    { id: 'home', label: 'Home', Icon: Home },
    { id: 'tasks', label: 'Tasks', Icon: CheckSquare },
    { id: 'templates', label: 'Templates', Icon: LayoutGrid },
    { id: 'account', label: 'Account', Icon: User },
  ];

  return (
    <nav
      aria-label="Primary tabs"
      className="absolute inset-x-0 bottom-0 z-10 grid h-[84px] grid-cols-4 items-start border-t border-black/10 bg-[#f9f9f9]/85 px-1.5 pt-2 pb-5 backdrop-blur-2xl backdrop-saturate-180 dark:border-white/12 dark:bg-[#1c1c1e]/85"
    >
      {items.map(({ id, label, Icon }) => {
        const isActive = active === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => onNavigate(id)}
            className={`flex cursor-pointer flex-col items-center gap-0.5 text-[10px] font-medium transition-colors ${
              isActive ? 'text-[#007aff] dark:text-[#0a84ff]' : 'text-[#86868b]'
            }`}
          >
            <Icon className="h-[22px] w-[22px] stroke-[1.9]" />
            {label}
          </button>
        );
      })}
    </nav>
  );
};

export const IosApp: FC<IosAppProps> = ({
  screen,
  theme,
  tasks,
  notifications,
  toastMessage,
  onNavigate,
  onShowSite,
  onToggleTheme,
  onAddTask,
  onMarkAllRead,
  onShowToast,
}) => {
  const [taskFilter, setTaskFilter] = useState<'All' | SpaceCategory>('All');
  const [taskQuery, setTaskQuery] = useState('');
  const [subjectQuery, setSubjectQuery] = useState('');
  const [templateFilter, setTemplateFilter] = useState<'All' | 'Academic' | 'Personal' | 'Business'>('All');
  const [templateQuery, setTemplateQuery] = useState('');
  const [sheetOpen, setSheetOpen] = useState(false);

  // New Task Form
  const [newTaskName, setNewTaskName] = useState('');
  const [newTaskCategory, setNewTaskCategory] = useState<SpaceCategory>('Academic');
  const [newTaskDate, setNewTaskDate] = useState('');

  // Assignment Detail state
  const [attachedFile, setAttachedFile] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const filteredTasks = tasks.filter((t) => {
    const matchesCat = taskFilter === 'All' || t.category === taskFilter;
    const q = taskQuery.trim().toLowerCase();
    const matchesQuery = !q || t.name.toLowerCase().includes(q) || t.category.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  const filteredSubjects = SUBJECTS.filter((s) => {
    const q = subjectQuery.trim().toLowerCase();
    return !q || s.name.toLowerCase().includes(q) || s.subtitle.toLowerCase().includes(q);
  });

  const filteredTemplates = TEMPLATES.filter((t) => {
    const matchesCat = templateFilter === 'All' || t.category === templateFilter;
    const q = templateQuery.trim().toLowerCase();
    return matchesCat && (!q || t.name.toLowerCase().includes(q) || t.subtitle.toLowerCase().includes(q));
  });

  const handleTaskSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!newTaskName.trim()) return;
    onAddTask(newTaskName.trim(), newTaskCategory, newTaskDate || 'No due date');
    setNewTaskName('');
    setNewTaskDate('');
    setSheetOpen(false);
    onShowToast('Task added to your list');
    setTimeout(() => onNavigate('tasks'), 260);
  };

  const handleUseTemplate = (templateName: string) => {
    onAddTask(templateName, 'Academic', 'Template workflow');
    onShowToast(`${templateName} added to Tasks`);
    setTimeout(() => onNavigate('tasks'), 340);
  };

  const renderTaskIcon = (task: TaskItem) => {
    if (task.isUserCreated) {
      return (
        <div className="grid h-[38px] w-[38px] place-items-center rounded-[11px] bg-[#007aff]/12 text-[#007aff] dark:bg-[#0a84ff]/20 dark:text-[#409cff]">
          <Check className="h-4 w-4 stroke-[2.3]" />
        </div>
      );
    }
    if (task.id === 'task-math-1') {
      return (
        <div className="grid h-[38px] w-[38px] place-items-center rounded-[11px] bg-[#ff3b30]/12 text-[#ff3b30] dark:bg-[#ff453a]/20">
          <Sigma className="h-4 w-4" />
        </div>
      );
    }
    if (task.category === 'Academic') {
      return (
        <div className="grid h-[38px] w-[38px] place-items-center rounded-[11px] bg-[#007aff]/12 text-[#007aff] dark:bg-[#0a84ff]/20 dark:text-[#409cff]">
          <Code2 className="h-4 w-4" />
        </div>
      );
    }
    if (task.category === 'Personal') {
      return (
        <div className="grid h-[38px] w-[38px] place-items-center rounded-[11px] bg-[#34c759]/14 text-[#248a3d] dark:bg-[#30d158]/20 dark:text-[#30d158]">
          <Heart className="h-4 w-4" />
        </div>
      );
    }
    if (task.category === 'Business') {
      return (
        <div className="grid h-[38px] w-[38px] place-items-center rounded-[11px] bg-[#ff9500]/14 text-[#c97300] dark:bg-[#ff9f0a]/20 dark:text-[#ff9f0a]">
          <Briefcase className="h-4 w-4" />
        </div>
      );
    }
    return (
      <div className="grid h-[38px] w-[38px] place-items-center rounded-[11px] bg-[#af52de]/12 text-[#af52de] dark:bg-[#bf5af2]/20 dark:text-[#d68aff]">
        <List className="h-4 w-4" />
      </div>
    );
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#e8e8ed] text-[#1d1d1f] transition-colors sm:px-5 sm:pt-[76px] sm:pb-8 dark:bg-[#0d0d0f] dark:text-[#f5f5f7]">
      {/* Desktop Stage Bar */}
      <div
        role="toolbar"
        aria-label="Prototype controls"
        className="fixed top-4 left-1/2 z-50 hidden -translate-x-1/2 items-center gap-1.5 rounded-full border border-black/8 bg-white/82 px-2 py-1.5 shadow-[0_12px_36px_rgba(0,0,0,0.08)] backdrop-blur-xl sm:inline-flex dark:border-white/10 dark:bg-[#1c1c1e]/82"
      >
        <button
          type="button"
          onClick={onShowSite}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors hover:bg-black/6 dark:hover:bg-white/10"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          Back to website
        </button>
        <button
          type="button"
          onClick={onToggleTheme}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors hover:bg-black/6 dark:hover:bg-white/10"
        >
          {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
        </button>
      </div>

      {/* iPhone 16 Pro Frame */}
      <main className="relative min-h-screen w-full max-w-[393px] overflow-hidden bg-[#f2f2f7] sm:h-[844px] sm:max-h-[844px] sm:min-h-[844px] sm:rounded-[52px] sm:border-[8px] sm:border-[#1d1d1f] sm:shadow-[0_36px_90px_rgba(0,0,0,0.22)] dark:bg-black">
        {/* Dynamic Island */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[11px] left-1/2 z-40 hidden h-[30px] w-[112px] -translate-x-1/2 rounded-full bg-black sm:block"
        />

        {/* Home Indicator */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 left-1/2 z-40 h-[5px] w-[134px] -translate-x-1/2 rounded-full bg-[#1d1d1f]/80 dark:bg-white/80"
        />

        {/* WELCOME SCREEN */}
        {screen === 'welcome' && (
          <section className="animate-ios-fade no-scrollbar h-full min-h-screen overflow-y-auto px-5 pb-9 sm:min-h-[828px]">
            <StatusBar />
            <div className="flex min-h-[calc(100vh-86px)] flex-col pt-3 sm:min-h-[740px]">
              <div className="mx-auto mt-6 mb-5 grid h-[68px] w-[68px] place-items-center rounded-[18px] bg-gradient-to-br from-[#007aff] to-[#5856d6] text-white shadow-[0_14px_32px_rgba(0,122,255,0.32)]">
                <Check className="h-8 w-8 stroke-[2.5]" />
              </div>
              <div className="mb-7 text-center">
                <h1 className="m-0 text-[32px] leading-[1.1] font-bold tracking-[-0.04em]">
                  Welcome to
                  <br />
                  Assignify
                </h1>
                <p className="mx-auto mt-3 mb-0 max-w-[290px] text-[15px] leading-[1.5] text-[#6e6e73] dark:text-[#a1a1a6]">
                  Organize schoolwork, personal routines, and team commitments in one calm
                  workspace.
                </p>
              </div>
              <div className="mb-auto rounded-[18px] bg-white px-4 py-1.5 shadow-xs dark:bg-[#1c1c1e]">
                {[
                  {
                    Icon: LayoutGrid,
                    title: 'Four focused spaces',
                    desc: 'Keep Academic, Personal, Business, and Other neatly separated.',
                  },
                  {
                    Icon: Layers,
                    title: 'Ready-made templates',
                    desc: 'Launch research sprints and exam plans in one tap.',
                  },
                  {
                    Icon: CheckCircle2,
                    title: 'One-tap submission',
                    desc: 'Attach files, add notes, and track progress effortlessly.',
                  },
                ].map(({ Icon, title, desc }) => (
                  <div
                    key={title}
                    className="flex items-center gap-3 border-b border-black/8 py-3 last:border-b-0 dark:border-white/10"
                  >
                    <span className="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-[10px] bg-[#007aff]/12 text-[#007aff] dark:bg-[#0a84ff]/20 dark:text-[#409cff]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <b className="block text-sm font-semibold">{title}</b>
                      <span className="block text-xs text-[#6e6e73] dark:text-[#a1a1a6]">{desc}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 space-y-2.5">
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="min-h-[48px] w-full cursor-pointer rounded-[14px] bg-[#007aff] px-4 text-[15px] font-semibold text-white transition-transform active:scale-[0.98] dark:bg-[#0a84ff]"
                >
                  Continue
                </button>
                <button
                  type="button"
                  onClick={onShowSite}
                  className="min-h-[48px] w-full cursor-pointer rounded-[14px] bg-[#767680]/12 px-4 text-[15px] font-semibold text-[#007aff] transition-transform active:scale-[0.98] dark:bg-[#767680]/24 dark:text-[#409cff]"
                >
                  Back to Website
                </button>
              </div>
            </div>
          </section>
        )}

        {/* HOME SCREEN */}
        {screen === 'home' && (
          <section className="animate-ios-fade no-scrollbar h-full min-h-screen overflow-y-auto px-4 pb-28 sm:min-h-[828px]">
            <StatusBar />
            <header className="flex items-center justify-between gap-2.5 pt-2.5 pb-3.5">
              <div className="min-w-0 flex-1">
                <div className="text-[11px] font-semibold tracking-[0.04em] text-[#6e6e73] uppercase dark:text-[#a1a1a6]">
                  Thursday, July 23
                </div>
                <h1 className="mt-0.5 mb-0 text-[31px] leading-[1.1] font-bold tracking-[-0.035em]">
                  Summary
                </h1>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('notifications')}
                aria-label="Notifications"
                className="relative grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-white text-[#007aff] shadow-xs transition-transform active:scale-92 dark:bg-[#1c1c1e] dark:text-[#0a84ff]"
              >
                <Bell className="h-[18px] w-[18px]" />
                {notifications.some((n) => !n.read) && (
                  <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-[#ff3b30]" />
                )}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('account')}
                aria-label="Account"
                className="grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-gradient-to-br from-[#007aff] to-[#5856d6] text-[13px] font-bold text-white shadow-[0_2px_8px_rgba(0,122,255,0.25)] transition-transform active:scale-94"
              >
                JU
              </button>
            </header>

            <div className="relative overflow-hidden rounded-[22px] bg-gradient-to-br from-[#007aff] to-[#5856d6] p-5 text-white shadow-[0_12px_28px_rgba(0,122,255,0.24)]">
              <div className="pointer-events-none absolute -top-16 -right-12 h-44 w-44 rounded-full bg-white/15" />
              <div className="flex items-start justify-between gap-2">
                <div>
                  <small className="text-xs font-medium text-white/80">Weekly momentum</small>
                  <h2 className="mt-1.5 mb-4 max-w-[235px] text-[20px] leading-[1.22] font-bold tracking-[-0.025em]">
                    5 of 7 priority tasks are already done.
                  </h2>
                </div>
                <span className="rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-semibold backdrop-blur-md">
                  On track
                </span>
              </div>
              <div className="flex items-center gap-3 text-[13px] font-semibold tabular-nums">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/25">
                  <i className="block h-full w-[68%] rounded-full bg-white" />
                </div>
                <span>68%</span>
              </div>
            </div>

            <div className="mt-6 mb-2.5 flex items-baseline justify-between px-1">
              <h2 className="m-0 text-[20px] font-bold tracking-[-0.025em]">Spaces</h2>
              <button
                type="button"
                onClick={() => {
                  setTaskFilter('All');
                  onNavigate('tasks');
                }}
                className="cursor-pointer text-sm font-medium text-[#007aff] dark:text-[#0a84ff]"
              >
                See All
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {[
                {
                  name: 'Academic',
                  sub: '14 subjects · 3 due',
                  bg: 'bg-[#007aff]',
                  Icon: GraduationCap,
                  onClick: () => onNavigate('academic'),
                },
                {
                  name: 'Personal',
                  sub: '5 routines · 2 today',
                  bg: 'bg-[#34c759]',
                  Icon: User,
                  onClick: () => {
                    setTaskFilter('Personal');
                    onNavigate('tasks');
                  },
                },
                {
                  name: 'Business',
                  sub: '4 projects · 1 due',
                  bg: 'bg-[#ff9500]',
                  Icon: Briefcase,
                  onClick: () => {
                    setTaskFilter('Business');
                    onNavigate('tasks');
                  },
                },
                {
                  name: 'Other',
                  sub: 'Flexible lists',
                  bg: 'bg-[#af52de]',
                  Icon: List,
                  onClick: () => {
                    setTaskFilter('Other');
                    onNavigate('tasks');
                  },
                },
              ].map(({ name, sub, bg, Icon, onClick }) => (
                <button
                  key={name}
                  type="button"
                  onClick={onClick}
                  className="min-h-[98px] cursor-pointer rounded-[18px] bg-white p-3.5 text-left shadow-xs transition-transform active:scale-[0.97] dark:bg-[#1c1c1e]"
                >
                  <span className={`mb-3 grid h-[34px] w-[34px] place-items-center rounded-full text-white ${bg}`}>
                    <Icon className="h-4 w-4" />
                  </span>
                  <b className="block text-[15px] font-semibold tracking-[-0.02em]">{name}</b>
                  <span className="mt-0.5 block text-xs text-[#6e6e73] dark:text-[#a1a1a6]">{sub}</span>
                </button>
              ))}
            </div>

            <div className="mt-6 mb-2.5 flex items-baseline justify-between px-1">
              <h2 className="m-0 text-[20px] font-bold tracking-[-0.025em]">Up Next</h2>
              <button
                type="button"
                onClick={() => onNavigate('tasks')}
                className="cursor-pointer text-sm font-medium text-[#007aff] dark:text-[#0a84ff]"
              >
                Timeline
              </button>
            </div>

            {tasks.slice(0, 2).map((task) => (
              <div
                key={task.id}
                onClick={() => task.clickableDetail && onNavigate('detail')}
                className="mb-2 grid cursor-pointer grid-cols-[auto_1fr_auto] items-center gap-3 rounded-2xl bg-white px-3.5 py-3 shadow-xs transition-transform active:scale-[0.985] dark:bg-[#1c1c1e]"
              >
                {renderTaskIcon(task)}
                <div className="min-w-0">
                  <b className="block truncate text-[15px] font-semibold tracking-[-0.015em]">
                    {task.name}
                  </b>
                  <small className="block text-xs text-[#6e6e73] dark:text-[#a1a1a6]">
                    {task.category} · {task.dueLabel}
                  </small>
                </div>
                <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${PILL_STYLES[task.badgeVariant]}`}>
                  {task.badge}
                </span>
              </div>
            ))}

            <button
              type="button"
              onClick={() => setSheetOpen(true)}
              aria-label="Add task"
              className="absolute right-[18px] bottom-[98px] z-10 grid h-[52px] w-[52px] cursor-pointer place-items-center rounded-full bg-[#007aff] text-white shadow-[0_10px_24px_rgba(0,122,255,0.36)] transition-transform active:scale-92 dark:bg-[#0a84ff]"
            >
              <Plus className="h-6 w-6 stroke-[2.4]" />
            </button>
            <BottomNav active="home" onNavigate={onNavigate} />
          </section>
        )}

        {/* TASKS SCREEN */}
        {screen === 'tasks' && (
          <section className="animate-ios-fade no-scrollbar h-full min-h-screen overflow-y-auto px-4 pb-28 sm:min-h-[828px]">
            <StatusBar />
            <header className="flex items-center justify-between gap-2.5 pt-2.5 pb-3.5">
              <div className="min-w-0 flex-1">
                <div className="text-[11px] font-semibold tracking-[0.04em] text-[#6e6e73] uppercase dark:text-[#a1a1a6]">
                  Workspace
                </div>
                <h1 className="mt-0.5 mb-0 text-[31px] leading-[1.1] font-bold tracking-[-0.035em]">
                  Tasks
                </h1>
              </div>
              <button
                type="button"
                onClick={() => setSheetOpen(true)}
                aria-label="New task"
                className="grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-white text-[#007aff] shadow-xs active:scale-92 dark:bg-[#1c1c1e] dark:text-[#0a84ff]"
              >
                <Plus className="h-[19px] w-[19px] stroke-[2.2]" />
              </button>
            </header>

            <label className="mb-3 flex items-center gap-2 rounded-xl bg-[#767680]/12 px-3 py-2 text-[15px] dark:bg-[#767680]/24">
              <Search className="h-4 w-4 text-[#86868b]" />
              <input
                value={taskQuery}
                onChange={(e) => setTaskQuery(e.target.value)}
                placeholder="Search tasks and subjects"
                className="w-full border-0 bg-transparent text-[15px] outline-none placeholder:text-[#86868b]"
              />
            </label>

            <div className="no-scrollbar mb-3.5 flex gap-1.5 overflow-x-auto py-0.5">
              {(['All', 'Academic', 'Personal', 'Business', 'Other'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setTaskFilter(cat)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors ${
                    taskFilter === cat
                      ? 'bg-[#007aff] text-white dark:bg-[#0a84ff]'
                      : 'bg-white text-[#6e6e73] shadow-xs dark:bg-[#1c1c1e] dark:text-[#a1a1a6]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {filteredTasks.length === 0 ? (
              <div className="rounded-2xl bg-white p-8 text-center text-sm text-[#86868b] dark:bg-[#1c1c1e]">
                No matching tasks found.
              </div>
            ) : (
              filteredTasks.map((task) => (
                <div
                  key={task.id}
                  onClick={() => task.clickableDetail && onNavigate('detail')}
                  className="mb-2 grid cursor-pointer grid-cols-[auto_1fr_auto] items-center gap-3 rounded-2xl bg-white px-3.5 py-3 shadow-xs transition-transform active:scale-[0.985] dark:bg-[#1c1c1e]"
                >
                  {renderTaskIcon(task)}
                  <div className="min-w-0">
                    <b className="block truncate text-[15px] font-semibold tracking-[-0.015em]">
                      {task.name}
                    </b>
                    <small className="block text-xs text-[#6e6e73] dark:text-[#a1a1a6]">
                      {task.category} · {task.dueLabel}
                    </small>
                  </div>
                  <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${PILL_STYLES[task.badgeVariant]}`}>
                    {task.badge}
                  </span>
                </div>
              ))
            )}
            <BottomNav active="tasks" onNavigate={onNavigate} />
          </section>
        )}

        {/* ACADEMIC SCREEN */}
        {screen === 'academic' && (
          <section className="animate-ios-fade no-scrollbar h-full min-h-screen overflow-y-auto px-4 pb-28 sm:min-h-[828px]">
            <StatusBar />
            <header className="flex items-center justify-between gap-2.5 pt-2.5 pb-3.5">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                aria-label="Back"
                className="grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-white text-[#007aff] shadow-xs active:scale-92 dark:bg-[#1c1c1e] dark:text-[#0a84ff]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <div className="min-w-0 flex-1">
                <div className="text-[11px] font-semibold tracking-[0.04em] text-[#6e6e73] uppercase dark:text-[#a1a1a6]">
                  Space
                </div>
                <h1 className="mt-0.5 mb-0 text-[31px] leading-[1.1] font-bold tracking-[-0.035em]">
                  Academic
                </h1>
              </div>
              <button
                type="button"
                onClick={() => setSheetOpen(true)}
                aria-label="Add task"
                className="grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-white text-[#007aff] shadow-xs active:scale-92 dark:bg-[#1c1c1e] dark:text-[#0a84ff]"
              >
                <Plus className="h-[19px] w-[19px] stroke-[2.2]" />
              </button>
            </header>

            <label className="mb-3 flex items-center gap-2 rounded-xl bg-[#767680]/12 px-3 py-2 text-[15px] dark:bg-[#767680]/24">
              <Search className="h-4 w-4 text-[#86868b]" />
              <input
                value={subjectQuery}
                onChange={(e) => setSubjectQuery(e.target.value)}
                placeholder="Search 14 subjects"
                className="w-full border-0 bg-transparent text-[15px] outline-none placeholder:text-[#86868b]"
              />
            </label>

            <div className="mt-5 mb-2.5 flex items-baseline justify-between px-1">
              <h2 className="m-0 text-[20px] font-bold tracking-[-0.025em]">Subjects</h2>
              <button
                type="button"
                onClick={() => onNavigate('templates')}
                className="cursor-pointer text-sm font-medium text-[#007aff] dark:text-[#0a84ff]"
              >
                Study template
              </button>
            </div>

            {filteredSubjects.map((subj) => (
              <div
                key={subj.id}
                onClick={() => subj.clickableDetail && onNavigate('detail')}
                className="mb-2 grid cursor-pointer grid-cols-[auto_1fr_auto] items-center gap-3 rounded-2xl bg-white px-3.5 py-3 shadow-xs transition-transform active:scale-[0.985] dark:bg-[#1c1c1e]"
              >
                <span
                  className={`grid h-[38px] w-[38px] place-items-center rounded-[11px] text-sm font-bold ${SUBJECT_TINTS[subj.tint]}`}
                >
                  {subj.code}
                </span>
                <div className="min-w-0">
                  <b className="block text-[15px] font-semibold tracking-[-0.015em]">{subj.name}</b>
                  <small className="block text-xs text-[#6e6e73] dark:text-[#a1a1a6]">
                    {subj.subtitle}
                  </small>
                </div>
                <div className="text-right tabular-nums">
                  <b className="block text-sm font-semibold text-[#007aff] dark:text-[#409cff]">
                    {subj.progress}%
                  </b>
                  <span className="block text-[11px] text-[#86868b]">done</span>
                </div>
              </div>
            ))}
            <BottomNav active="tasks" onNavigate={onNavigate} />
          </section>
        )}

        {/* TEMPLATES SCREEN */}
        {screen === 'templates' && (
          <section className="animate-ios-fade no-scrollbar h-full min-h-screen overflow-y-auto px-4 pb-28 sm:min-h-[828px]">
            <StatusBar />
            <header className="flex items-center justify-between gap-2.5 pt-2.5 pb-3.5">
              <div className="min-w-0 flex-1">
                <div className="text-[11px] font-semibold tracking-[0.04em] text-[#6e6e73] uppercase dark:text-[#a1a1a6]">
                  Workflows
                </div>
                <h1 className="mt-0.5 mb-0 text-[31px] leading-[1.1] font-bold tracking-[-0.035em]">
                  Templates
                </h1>
              </div>
              <button
                type="button"
                onClick={() => onShowToast('Saved to Favorites')}
                aria-label="Favorites"
                className="grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-white text-[#007aff] shadow-xs active:scale-92 dark:bg-[#1c1c1e] dark:text-[#0a84ff]"
              >
                <Heart className="h-[18px] w-[18px]" />
              </button>
            </header>

            <label className="mb-3 flex items-center gap-2 rounded-xl bg-[#767680]/12 px-3 py-2 text-[15px] dark:bg-[#767680]/24">
              <Search className="h-4 w-4 text-[#86868b]" />
              <input
                value={templateQuery}
                onChange={(e) => setTemplateQuery(e.target.value)}
                placeholder="Search templates"
                className="w-full border-0 bg-transparent text-[15px] outline-none placeholder:text-[#86868b]"
              />
            </label>

            <div className="no-scrollbar mb-3.5 flex gap-1.5 overflow-x-auto py-0.5">
              {(['All', 'Academic', 'Personal', 'Business'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setTemplateFilter(cat)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors ${
                    templateFilter === cat
                      ? 'bg-[#007aff] text-white dark:bg-[#0a84ff]'
                      : 'bg-white text-[#6e6e73] shadow-xs dark:bg-[#1c1c1e] dark:text-[#a1a1a6]'
                  }`}
                >
                  {cat === 'All' ? 'For you' : cat}
                </button>
              ))}
            </div>

            <div className="mb-3.5 rounded-[22px] bg-gradient-to-br from-[#1d1d1f] to-[#2c2c2e] p-5 text-white shadow-xs dark:from-[#0a84ff] dark:to-[#5856d6]">
              <small className="text-[11px] font-semibold tracking-[0.05em] text-white/75">
                FEATURED WORKFLOW
              </small>
              <h2 className="mt-2 mb-1.5 text-[22px] leading-[1.18] font-bold tracking-[-0.03em]">
                Research paper sprint
              </h2>
              <p className="mt-0 mb-4 text-[13px] leading-[1.5] text-white/80">
                Eight editable milestones—from topic selection and sources to drafting, citations,
                and final proofread.
              </p>
              <button
                type="button"
                onClick={() => handleUseTemplate('Research paper sprint')}
                className="cursor-pointer rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-[#1d1d1f] active:scale-96"
              >
                Use Template
              </button>
            </div>

            <div className="mt-5 mb-2.5 flex items-baseline justify-between px-1">
              <h2 className="m-0 text-[20px] font-bold tracking-[-0.025em]">Popular Starters</h2>
              <button
                type="button"
                onClick={() => setTemplateFilter('All')}
                className="cursor-pointer text-sm font-medium text-[#007aff] dark:text-[#0a84ff]"
              >
                Show All
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {filteredTemplates.map((tpl) => {
                const Icon =
                  tpl.id === 'tpl-exam'
                    ? CheckCircle2
                    : tpl.id === 'tpl-reset'
                      ? RotateCcw
                      : tpl.id === 'tpl-group'
                        ? Users
                        : BookOpen;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => handleUseTemplate(tpl.name)}
                    className="min-h-[136px] cursor-pointer rounded-[18px] bg-white p-3.5 text-left shadow-xs transition-transform active:scale-[0.97] dark:bg-[#1c1c1e]"
                  >
                    <div
                      className={`mb-3 flex h-12 items-center justify-end rounded-xl px-3 ${SUBJECT_TINTS[tpl.tint]}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <b className="mb-0.5 block text-sm font-semibold tracking-[-0.015em]">
                      {tpl.name}
                    </b>
                    <small className="block text-[11.5px] text-[#6e6e73] dark:text-[#a1a1a6]">
                      {tpl.subtitle}
                    </small>
                  </button>
                );
              })}
            </div>
            <BottomNav active="templates" onNavigate={onNavigate} />
          </section>
        )}

        {/* DETAIL SCREEN */}
        {screen === 'detail' && (
          <section className="animate-ios-fade no-scrollbar h-full min-h-screen overflow-y-auto px-4 pb-12 sm:min-h-[828px]">
            <StatusBar />
            <header className="flex items-center justify-between gap-2.5 pt-2.5 pb-3.5">
              <button
                type="button"
                onClick={() => onNavigate('academic')}
                aria-label="Back"
                className="grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-white text-[#007aff] shadow-xs active:scale-92 dark:bg-[#1c1c1e] dark:text-[#0a84ff]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <div className="min-w-0 flex-1">
                <div className="text-[11px] font-semibold tracking-[0.04em] text-[#6e6e73] uppercase dark:text-[#a1a1a6]">
                  Programming
                </div>
              </div>
              <button
                type="button"
                onClick={() => onShowToast('Link copied')}
                aria-label="More options"
                className="grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-white text-[#007aff] shadow-xs active:scale-92 dark:bg-[#1c1c1e] dark:text-[#0a84ff]"
              >
                <MoreHorizontal className="h-5 w-5" />
              </button>
            </header>

            <div className="mb-3.5 rounded-[22px] bg-gradient-to-br from-[#007aff] to-[#5856d6] p-5 text-white">
              <small className="text-[11px] font-semibold tracking-[0.05em] text-white/80">
                ACADEMIC · SUBMISSION
              </small>
              <h1 className="mt-3.5 mb-1.5 text-2xl leading-[1.18] font-bold tracking-[-0.03em]">
                Responsive portfolio prototype
              </h1>
              <p className="m-0 text-[13px] text-white/85">Due Friday, July 24 at 11:59 PM</p>
            </div>

            <div className="mb-3 grid grid-cols-2 gap-2.5">
              <div className="rounded-2xl bg-white p-3.5 shadow-xs dark:bg-[#1c1c1e]">
                <small className="text-[11px] font-medium text-[#6e6e73] dark:text-[#a1a1a6]">
                  Status
                </small>
                <b className="mt-0.5 block text-[15px] font-semibold">
                  {submitted ? 'Submitted' : 'In progress'}
                </b>
              </div>
              <div className="rounded-2xl bg-white p-3.5 shadow-xs dark:bg-[#1c1c1e]">
                <small className="text-[11px] font-medium text-[#6e6e73] dark:text-[#a1a1a6]">
                  Time estimate
                </small>
                <b className="mt-0.5 block text-[15px] font-semibold">45 minutes</b>
              </div>
            </div>

            <div className="mb-3 rounded-2xl bg-white p-4 shadow-xs dark:bg-[#1c1c1e]">
              <h3 className="mt-0 mb-1.5 text-sm font-semibold">Assignment brief</h3>
              <p className="m-0 text-[13px] leading-[1.55] text-[#6e6e73] dark:text-[#a1a1a6]">
                Create a responsive prototype, document your UI decisions, and upload one PDF or
                shareable project link.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setAttachedFile('portfolio-prototype.pdf');
                onShowToast('File attached');
              }}
              className="w-full cursor-pointer rounded-2xl border-[1.5px] border-dashed border-black/15 bg-white px-3.5 py-5 text-center transition-colors hover:border-[#007aff] dark:border-white/18 dark:bg-[#1c1c1e]"
            >
              <b className="block text-sm font-semibold text-[#007aff] dark:text-[#409cff]">
                {attachedFile ? `✓ ${attachedFile}` : '＋ Add Work'}
              </b>
              <span className="text-xs text-[#6e6e73] dark:text-[#a1a1a6]">
                {attachedFile ? '2.4 MB · Ready to submit' : 'PDF, image, document, or project link'}
              </span>
            </button>

            <div className="mt-3.5 mb-3">
              <label
                htmlFor="teacherComment"
                className="mb-1.5 ml-1.5 block text-[11px] font-semibold tracking-[0.03em] text-[#6e6e73] dark:text-[#a1a1a6]"
              >
                PRIVATE COMMENT
              </label>
              <textarea
                id="teacherComment"
                placeholder="Add a private note for your teacher"
                className="h-[76px] w-full resize-none rounded-xl border-0 bg-white px-3.5 py-3 text-[15px] shadow-xs outline-none placeholder:text-[#86868b] dark:bg-[#1c1c1e]"
              />
            </div>

            <button
              type="button"
              onClick={() => {
                setSubmitted(true);
                onShowToast('Assignment submitted');
              }}
              className={`min-h-[48px] w-full cursor-pointer rounded-[14px] px-4 text-[15px] font-semibold text-white transition-all active:scale-[0.98] ${
                submitted ? 'bg-[#34c759]' : 'bg-[#007aff] dark:bg-[#0a84ff]'
              }`}
            >
              {submitted ? 'Submitted ✓' : 'Submit Assignment'}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('tasks')}
              className="mt-2.5 min-h-[48px] w-full cursor-pointer rounded-[14px] bg-[#767680]/12 px-4 text-[15px] font-semibold text-[#007aff] active:scale-[0.98] dark:bg-[#767680]/24 dark:text-[#409cff]"
            >
              Save and Finish Later
            </button>
          </section>
        )}

        {/* NOTIFICATIONS SCREEN */}
        {screen === 'notifications' && (
          <section className="animate-ios-fade no-scrollbar h-full min-h-screen overflow-y-auto px-4 pb-12 sm:min-h-[828px]">
            <StatusBar />
            <header className="flex items-center justify-between gap-2.5 pt-2.5 pb-3.5">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                aria-label="Back"
                className="grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-white text-[#007aff] shadow-xs active:scale-92 dark:bg-[#1c1c1e] dark:text-[#0a84ff]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <div className="min-w-0 flex-1">
                <div className="text-[11px] font-semibold tracking-[0.04em] text-[#6e6e73] uppercase dark:text-[#a1a1a6]">
                  Updates
                </div>
                <h1 className="mt-0.5 mb-0 text-[31px] leading-[1.1] font-bold tracking-[-0.035em]">
                  Notifications
                </h1>
              </div>
              <button
                type="button"
                onClick={onMarkAllRead}
                className="cursor-pointer text-sm font-medium text-[#007aff] dark:text-[#0a84ff]"
              >
                Mark Read
              </button>
            </header>

            {notifications.map((n) => (
              <div
                key={n.id}
                className="mb-2 flex gap-3 rounded-2xl bg-white p-3.5 shadow-xs dark:bg-[#1c1c1e]"
              >
                <span
                  className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[#007aff] transition-opacity ${
                    n.read ? 'opacity-0' : 'opacity-100'
                  }`}
                />
                <div>
                  <b className="block text-sm font-semibold tracking-[-0.015em]">{n.title}</b>
                  <p className="mt-0.5 mb-1 text-[13px] leading-[1.45] text-[#6e6e73] dark:text-[#a1a1a6]">
                    {n.body}
                  </p>
                  <time className="text-[11px] text-[#86868b]">{n.time}</time>
                </div>
              </div>
            ))}
          </section>
        )}

        {/* ACCOUNT SCREEN */}
        {screen === 'account' && (
          <section className="animate-ios-fade no-scrollbar h-full min-h-screen overflow-y-auto px-4 pb-28 sm:min-h-[828px]">
            <StatusBar />
            <header className="flex items-center justify-between gap-2.5 pt-2.5 pb-3.5">
              <div className="min-w-0 flex-1">
                <div className="text-[11px] font-semibold tracking-[0.04em] text-[#6e6e73] uppercase dark:text-[#a1a1a6]">
                  Settings
                </div>
                <h1 className="mt-0.5 mb-0 text-[31px] leading-[1.1] font-bold tracking-[-0.035em]">
                  Account
                </h1>
              </div>
              <button
                type="button"
                onClick={onShowSite}
                aria-label="Back to website"
                title="Back to website"
                className="grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-white text-[#007aff] shadow-xs active:scale-92 dark:bg-[#1c1c1e] dark:text-[#0a84ff]"
              >
                <Globe className="h-[18px] w-[18px]" />
              </button>
            </header>

            <div className="mb-3.5 rounded-[22px] bg-white px-4 py-5 text-center shadow-xs dark:bg-[#1c1c1e]">
              <div className="mx-auto grid h-[68px] w-[68px] place-items-center rounded-full bg-gradient-to-br from-[#007aff] to-[#5856d6] text-2xl font-bold text-white shadow-[0_6px_18px_rgba(0,122,255,0.28)]">
                JU
              </div>
              <h2 className="mt-3 mb-0.5 text-xl font-bold tracking-[-0.025em]">Jem Utana</h2>
              <p className="m-0 text-[13px] text-[#6e6e73] dark:text-[#a1a1a6]">
                Student · Active this week
              </p>
            </div>

            <div className="mb-3.5 overflow-hidden rounded-2xl bg-white shadow-xs dark:bg-[#1c1c1e]">
              {[
                { label: 'Email', value: 'jem@example.com' },
                { label: 'Phone', value: '+63 905 498 5240' },
                { label: 'Date of birth', value: 'Feb 12, 2006' },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex min-h-[48px] items-center justify-between border-b border-black/8 px-4 py-3 text-sm last:border-b-0 dark:border-white/10"
                >
                  <b className="font-medium">{row.label}</b>
                  <span className="text-[#6e6e73] dark:text-[#a1a1a6]">{row.value}</span>
                </div>
              ))}
            </div>

            <div className="mb-3.5 overflow-hidden rounded-2xl bg-white shadow-xs dark:bg-[#1c1c1e]">
              <div className="flex min-h-[48px] items-center justify-between border-b border-black/8 px-4 py-3 text-sm dark:border-white/10">
                <b className="font-medium">Dark Appearance</b>
                <button
                  type="button"
                  role="switch"
                  aria-checked={theme === 'dark'}
                  aria-label="Toggle dark mode"
                  onClick={onToggleTheme}
                  className={`relative h-7 w-12 cursor-pointer rounded-full transition-colors ${
                    theme === 'dark' ? 'bg-[#30d158]' : 'bg-[#767680]/20'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 left-0.5 h-6 w-6 rounded-full bg-white shadow-md transition-transform ${
                      theme === 'dark' ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
              <div className="flex min-h-[48px] items-center justify-between border-b border-black/8 px-4 py-3 text-sm dark:border-white/10">
                <b className="font-medium">Collaboration</b>
                <button
                  type="button"
                  onClick={() => onShowToast('Invite link copied')}
                  className="cursor-pointer text-sm font-medium text-[#007aff] dark:text-[#0a84ff]"
                >
                  Invite
                </button>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('notifications')}
                className="flex min-h-[48px] w-full cursor-pointer items-center justify-between border-b border-black/8 px-4 py-3 text-left text-sm dark:border-white/10"
              >
                <b className="font-medium">Notifications</b>
                <span className="text-[#6e6e73] dark:text-[#a1a1a6]">On ›</span>
              </button>
              <div className="flex min-h-[48px] items-center justify-between px-4 py-3 text-sm">
                <b className="font-medium">Terms &amp; Privacy</b>
                <span className="text-[#6e6e73] dark:text-[#a1a1a6]">›</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('welcome')}
              className="min-h-[48px] w-full cursor-pointer rounded-[14px] bg-white px-4 text-[15px] font-semibold text-[#ff3b30] shadow-xs active:scale-[0.98] dark:bg-[#1c1c1e] dark:text-[#ff453a]"
            >
              Sign Out
            </button>
            <BottomNav active="account" onNavigate={onNavigate} />
          </section>
        )}

        {/* NEW TASK SHEET */}
        {sheetOpen && (
          <div
            onClick={(e) => {
              if (e.target === e.currentTarget) setSheetOpen(false);
            }}
            className="absolute inset-0 z-30 flex items-end bg-black/35 backdrop-blur-xs"
          >
            <div className="animate-sheet-up w-full rounded-t-[26px] bg-[#f2f2f7] px-4 pt-2.5 pb-9 shadow-[0_-18px_50px_rgba(0,0,0,0.18)] dark:bg-[#1c1c1e]">
              <div className="mx-auto mb-3.5 h-[5px] w-9 rounded-full bg-black/20 dark:bg-white/25" />
              <div className="mb-4 flex items-center justify-between px-1">
                <button
                  type="button"
                  onClick={() => setSheetOpen(false)}
                  className="cursor-pointer text-sm font-medium text-[#007aff] dark:text-[#409cff]"
                >
                  Cancel
                </button>
                <h2 className="m-0 text-[17px] font-semibold tracking-[-0.02em]">New Task</h2>
                <button
                  type="submit"
                  form="taskForm"
                  className="cursor-pointer text-sm font-semibold text-[#007aff] dark:text-[#409cff]"
                >
                  Add
                </button>
              </div>
              <form id="taskForm" onSubmit={handleTaskSubmit} className="space-y-3">
                <div>
                  <label
                    htmlFor="taskName"
                    className="mb-1.5 ml-1.5 block text-[11px] font-semibold tracking-[0.03em] text-[#6e6e73] dark:text-[#a1a1a6]"
                  >
                    TASK NAME
                  </label>
                  <input
                    id="taskName"
                    required
                    value={newTaskName}
                    onChange={(e) => setNewTaskName(e.target.value)}
                    placeholder="e.g. Finish science reflection"
                    className="w-full rounded-xl border-0 bg-white px-3.5 py-3 text-[15px] shadow-xs outline-none placeholder:text-[#86868b] dark:bg-[#2c2c2e]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="taskCategory"
                    className="mb-1.5 ml-1.5 block text-[11px] font-semibold tracking-[0.03em] text-[#6e6e73] dark:text-[#a1a1a6]"
                  >
                    SPACE
                  </label>
                  <select
                    id="taskCategory"
                    value={newTaskCategory}
                    onChange={(e) => setNewTaskCategory(e.target.value as SpaceCategory)}
                    className="w-full rounded-xl border-0 bg-white px-3.5 py-3 text-[15px] shadow-xs outline-none dark:bg-[#2c2c2e]"
                  >
                    <option value="Academic">Academic</option>
                    <option value="Personal">Personal</option>
                    <option value="Business">Business</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="taskDate"
                    className="mb-1.5 ml-1.5 block text-[11px] font-semibold tracking-[0.03em] text-[#6e6e73] dark:text-[#a1a1a6]"
                  >
                    DUE DATE
                  </label>
                  <input
                    id="taskDate"
                    type="date"
                    value={newTaskDate}
                    onChange={(e) => setNewTaskDate(e.target.value)}
                    className="w-full rounded-xl border-0 bg-white px-3.5 py-3 text-[15px] shadow-xs outline-none dark:bg-[#2c2c2e]"
                  />
                </div>
                <button
                  type="submit"
                  className="mt-2 min-h-[48px] w-full cursor-pointer rounded-[14px] bg-[#007aff] px-4 text-[15px] font-semibold text-white active:scale-[0.98] dark:bg-[#0a84ff]"
                >
                  Add to Tasks
                </button>
              </form>
            </div>
          </div>
        )}

        {/* FLOATING TOAST PILL */}
        <div
          role="status"
          aria-live="polite"
          className={`pointer-events-none absolute bottom-[98px] left-1/2 z-40 -translate-x-1/2 rounded-full bg-[#1c1c1e]/92 px-4 py-2.5 text-[13px] font-medium whitespace-nowrap text-white shadow-lg backdrop-blur-md transition-all duration-200 ${
            toastMessage ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
          }`}
        >
          {toastMessage ?? ''}
        </div>
      </main>
    </div>
  );
};
