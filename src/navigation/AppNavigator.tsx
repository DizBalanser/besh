import React from 'react';
import { Platform } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home, TrendingUp, PlusCircle, Users, MessageCircle, Settings, Gift } from 'lucide-react-native';
import { useTheme } from '../contexts/ThemeContext';
import { Shadow } from '../constants/theme';

import HomeScreen from '../screens/HomeScreen';
import ProgressScreen from '../screens/ProgressScreen';
import LoggingScreen from '../screens/LoggingScreen';
import SocialScreen from '../screens/SocialScreen';
import CoachScreen from '../screens/CoachScreen';
import SettingsScreen from '../screens/SettingsScreen';
import RewardsScreen from '../screens/RewardsScreen';

const Tab = createBottomTabNavigator();

const tabConfig = [
  { name: 'Home', component: HomeScreen, icon: Home },
  { name: 'Progress', component: ProgressScreen, icon: TrendingUp },
  { name: 'Quick Log', component: LoggingScreen, icon: PlusCircle },
  { name: 'Community', component: SocialScreen, icon: Users },
  { name: 'Coach', component: CoachScreen, icon: MessageCircle },
  { name: 'Settings', component: SettingsScreen, icon: Settings },
  { name: 'Rewards', component: RewardsScreen, icon: Gift, hidden: true },
];

export default function AppNavigator() {
  const { colors } = useTheme();

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: colors.card,
            borderTopColor: colors.border,
            borderTopWidth: 1,
            paddingTop: 8,
            paddingBottom: Platform.OS === 'ios' ? 28 : 12,
            height: Platform.OS === 'ios' ? 88 : 68,
            ...Shadow.sm,
          },
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.mutedForeground,
          tabBarLabelStyle: {
            fontSize: 10,
            fontWeight: '500',
            marginTop: 2,
          },
        }}
      >
        {tabConfig.map((tab) => (
          <Tab.Screen
            key={tab.name}
            name={tab.name}
            component={tab.component}
            options={{
              tabBarIcon: ({ color, focused }) => (
                <tab.icon
                  size={22}
                  color={color}
                  strokeWidth={focused ? 2.5 : 2}
                />
              ),
              tabBarButton: (tab as any).hidden ? () => null : undefined,
            }}
          />
        ))}
      </Tab.Navigator>
    </NavigationContainer>
  );
}
