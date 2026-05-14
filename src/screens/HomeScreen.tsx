import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet, Modal } from 'react-native';
import { Flame, Zap, CheckCircle2, Droplets, Pill, Utensils, Footprints, Sparkles, ChevronRight, Trophy, Gift, Star } from 'lucide-react-native';
import { useTheme } from '../contexts/ThemeContext';
import { useUser } from '../contexts/UserContext';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ProgressBar } from '../components/ui/ProgressBar';
import { AVATARS, getAvatarState, getAvatarGreeting } from '../constants/avatars';
import { getLevelForXP, getNextLevel, getXPProgress } from '../constants/levels';
import { WEEKLY_MISSIONS } from '../constants/missions';
import { Shadow, Radius } from '../constants/theme';

const tasks = [
  { id: '1', title: 'Log morning glucose', subtitle: 'Before breakfast', icon: Droplets, completed: false, xp: 15, iconColor: '#EF4444' },
  { id: '2', title: 'Take Metformin', subtitle: '500mg with meal', icon: Pill, completed: true, xp: 10, iconColor: '#1A9E8C' },
  { id: '3', title: 'Log breakfast', subtitle: 'Track your carbs', icon: Utensils, completed: false, xp: 10, iconColor: '#F59E0B' },
  { id: '4', title: '10-minute walk', subtitle: 'Post-meal activity', icon: Footprints, completed: false, xp: 20, iconColor: '#10B981' },
];

export default function HomeScreen() {
  const { colors } = useTheme();
  const { user } = useUser();
  const [taskList, setTaskList] = useState(tasks);
  const [showLevelUp, setShowLevelUp] = useState(false);
  const done = taskList.filter(t => t.completed).length;
  const totalXP = taskList.filter(t => t.completed).reduce((a, t) => a + t.xp, 0);
  const avatar = AVATARS.find(a => a.id === user.avatarId) || AVATARS[0];
  const avatarState = getAvatarState(user.streak, done, taskList.length);
  const level = getLevelForXP(user.xp);
  const nextLvl = getNextLevel(user.xp);
  const xpProg = getXPProgress(user.xp);
  const hour = new Date().getHours();
  const greeting = getAvatarGreeting(user.name, avatar.name, user.streak, hour);
  const activeMission = WEEKLY_MISSIONS.find(m => m.active);

  const toggleTask = (id: string) => setTaskList(p => p.map(t => t.id === id ? { ...t, completed: !t.completed } : t));

  return (
    <ScrollView style={[s.root, { backgroundColor: colors.background }]} contentContainerStyle={s.pad} showsVerticalScrollIndicator={false}>
      {/* Header with level */}
      <View style={s.header}>
        <View><Text style={[s.greet, { color: colors.mutedForeground }]}>{hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening'}</Text><Text style={[s.name, { color: colors.foreground }]}>{user.name}</Text></View>
        <View style={s.badges}>
          <View style={[s.badge, { backgroundColor: colors.accent + '30' }]}><Flame size={16} color={colors.accent} /><Text style={[s.badgeT, { color: colors.accent }]}>{user.streak}</Text></View>
          <View style={[s.badge, { backgroundColor: colors.primary + '18' }]}><Zap size={16} color={colors.primary} /><Text style={[s.badgeT, { color: colors.primary }]}>{user.xp.toLocaleString()}</Text></View>
        </View>
      </View>

      {/* Avatar companion card */}
      <View style={[s.avatarCard, { backgroundColor: avatar.color + '15' }]}>
        <Text style={s.avatarEmoji}>{avatar.emoji[avatarState]}</Text>
        <View style={s.f1}>
          <View style={s.avNameRow}><Text style={[s.avName, { color: colors.foreground }]}>{avatar.name}</Text><View style={[s.lvlBadge, { backgroundColor: colors.primary + '20' }]}><Text style={[s.lvlT, { color: colors.primary }]}>{level.emoji} Lv.{level.level}</Text></View></View>
          <Text style={[s.avMsg, { color: colors.mutedForeground }]}>{greeting}</Text>
          {nextLvl && <View style={{ marginTop: 8 }}><View style={s.xpRow}><Text style={{ color: colors.mutedForeground, fontSize: 11 }}>{xpProg.current}/{xpProg.needed} XP to {nextLvl.title}</Text></View><ProgressBar progress={xpProg.percent} height={6} fillColor={avatar.color} trackColor={colors.muted} /></View>}
        </View>
      </View>

      {/* Active Mission Banner */}
      {activeMission && (
        <Pressable style={[s.missionBanner, { backgroundColor: colors.primary }, Shadow.md]}>
          <View style={s.f1}>
            <View style={s.mRow}><Text style={s.mEmoji}>{activeMission.emoji}</Text><Text style={s.mLabel}>Active Mission</Text></View>
            <Text style={s.mTitle}>{activeMission.name}</Text>
            <View style={{ marginTop: 8 }}><ProgressBar progress={(activeMission.progress / activeMission.total) * 100} height={6} trackColor="rgba(255,255,255,0.25)" fillColor="#FFF" /><Text style={s.mProg}>{activeMission.progress}/{activeMission.total} days · +{activeMission.xpReward} XP</Text></View>
          </View>
          <ChevronRight size={20} color="rgba(255,255,255,0.6)" />
        </Pressable>
      )}

      {/* AI Coach Card */}
      <View style={[s.coachCard, Shadow.lg]}>
        <View style={s.coachRow}><View style={s.coachIco}><Sparkles size={20} color="#FFF" /></View><View style={s.f1}><Text style={s.coachLbl}>AI Coach</Text><Text style={s.coachMsg}>Great job keeping your streak! Your glucose levels have been stable this week. Let's aim for that 10-minute walk today.</Text></View></View>
        <Pressable style={s.coachBtn}><Text style={s.coachBtnT}>Get tips</Text><ChevronRight size={16} color="#FFF" /></Pressable>
      </View>

      {/* Stats */}
      <View style={s.row3}>
        <Card style={s.f1}><CardContent style={s.statC}><View style={s.statR}><Trophy size={16} color={colors.accent} /><Text style={[s.statV, { color: colors.foreground }]}>{done}/{taskList.length}</Text></View><Text style={[s.statL, { color: colors.mutedForeground }]}>Tasks</Text></CardContent></Card>
        <Card style={s.f1}><CardContent style={s.statC}><View style={s.statR}><Zap size={16} color={colors.primary} /><Text style={[s.statV, { color: colors.foreground }]}>+{totalXP}</Text></View><Text style={[s.statL, { color: colors.mutedForeground }]}>XP today</Text></CardContent></Card>
        <Card style={s.f1}><CardContent style={s.statC}><Text style={[s.statV, { color: '#10B981' }]}>92%</Text><Text style={[s.statL, { color: colors.mutedForeground }]}>Adherence</Text></CardContent></Card>
      </View>

      {/* Today's Missions */}
      <View style={s.secH}><Text style={[s.secT, { color: colors.foreground }]}>Today's Missions</Text><Text style={[s.secC, { color: colors.mutedForeground }]}>{done} of {taskList.length}</Text></View>
      {taskList.map(task => { const I = task.icon; return (
        <Pressable key={task.id} onPress={() => toggleTask(task.id)} style={({ pressed }) => [{ opacity: pressed ? 0.85 : 1 }]}>
          <Card style={task.completed ? { backgroundColor: colors.muted + '80' } : undefined}>
            <CardContent style={s.taskRow}>
              <View style={[s.taskIco, { backgroundColor: task.completed ? '#10B981' : colors.muted }]}>{task.completed ? <CheckCircle2 size={20} color="#FFF" /> : <I size={20} color={task.iconColor} />}</View>
              <View style={s.f1}><Text style={[s.taskT, { color: colors.foreground }, task.completed && { color: colors.mutedForeground, textDecorationLine: 'line-through' }]}>{task.title}</Text><Text style={{ color: colors.mutedForeground, fontSize: 13 }}>{task.subtitle}</Text></View>
              <View style={[s.xpB, { backgroundColor: colors.accent + '18' }]}><Zap size={12} color={colors.accent} /><Text style={[s.xpT, { color: colors.accent }]}>+{task.xp}</Text></View>
            </CardContent>
          </Card>
        </Pressable>
      ); })}

      {/* Rewards peek */}
      <Pressable style={[s.rewardPeek, { backgroundColor: colors.accent + '12', borderColor: colors.accent + '30' }]}>
        <Gift size={20} color={colors.accent} /><View style={s.f1}><Text style={[s.t14b, { color: colors.foreground }]}>Earn rewards for your progress!</Text><Text style={{ color: colors.mutedForeground, fontSize: 12 }}>Visit the Rewards store →</Text></View><Star size={16} color={colors.accent} />
      </Pressable>

      {/* CTA */}
      <Button variant="default" size="lg" fullWidth onPress={() => {}} style={[s.cta, Shadow.lg]}><Droplets size={20} color="#FFF" /><Text style={s.ctaT}>Log Glucose Reading</Text></Button>
      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1 }, pad: { padding: 16, gap: 16 }, f1: { flex: 1 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 8 },
  greet: { fontSize: 14 }, name: { fontSize: 24, fontWeight: '700' },
  badges: { flexDirection: 'row', gap: 8 },
  badge: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999 },
  badgeT: { fontSize: 14, fontWeight: '600' },
  // Avatar
  avatarCard: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16, borderRadius: Radius.xl },
  avatarEmoji: { fontSize: 48 },
  avNameRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  avName: { fontSize: 16, fontWeight: '700' },
  lvlBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 999 },
  lvlT: { fontSize: 12, fontWeight: '600' },
  avMsg: { fontSize: 13, lineHeight: 18, marginTop: 4 },
  xpRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  // Mission
  missionBanner: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: Radius.xl, gap: 8 },
  mRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  mEmoji: { fontSize: 18 }, mLabel: { color: 'rgba(255,255,255,0.7)', fontSize: 12, fontWeight: '500' },
  mTitle: { color: '#FFF', fontSize: 17, fontWeight: '700', marginTop: 2 },
  mProg: { color: 'rgba(255,255,255,0.8)', fontSize: 12, marginTop: 4 },
  // Coach
  coachCard: { borderRadius: Radius.xl, padding: 16, backgroundColor: '#5B3DC8' },
  coachRow: { flexDirection: 'row', gap: 12 },
  coachIco: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  coachLbl: { fontSize: 13, fontWeight: '500', color: 'rgba(255,255,255,0.8)' },
  coachMsg: { fontSize: 14, lineHeight: 21, color: '#FFF', marginTop: 4 },
  coachBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: 'rgba(255,255,255,0.2)', alignSelf: 'flex-start', paddingHorizontal: 14, paddingVertical: 8, borderRadius: Radius.md, marginTop: 12 },
  coachBtnT: { color: '#FFF', fontSize: 13, fontWeight: '500' },
  // Stats
  row3: { flexDirection: 'row', gap: 10 },
  statC: { alignItems: 'center', padding: 12 },
  statR: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  statV: { fontSize: 18, fontWeight: '700' }, statL: { fontSize: 11, marginTop: 4 },
  // Section
  secH: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  secT: { fontSize: 18, fontWeight: '600' }, secC: { fontSize: 14 },
  // Task
  taskRow: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16 },
  taskIco: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },
  taskT: { fontSize: 15, fontWeight: '500' },
  xpB: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 999 },
  xpT: { fontSize: 12, fontWeight: '600' },
  // Reward peek
  rewardPeek: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: Radius.lg, borderWidth: 1 },
  t14b: { fontSize: 14, fontWeight: '600' },
  // CTA
  cta: { height: 56, borderRadius: Radius.lg },
  ctaT: { color: '#FFF', fontSize: 17, fontWeight: '600' },
});
