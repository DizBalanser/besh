import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// --- Types ---
export interface GlucoseLog { id: string; value: number; timing: string; ts: number; }
export interface MedLog { id: string; name: string; dose: string; ts: number; }
export interface MealLog { id: string; name: string; carbs: number; ts: number; }
export interface ActivityLog { id: string; name: string; duration: number; ts: number; }
export interface DailyTask { id: string; title: string; subtitle: string; iconName: string; completed: boolean; xp: number; iconColor: string; }

export interface AppData {
  glucoseLogs: GlucoseLog[];
  medLogs: MedLog[];
  mealLogs: MealLog[];
  activityLogs: ActivityLog[];
  dailyTasks: DailyTask[];
  completedTaskIds: string[]; // per-day
  lastTaskDate: string; // YYYY-MM-DD
  totalXP: number;
  streak: number;
  lastLogDate: string;
  likedPosts: string[];
  redeemedRewards: string[];
  geminiKey: string;
}

const today = () => new Date().toISOString().slice(0, 10);

const defaultTasks: DailyTask[] = [
  { id: 't1', title: 'Log morning glucose', subtitle: 'Before breakfast', iconName: 'Droplets', completed: false, xp: 15, iconColor: '#EF4444' },
  { id: 't2', title: 'Take Metformin', subtitle: '500mg with meal', iconName: 'Pill', completed: false, xp: 10, iconColor: '#1A9E8C' },
  { id: 't3', title: 'Log breakfast', subtitle: 'Track your carbs', iconName: 'Utensils', completed: false, xp: 10, iconColor: '#F59E0B' },
  { id: 't4', title: '10-minute walk', subtitle: 'Post-meal activity', iconName: 'Footprints', completed: false, xp: 20, iconColor: '#10B981' },
  { id: 't5', title: 'Log evening glucose', subtitle: 'Before dinner', iconName: 'Droplets', completed: false, xp: 15, iconColor: '#EF4444' },
  { id: 't6', title: 'Take evening meds', subtitle: 'After dinner', iconName: 'Pill', completed: false, xp: 10, iconColor: '#1A9E8C' },
];

const defaultData: AppData = {
  glucoseLogs: [],
  medLogs: [],
  mealLogs: [],
  activityLogs: [],
  dailyTasks: defaultTasks,
  completedTaskIds: [],
  lastTaskDate: today(),
  totalXP: 0,
  streak: 0,
  lastLogDate: '',
  likedPosts: [],
  redeemedRewards: [],
  geminiKey: 'AIzaSyAB3I_gFEcP4bccgBZeCDvos9303-GdeUQ',
};

interface DataContextType {
  data: AppData;
  // Tasks
  toggleTask: (id: string) => void;
  getCompletedToday: () => number;
  getTotalTasks: () => number;
  // Logging
  addGlucoseLog: (value: number, timing: string) => void;
  addMedLog: (name: string, dose: string) => void;
  addMealLog: (name: string, carbs: number) => void;
  addActivityLog: (name: string, duration: number) => void;
  // XP & Streak
  addXP: (amount: number) => void;
  // Social
  toggleLike: (postId: string) => void;
  isLiked: (postId: string) => boolean;
  // Rewards
  redeemReward: (rewardId: string, cost: number) => boolean;
  isRedeemed: (rewardId: string) => boolean;
  // AI Key
  setGeminiKey: (key: string) => void;
  // Calendar helpers
  getLogsForDate: (date: string) => { glucose: GlucoseLog[]; meds: MedLog[]; meals: MealLog[]; activities: ActivityLog[] };
  getDaysWithLogs: () => string[];
  // Stats
  getWeeklyAdherence: () => number;
  getAverageGlucose: (days: number) => number;
}

const DataContext = createContext<DataContextType>({} as DataContextType);
const DATA_KEY = '@besh_data';

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<AppData>(defaultData);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(DATA_KEY).then(raw => {
      if (raw) {
        try {
          const parsed = JSON.parse(raw);
          setData({ ...defaultData, ...parsed });
        } catch {}
      }
      setLoaded(true);
    });
  }, []);

  const save = useCallback((newData: AppData) => {
    setData(newData);
    AsyncStorage.setItem(DATA_KEY, JSON.stringify(newData));
  }, []);

  const ensureToday = useCallback((d: AppData): AppData => {
    const t = today();
    if (d.lastTaskDate !== t) {
      // New day: reset tasks, check streak
      const hadActivity = d.completedTaskIds.length > 0;
      const newStreak = hadActivity ? d.streak + 1 : 0;
      return {
        ...d,
        dailyTasks: defaultTasks,
        completedTaskIds: [],
        lastTaskDate: t,
        streak: newStreak,
      };
    }
    return d;
  }, []);

  const toggleTask = useCallback((id: string) => {
    setData(prev => {
      const d = ensureToday(prev);
      const isCompleting = !d.completedTaskIds.includes(id);
      const newCompleted = isCompleting
        ? [...d.completedTaskIds, id]
        : d.completedTaskIds.filter(x => x !== id);
      const task = d.dailyTasks.find(t => t.id === id);
      const xpDelta = task ? (isCompleting ? task.xp : -task.xp) : 0;
      const newData = {
        ...d,
        completedTaskIds: newCompleted,
        dailyTasks: d.dailyTasks.map(t => t.id === id ? { ...t, completed: isCompleting } : t),
        totalXP: Math.max(0, d.totalXP + xpDelta),
        lastLogDate: today(),
      };
      save(newData);
      return newData;
    });
  }, [save, ensureToday]);

  const addGlucoseLog = useCallback((value: number, timing: string) => {
    setData(prev => {
      const log: GlucoseLog = { id: Date.now().toString(), value, timing, ts: Date.now() };
      const d = { ...prev, glucoseLogs: [...prev.glucoseLogs, log], totalXP: prev.totalXP + 15, lastLogDate: today() };
      save(d); return d;
    });
  }, [save]);

  const addMedLog = useCallback((name: string, dose: string) => {
    setData(prev => {
      const log: MedLog = { id: Date.now().toString(), name, dose, ts: Date.now() };
      const d = { ...prev, medLogs: [...prev.medLogs, log], totalXP: prev.totalXP + 10, lastLogDate: today() };
      save(d); return d;
    });
  }, [save]);

  const addMealLog = useCallback((name: string, carbs: number) => {
    setData(prev => {
      const log: MealLog = { id: Date.now().toString(), name, carbs, ts: Date.now() };
      const d = { ...prev, mealLogs: [...prev.mealLogs, log], totalXP: prev.totalXP + 10, lastLogDate: today() };
      save(d); return d;
    });
  }, [save]);

  const addActivityLog = useCallback((name: string, duration: number) => {
    setData(prev => {
      const log: ActivityLog = { id: Date.now().toString(), name, duration, ts: Date.now() };
      const d = { ...prev, activityLogs: [...prev.activityLogs, log], totalXP: prev.totalXP + 20, lastLogDate: today() };
      save(d); return d;
    });
  }, [save]);

  const addXP = useCallback((amount: number) => {
    setData(prev => { const d = { ...prev, totalXP: prev.totalXP + amount }; save(d); return d; });
  }, [save]);

  const toggleLike = useCallback((postId: string) => {
    setData(prev => {
      const liked = prev.likedPosts.includes(postId);
      const d = { ...prev, likedPosts: liked ? prev.likedPosts.filter(x => x !== postId) : [...prev.likedPosts, postId] };
      save(d); return d;
    });
  }, [save]);

  const isLiked = useCallback((postId: string) => data.likedPosts.includes(postId), [data.likedPosts]);

  const redeemReward = useCallback((rewardId: string, cost: number): boolean => {
    if (data.totalXP < cost || data.redeemedRewards.includes(rewardId)) return false;
    const d = { ...data, totalXP: data.totalXP - cost, redeemedRewards: [...data.redeemedRewards, rewardId] };
    save(d); return true;
  }, [data, save]);

  const isRedeemed = useCallback((rewardId: string) => data.redeemedRewards.includes(rewardId), [data.redeemedRewards]);

  const setGeminiKey = useCallback((key: string) => {
    const d = { ...data, geminiKey: key }; save(d);
  }, [data, save]);

  const getLogsForDate = useCallback((date: string) => {
    const start = new Date(date).setHours(0, 0, 0, 0);
    const end = new Date(date).setHours(23, 59, 59, 999);
    return {
      glucose: data.glucoseLogs.filter(l => l.ts >= start && l.ts <= end),
      meds: data.medLogs.filter(l => l.ts >= start && l.ts <= end),
      meals: data.mealLogs.filter(l => l.ts >= start && l.ts <= end),
      activities: data.activityLogs.filter(l => l.ts >= start && l.ts <= end),
    };
  }, [data]);

  const getDaysWithLogs = useCallback(() => {
    const allTs = [
      ...data.glucoseLogs.map(l => l.ts),
      ...data.medLogs.map(l => l.ts),
      ...data.mealLogs.map(l => l.ts),
      ...data.activityLogs.map(l => l.ts),
    ];
    const days = new Set(allTs.map(ts => new Date(ts).toISOString().slice(0, 10)));
    return Array.from(days);
  }, [data]);

  const getWeeklyAdherence = useCallback(() => {
    const now = Date.now();
    const week = 7 * 24 * 60 * 60 * 1000;
    const recentLogs = [...data.glucoseLogs, ...data.medLogs, ...data.mealLogs, ...data.activityLogs]
      .filter(l => l.ts > now - week);
    const daysLogged = new Set(recentLogs.map(l => new Date(l.ts).toISOString().slice(0, 10))).size;
    return Math.round((daysLogged / 7) * 100);
  }, [data]);

  const getAverageGlucose = useCallback((days: number) => {
    const cutoff = Date.now() - days * 24 * 60 * 60 * 1000;
    const recent = data.glucoseLogs.filter(l => l.ts > cutoff);
    if (recent.length === 0) return 0;
    return Math.round(recent.reduce((a, l) => a + l.value, 0) / recent.length);
  }, [data]);

  const value = useMemo(() => ({
    data, toggleTask, getCompletedToday: () => data.completedTaskIds.length,
    getTotalTasks: () => data.dailyTasks.length, addGlucoseLog, addMedLog, addMealLog,
    addActivityLog, addXP, toggleLike, isLiked, redeemReward, isRedeemed, setGeminiKey,
    getLogsForDate, getDaysWithLogs, getWeeklyAdherence, getAverageGlucose,
  }), [data, toggleTask, addGlucoseLog, addMedLog, addMealLog, addActivityLog, addXP,
    toggleLike, isLiked, redeemReward, isRedeemed, setGeminiKey, getLogsForDate,
    getDaysWithLogs, getWeeklyAdherence, getAverageGlucose]);

  if (!loaded) return null;
  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export const useData = () => useContext(DataContext);
