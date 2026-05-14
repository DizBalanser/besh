import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface UserProfile {
  name: string;
  goal: string;
  avatarId: string;
  xp: number;
  streak: number;
  hasOnboarded: boolean;
}

interface UserContextType {
  user: UserProfile;
  setName: (n: string) => void;
  setGoal: (g: string) => void;
  setAvatarId: (id: string) => void;
  addXP: (amount: number) => void;
  setStreak: (s: number) => void;
  completeOnboarding: () => void;
}

const defaultUser: UserProfile = {
  name: 'Friend',
  goal: 'Stay consistent',
  avatarId: 'sunny',
  xp: 2450,
  streak: 12,
  hasOnboarded: false,
};

const UserContext = createContext<UserContextType>({
  user: defaultUser,
  setName: () => {},
  setGoal: () => {},
  setAvatarId: () => {},
  addXP: () => {},
  setStreak: () => {},
  completeOnboarding: () => {},
});

const USER_KEY = '@besh_user';

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile>(defaultUser);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(USER_KEY).then(raw => {
      if (raw) {
        try { setUser(JSON.parse(raw)); } catch {}
      }
      setLoaded(true);
    });
  }, []);

  const save = (u: UserProfile) => {
    setUser(u);
    AsyncStorage.setItem(USER_KEY, JSON.stringify(u));
  };

  const value = useMemo(() => ({
    user,
    setName: (n: string) => save({ ...user, name: n }),
    setGoal: (g: string) => save({ ...user, goal: g }),
    setAvatarId: (id: string) => save({ ...user, avatarId: id }),
    addXP: (amount: number) => save({ ...user, xp: user.xp + amount }),
    setStreak: (s: number) => save({ ...user, streak: s }),
    completeOnboarding: () => save({ ...user, hasOnboarded: true }),
  }), [user]);

  if (!loaded) return null;

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export const useUser = () => useContext(UserContext);
