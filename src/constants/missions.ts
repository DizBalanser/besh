export interface Mission {
  id: string;
  name: string;
  description: string;
  emoji: string;
  xpReward: number;
  durationDays: number;
  tasks: string[];
  progress: number;
  total: number;
  active: boolean;
}

export const WEEKLY_MISSIONS: Mission[] = [
  { id: 'm1', name: 'Conquer Sugar Week', description: 'Log all your meals for 7 days straight', emoji: '🍽️', xpReward: 200, durationDays: 7, tasks: ['Log breakfast', 'Log lunch', 'Log dinner'], progress: 4, total: 7, active: true },
  { id: 'm2', name: 'Morning Warrior', description: 'Log glucose before 9 AM for 5 days', emoji: '🌅', xpReward: 150, durationDays: 7, tasks: ['Early glucose log'], progress: 3, total: 5, active: false },
  { id: 'm3', name: 'Step Champion', description: 'Take a 10-min walk after 5 meals', emoji: '🚶', xpReward: 180, durationDays: 7, tasks: ['Post-meal walk'], progress: 2, total: 5, active: false },
  { id: 'm4', name: 'Med Master', description: 'Zero missed medications this week', emoji: '💊', xpReward: 250, durationDays: 7, tasks: ['Take all meds on time'], progress: 5, total: 7, active: false },
  { id: 'm5', name: 'Data Hero', description: 'Log every metric for 3 days straight', emoji: '📊', xpReward: 120, durationDays: 3, tasks: ['Glucose', 'Meds', 'Meals', 'Activity'], progress: 1, total: 3, active: false },
];

export const REWARDS = [
  { id: 'r1', name: 'Free Lab Test', emoji: '🧪', xpCost: 500, description: 'Get a free glucose lab test at partner clinics', category: 'Health' },
  { id: 'r2', name: '10% Pharmacy Discount', emoji: '💊', xpCost: 300, description: 'Discount on your next medication purchase', category: 'Health' },
  { id: 'r3', name: 'Clinic Visit Credit', emoji: '🏥', xpCost: 1000, description: 'Credit toward your next doctor visit', category: 'Health' },
  { id: 'r4', name: 'Health Box Surprise', emoji: '🎁', xpCost: 750, description: 'A curated box of healthy snacks and supplies', category: 'Lifestyle' },
  { id: 'r5', name: 'Premium Coach Week', emoji: '🤖', xpCost: 200, description: '7 days of advanced AI coaching features', category: 'Exclusive' },
  { id: 'r6', name: 'Custom Avatar Outfit', emoji: '👕', xpCost: 150, description: 'Unlock a special look for your companion', category: 'Exclusive' },
];
