import type { FaqItem, NotificationItem, SubjectItem, TaskItem, TemplateItem } from '../types';

export const DEFAULT_TASKS: TaskItem[] = [
  {
    id: 'task-math-1',
    name: 'Math activity 1',
    category: 'Academic',
    dueLabel: 'Today at 4:30 PM',
    badge: 'Due soon',
    badgeVariant: 'red',
    clickableDetail: true,
  },
  {
    id: 'task-prog-1',
    name: 'Programming prototype',
    category: 'Academic',
    dueLabel: 'Tomorrow',
    badge: '45 min',
    badgeVariant: 'orange',
    clickableDetail: true,
  },
  {
    id: 'task-personal-1',
    name: 'Evening workout',
    category: 'Personal',
    dueLabel: '6:30 PM',
    badge: 'Routine',
    badgeVariant: 'green',
  },
  {
    id: 'task-biz-1',
    name: 'Prepare project notes',
    category: 'Business',
    dueLabel: 'Friday',
    badge: '2 steps',
    badgeVariant: 'orange',
  },
  {
    id: 'task-other-1',
    name: 'Community volunteer call',
    category: 'Other',
    dueLabel: 'Saturday',
    badge: 'Planned',
    badgeVariant: 'green',
  },
];

export const SUBJECTS: SubjectItem[] = [
  {
    id: 'subj-math',
    code: '∑',
    name: 'Mathematics',
    subtitle: '2 pending · nearest due today',
    progress: 75,
    tint: 'blue',
    clickableDetail: true,
  },
  {
    id: 'subj-eng',
    code: 'Aa',
    name: 'English',
    subtitle: '1 pending · due tomorrow',
    progress: 60,
    tint: 'indigo',
    clickableDetail: true,
  },
  {
    id: 'subj-sci',
    code: 'Sc',
    name: 'Science',
    subtitle: 'No urgent submissions',
    progress: 90,
    tint: 'green',
    clickableDetail: true,
  },
  {
    id: 'subj-prog',
    code: '</>',
    name: 'Programming',
    subtitle: 'Prototype submission · Friday',
    progress: 40,
    tint: 'orange',
    clickableDetail: true,
  },
  {
    id: 'subj-fil',
    code: 'Fil',
    name: 'Filipino',
    subtitle: '1 activity this week',
    progress: 82,
    tint: 'purple',
  },
];

export const TEMPLATES: TemplateItem[] = [
  {
    id: 'tpl-exam',
    name: 'Exam preparation',
    subtitle: '10-day study workflow',
    category: 'Academic',
    tint: 'blue',
  },
  {
    id: 'tpl-reset',
    name: 'Weekly reset',
    subtitle: '6 tasks · 20 minutes',
    category: 'Personal',
    tint: 'green',
  },
  {
    id: 'tpl-group',
    name: 'Group project',
    subtitle: 'Roles and milestones',
    category: 'Business',
    tint: 'indigo',
  },
  {
    id: 'tpl-notes',
    name: 'Reading notes',
    subtitle: 'Cornell note structure',
    category: 'Academic',
    tint: 'orange',
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Math activity is almost due',
    body: 'Your submission deadline is today at 4:30 PM.',
    time: '10 minutes ago',
    read: false,
  },
  {
    id: 'notif-2',
    title: 'English assignment reminder',
    body: 'Don’t forget to complete your reflection before tomorrow.',
    time: '1 hour ago',
    read: false,
  },
  {
    id: 'notif-3',
    title: 'Template tasks added',
    body: 'Your Research paper sprint was added to Academic tasks.',
    time: 'Yesterday',
    read: false,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Is Assignify only for students?',
    answer:
      'No. Academic work is a core space, but personal routines, business projects, and flexible lists use the same clear workflow.',
    defaultOpen: true,
  },
  {
    question: 'Can I create my own tasks?',
    answer:
      'Yes. Add a task, choose its space and due date, and it appears in your task list immediately—persisted locally in your browser.',
  },
  {
    question: 'Do the templates change my existing tasks?',
    answer:
      'No. Using a template adds a new editable workflow, so your existing tasks stay completely untouched.',
  },
  {
    question: 'Is the app functional?',
    answer:
      'This version is an interactive TypeScript & React iOS-style prototype with working navigation, task creation, search, filtering, templates, Light/Dark mode, and a submission flow.',
  },
];
