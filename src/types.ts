export type SpaceCategory = 'Academic' | 'Personal' | 'Business' | 'Other';

export type ScreenId =
  | 'welcome'
  | 'home'
  | 'tasks'
  | 'academic'
  | 'templates'
  | 'detail'
  | 'notifications'
  | 'account';

export type ThemeMode = 'light' | 'dark';

export type PillVariant = 'blue' | 'green' | 'orange' | 'red';

export interface TaskItem {
  id: string;
  name: string;
  category: SpaceCategory;
  dueLabel: string;
  badge: string;
  badgeVariant: PillVariant;
  clickableDetail?: boolean;
  isUserCreated?: boolean;
}

export interface SubjectItem {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  progress: number;
  tint: 'blue' | 'indigo' | 'green' | 'orange' | 'purple';
  clickableDetail?: boolean;
}

export interface TemplateItem {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<SpaceCategory, 'Other'>;
  tint: 'blue' | 'green' | 'indigo' | 'orange';
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  time: string;
  read: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
  defaultOpen?: boolean;
}
