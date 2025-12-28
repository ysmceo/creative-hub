export const projectTypes = [
  'Branding',
  'Video',
  'Social Media',
  'Web Design',
  'Print',
  'Photography'
];

export const taskStatuses = [
  'To Do',
  'In Progress',
  'Review',
  'Approved'
];

export const priorityLevels = [
  'Low',
  'Medium',
  'High',
  'Critical'
];

export const userRoles = [
  'Admin',
  'Project Manager',
  'Designer',
  'Creative',
  'Editor',
  'Viewer'
];

export const invoices = [
  { id: 1, projectId: 1, amount: 15000, status: 'Pending', dueDate: '2025-01-30', issueDate: '2025-01-01' },
  { id: 2, projectId: 2, amount: 8000, status: 'Paid', dueDate: '2024-12-31', issueDate: '2024-12-15' },
  { id: 3, projectId: 3, amount: 25000, status: 'Paid', dueDate: '2025-02-15', issueDate: '2025-01-05' },
  { id: 4, projectId: 1, amount: 12500, status: 'Paid', dueDate: '2024-12-20', issueDate: '2024-11-25' },
  { id: 5, projectId: 2, amount: 6500, status: 'Pending', dueDate: '2025-02-10', issueDate: '2025-01-10' },
  { id: 6, projectId: 3, amount: 18000, status: 'Overdue', dueDate: '2024-12-15', issueDate: '2024-11-20' },
  { id: 7, projectId: 1, amount: 9800, status: 'Paid', dueDate: '2024-11-30', issueDate: '2024-11-01' },
  { id: 8, projectId: 2, amount: 11200, status: 'Paid', dueDate: '2024-12-25', issueDate: '2024-12-01' },
  { id: 9, projectId: 3, amount: 22000, status: 'Pending', dueDate: '2025-01-25', issueDate: '2025-01-08' },
  { id: 10, projectId: 1, amount: 14500, status: 'Paid', dueDate: '2024-10-31', issueDate: '2024-10-05' },
  { id: 11, projectId: 2, amount: 7800, status: 'Pending', dueDate: '2025-02-05', issueDate: '2025-01-12' },
  { id: 12, projectId: 3, amount: 19500, status: 'Paid', dueDate: '2024-12-10', issueDate: '2024-11-15' },
  { id: 13, projectId: 1, amount: 16200, status: 'Pending', dueDate: '2025-02-20', issueDate: '2025-01-15' },
  { id: 14, projectId: 2, amount: 8900, status: 'Paid', dueDate: '2024-11-20', issueDate: '2024-10-25' },
  { id: 15, projectId: 3, amount: 21000, status: 'Overdue', dueDate: '2024-12-05', issueDate: '2024-11-10' }
];

export const activities = [
  { id: 1, user: 'Sarah Kim', action: 'uploaded logo-v2.png', time: '2 hours ago', type: 'upload' },
  { id: 2, user: 'Mike Chen', action: 'completed task: Create brand guidelines', time: '4 hours ago', type: 'task' },
  { id: 3, user: 'Client - TechCorp', action: 'approved design concept', time: '1 day ago', type: 'approval' },
  { id: 4, user: 'Lisa Park', action: 'created new project: Product Launch Video', time: '2 days ago', type: 'project' }
];
