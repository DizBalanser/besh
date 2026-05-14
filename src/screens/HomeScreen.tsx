import React, { useState, useEffect, useRef } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Flame, Zap, CheckCircle2, Droplets, Pill, Utensils, Footprints, Sparkles, ChevronRight, Trophy, Gift, Star, Circle } from 'lucide-react-native';
import { useTheme } from '../contexts/ThemeContext';
import { useUser } from '../contexts/UserContext';
import { useData } from '../contexts/DataContext';
import { Card, CardContent } from '../components/ui/Card';
import { ProgressBar } from '../components/ui/ProgressBar';
import LevelUpModal from '../components/LevelUpModal';
import { AVATARS, getAvatarState, getAvatarGreeting } from '../constants/avatars';
import { getLevelForXP, getNextLevel, getXPProgress } from '../constants/levels';
import { WEEKLY_MISSIONS } from '../constants/missions';
import { Shadow, Radius } from '../constants/theme';

const ICONS: Record<string, any> = { Droplets, Pill, Utensils, Footprints };

export default function HomeScreen({ navigation }: any) {
  const { colors } = useTheme();
  const { user } = useUser();
  const { data, toggleTask, getCompletedToday, getTotalTasks, getWeeklyAdherence } = useData();
  const prevLevelRef = useRef(getLevelForXP(data.totalXP).level);
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [levelUpInfo, setLevelUpInfo] = useState({ level: 1, title: 'Rookie', emoji: '🌱' });

  const done = getCompletedToday();
  const total = getTotalTasks();
  const todayXP = data.dailyTasks.filter(t => data.completedTaskIds.includes(t.id)).reduce((a, t) => a + t.xp, 0);
  const avatar = AVATARS.find(a => a.id === user.avatarId) || AVATARS[0];
  const avatarState = getAvatarState(data.streak, done, total);
  const level = getLevelForXP(data.totalXP);
  const nextLvl = getNextLevel(data.totalXP);
  const xpProg = getXPProgress(data.totalXP);
  const hour = new Date().getHours();
  const greeting = getAvatarGreeting(user.name, avatar.name, data.streak, hour);
  const adherence = getWeeklyAdherence();
  const activeMission = WEEKLY_MISSIONS.find(m => m.active);

  // Detect level-up
  useEffect(() => {
    const newLevel = getLevelForXP(data.totalXP).level;
    if (newLevel > prevLevelRef.current) {
      const lvl = getLevelForXP(data.totalXP);
      setLevelUpInfo({ level: lvl.level, title: lvl.title, emoji: lvl.emoji });
      setShowLevelUp(true);
    }
    prevLevelRef.current = newLevel;
  }, [data.totalXP]);

  const handleToggle = (taskId: string) => {
    toggleTask(taskId);
  };

  return (
    <ScrollView style={[s.root, { backgroundColor: colors.background }]} contentContainerStyle={s.pad} showsVerticalScrollIndicator={false}>
      <LevelUpModal visible={showLevelUp} level={levelUpInfo.level} title={levelUpInfo.title} emoji={levelUpInfo.emoji} avatarEmoji={avatar.emoji.celebrating} onDismiss={() => setShowLevelUp(false)} />

      {/* Header */}
      <View style={s.header}>
        <View><Text style={[s.greet, { color: colors.mutedForeground }]}>{hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening'}</Text><Text style={[s.name, { color: colors.foreground }]}>{user.name}</Text></View>
        <View style={s.badges}>
          <View style={[s.badge, { backgroundColor: colors.accent + '30' }]}><Flame size={16} color={colors.accent} /><Text style={[s.badgeT, { color: colors.accent }]}>{data.streak}</Text></View>
          <View style={[s.badge, { backgroundColor: colors.primary + '18' }]}><Zap size={16} color={colors.primary} /><Text style={[s.badgeT, { color: colors.primary }]}>{data.totalXP.toLocaleString()}</Text></View>
        </View>
      </View>

      {/* Avatar */}
      <View style={[s.avatarCard, { backgroundColor: avatar.color + '15' }]}>
        <Text style={s.avatarEmoji}>{avatar.emoji[avatarState]}</Text>
        <View style={s.f1}>
          <View style={s.avNameRow}><Text style={[s.avName, { color: colors.foreground }]}>{avatar.name}</Text><View style={[s.lvlBadge, { backgroundColor: colors.primary + '20' }]}><Text style={[s.lvlT, { color: colors.primary }]}>{level.emoji} Lv.{level.level}</Text></View></View>
          <Text style={[s.avMsg, { color: colors.mutedForeground }]}>{greeting}</Text>
          {nextLvl && <View style={{ marginTop: 8 }}><View style={s.xpRow}><Text style={{ color: colors.mutedForeground, fontSize: 11 }}>{xpProg.current}/{xpProg.needed} XP to {nextLvl.title}</Text></View><ProgressBar progress={xpProg.percent} height={6} fillColor={avatar.color} trackColor={colors.muted} /></View>}
        </View>
      </View>

      {/* Active Mission */}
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

      {/* AI Coach */}
      <Pressable onPress={() => navigation.navigate('Coach')} style={[s.coachCard, Shadow.lg]}>
        <View style={s.coachRow}><View style={s.coachIco}><Sparkles size={20} color="#FFF" /></View><View style={s.f1}><Text style={s.coachLbl}>AI Coach</Text><Text style={s.coachMsg}>{data.streak > 3 ? `Great job keeping your ${data.streak}-day streak!` : 'Ready to help you stay on track.'} {adherence > 0 ? `${adherence}% adherence this week.` : 'Start logging to track adherence.'}</Text></View></View>
        <Pressable onPress={() => navigation.navigate('Coach')} style={s.coachBtn}><Text style={s.coachBtnT}>Get tips</Text><ChevronRight size={16} color="#FFF" /></Pressable>
      </Pressable>

      {/* Stats */}
      <View style={s.row3}>
        <Card style={s.f1}><CardContent style={s.statC}><View style={s.statR}><Trophy size={16} color={colors.accent} /><Text style={[s.statV, { color: colors.foreground }]}>{done}/{total}</Text></View><Text style={[s.statL, { color: colors.mutedForeground }]}>Tasks</Text></CardContent></Card>
        <Card style={s.f1}><CardContent style={s.statC}><View style={s.statR}><Zap size={16} color={colors.primary} /><Text style={[s.statV, { color: colors.foreground }]}>+{todayXP}</Text></View><Text style={[s.statL, { color: colors.mutedForeground }]}>XP today</Text></CardContent></Card>
        <Card style={s.f1}><CardContent style={s.statC}><Text style={[s.statV, { color: adherence > 70 ? '#10B981' : colors.accent }]}>{adherence}%</Text><Text style={[s.statL, { color: colors.mutedForeground }]}>Adherence</Text></CardContent></Card>
      </View>

      {/* Tasks */}
      <View style={s.secH}><Text style={[s.secT, { color: colors.foreground }]}>Today's Missions</Text><Text style={[s.secC, { color: colors.mutedForeground }]}>{done} of {total}</Text></View>
      {data.dailyTasks.map(task => {
        const completed = data.completedTaskIds.includes(task.id);
        const Icon = ICONS[task.iconName] || Circle;
        return (
          <Pressable key={task.id} onPress={() => handleToggle(task.id)} style={({ pressed }) => [{ opacity: pressed ? 0.85 : 1 }]}>
            <Card style={completed ? { backgroundColor: colors.muted + '80' } : undefined}>
              <CardContent style={s.taskRow}>
                <View style={[s.taskIco, { backgroundColor: completed ? '#10B981' : colors.muted }]}>{completed ? <CheckCircle2 size={20} color="#FFF" /> : <Icon size={20} color={task.iconColor} />}</View>
                <View style={s.f1}><Text style={[s.taskT, { color: colors.foreground }, completed && { color: colors.mutedForeground, textDecorationLine: 'line-through' }]}>{task.title}</Text><Text style={{ color: colors.mutedForeground, fontSize: 13 }}>{task.subtitle}</Text></View>
                <View style={[s.xpB, { backgroundColor: colors.accent + '18' }]}><Zap size={12} color={colors.accent} /><Text style={[s.xpT, { color: colors.accent }]}>+{task.xp}</Text></View>
              </CardContent>
            </Card>
          </Pressable>
        );
      })}

      {/* Rewards peek */}
      <Pressable onPress={() => navigation.navigate('Rewards')} style={[s.rewardPeek, { backgroundColor: colors.accent + '12', borderColor: colors.accent + '30' }]}>
        <Gift size={20} color={colors.accent} /><View style={s.f1}><Text style={[s.t14b, { color: colors.foreground }]}>Earn rewards for your progress!</Text><Text style={{ color: colors.mutedForeground, fontSize: 12 }}>Visit the Rewards store →</Text></View><Star size={16} color={colors.accent} />
      </Pressable>

      {/* Log Glucose CTA */}
      <Pressable onPress={() => navigation.navigate('Quick Log')} style={[s.cta, { backgroundColor: colors.primary }, Shadow.lg]}>
        <Droplets size={20} color="#FFF" /><Text style={s.ctaT}>Log Glucose Reading</Text>
      </Pressable>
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
  avatarCard: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16, borderRadius: Radius.xl },
  avatarEmoji: { fontSize: 48 },
  avNameRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  avName: { fontSize: 16, fontWeight: '700' },
  lvlBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 999 },
  lvlT: { fontSize: 12, fontWeight: '600' },
  avMsg: { fontSize: 13, lineHeight: 18, marginTop: 4 },
  xpRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  missionBanner: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: Radius.xl, gap: 8 },
  mRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  mEmoji: { fontSize: 18 }, mLabel: { color: 'rgba(255,255,255,0.7)', fontSize: 12, fontWeight: '500' },
  mTitle: { color: '#FFF', fontSize: 17, fontWeight: '700', marginTop: 2 },
  mProg: { color: 'rgba(255,255,255,0.8)', fontSize: 12, marginTop: 4 },
  coachCard: { borderRadius: Radius.xl, padding: 16, backgroundColor: '#5B3DC8' },
  coachRow: { flexDirection: 'row', gap: 12 },
  coachIco: { width: 36, height: 36, borderRadius: 18, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  coachLbl: { fontSize: 13, fontWeight: '500', color: 'rgba(255,255,255,0.8)' },
  coachMsg: { fontSize: 14, lineHeight: 21, color: '#FFF', marginTop: 4 },
  coachBtn: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: 'rgba(255,255,255,0.2)', alignSelf: 'flex-start', paddingHorizontal: 14, paddingVertical: 8, borderRadius: Radius.md, marginTop: 12 },
  coachBtnT: { color: '#FFF', fontSize: 13, fontWeight: '500' },
  row3: { flexDirection: 'row', gap: 10 },
  statC: { alignItems: 'center', padding: 12 },
  statR: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  statV: { fontSize: 18, fontWeight: '700' }, statL: { fontSize: 11, marginTop: 4 },
  secH: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  secT: { fontSize: 18, fontWeight: '600' }, secC: { fontSize: 14 },
  taskRow: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16 },
  taskIco: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },
  taskT: { fontSize: 15, fontWeight: '500' },
  xpB: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 999 },
  xpT: { fontSize: 12, fontWeight: '600' },
  rewardPeek: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: Radius.lg, borderWidth: 1 },
  t14b: { fontSize: 14, fontWeight: '600' },
  cta: { height: 56, borderRadius: Radius.lg, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
  ctaT: { color: '#FFF', fontSize: 17, fontWeight: '600' },
});
