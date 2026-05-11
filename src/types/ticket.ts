export type Priority = 'P1 - Critical' | 'P2 - High' | 'P3 - Medium' | 'P4 - Low';
export type Status = 'Open' | 'In Progress' | 'Resolved' | 'Closed' | 'Reopened';
export type Category =
  | 'Software'
  | 'Hardware'
  | 'Network'
  | 'Access / Auth'
  | 'Email'
  | 'Security'
  | 'Infrastructure';
export type Team =
  | 'Service Desk'
  | 'Desktop Support'
  | 'Network Ops'
  | 'IAM'
  | 'Security Ops'
  | 'Infrastructure';

export interface Ticket {
  id: string;
  title: string;
  category: Category;
  priority: Priority;
  status: Status;
  team: Team;
  assignee: string;
  reporter: string;
  createdAt: string;
  updatedAt: string;
  resolvedAt: string | null;
  slaTarget: number;
  resolutionTime: number | null;
  slaBreached: boolean;
  reopened: boolean;
}

export interface FilterState {
  dateFrom: string;
  dateTo: string;
  priorities: Priority[];
  categories: Category[];
  teams: Team[];
  statuses: Status[];
}

export const ALL_PRIORITIES: Priority[] = [
  'P1 - Critical',
  'P2 - High',
  'P3 - Medium',
  'P4 - Low',
];

export const ALL_STATUSES: Status[] = [
  'Open',
  'In Progress',
  'Resolved',
  'Closed',
  'Reopened',
];

export const ALL_CATEGORIES: Category[] = [
  'Software',
  'Hardware',
  'Network',
  'Access / Auth',
  'Email',
  'Security',
  'Infrastructure',
];

export const ALL_TEAMS: Team[] = [
  'Service Desk',
  'Desktop Support',
  'Network Ops',
  'IAM',
  'Security Ops',
  'Infrastructure',
];
