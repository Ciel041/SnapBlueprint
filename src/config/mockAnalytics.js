export const KPI_SUMMARY = {
  totalLearners: {
    value: 1248,
    trend: '+14.2%',
    caption: 'vs. prior 30 days',
  },
  stepsCompleted: {
    value: 18420,
    weeklyDelta: '+642 this week',
    caption: 'Guided milestones checked off',
  },
  websitesBuilt: {
    value: 892,
    starterCount: 548,
    aiCount: 344,
  },
  pendingFollowUps: {
    value: 27,
    label: 'Needs review',
  },
};

export const WEEKLY_ACTIVITY = [
  { week: 'Oct 28', stepsCompleted: 1980, aiSnapsCreated: 34 },
  { week: 'Nov 04', stepsCompleted: 2210, aiSnapsCreated: 41 },
  { week: 'Nov 11', stepsCompleted: 2390, aiSnapsCreated: 46 },
  { week: 'Nov 18', stepsCompleted: 2640, aiSnapsCreated: 52 },
  { week: 'Nov 25', stepsCompleted: 2810, aiSnapsCreated: 59 },
  { week: 'Dec 02', stepsCompleted: 3120, aiSnapsCreated: 66 },
  { week: 'Dec 09', stepsCompleted: 3270, aiSnapsCreated: 78 },
];

export const PROJECT_BREAKDOWN = [
  { id: 'screenshot-ai', name: 'Screenshot AI', completed: 344, color: '#0047FF' },
  { id: 'link-in-bio', name: 'Link-in-Bio', completed: 215, color: '#111216' },
  { id: 'portfolio', name: 'Personal Portfolio', completed: 168, color: '#3B73FF' },
  { id: 'saas-landing', name: 'SaaS Landing Page', completed: 102, color: '#4B4E5A' },
  { id: 'local-cafe', name: 'Local Café', completed: 63, color: '#9EB8FF' },
];

export const INITIAL_LEARNER_ACTIVITY = [
  {
    id: 'act-1',
    learnerName: 'Maya Lin',
    email: 'maya.lin@example.com',
    projectTitle: 'SaaS Landing Page',
    projectType: 'Starter',
    currentStep: 6,
    totalSteps: 8,
    status: 'followup',
    updatedAt: '12 mins ago',
  },
  {
    id: 'act-2',
    learnerName: 'Jordan Brooks',
    email: 'jordan.b@example.com',
    projectTitle: 'Screenshot AI: Studio Hero',
    projectType: 'Screenshot AI',
    currentStep: 5,
    totalSteps: 5,
    status: 'done',
    updatedAt: '38 mins ago',
  },
  {
    id: 'act-3',
    learnerName: 'Elena Alvarez',
    email: 'elena.a@example.com',
    projectTitle: 'Link-in-Bio',
    projectType: 'Starter',
    currentStep: 3,
    totalSteps: 5,
    status: 'progress',
    updatedAt: '1 hour ago',
  },
  {
    id: 'act-4',
    learnerName: 'Noah Patel',
    email: 'noah.p@example.com',
    projectTitle: 'Local Café',
    projectType: 'Starter',
    currentStep: 4,
    totalSteps: 7,
    status: 'followup',
    updatedAt: '2 hours ago',
  },
  {
    id: 'act-5',
    learnerName: 'Sofia Rossi',
    email: 'sofia.r@example.com',
    projectTitle: 'Personal Portfolio',
    projectType: 'Starter',
    currentStep: 6,
    totalSteps: 6,
    status: 'done',
    updatedAt: '4 hours ago',
  },
];
