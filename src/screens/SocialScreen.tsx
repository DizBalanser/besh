import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet, Share, Alert } from 'react-native';
import { Heart, MessageCircle, Trophy, Flame, Users, Zap, Medal, Crown, Star, UserPlus, Share2 } from 'lucide-react-native';
import { useTheme } from '../contexts/ThemeContext';
import { useUser } from '../contexts/UserContext';
import { useData } from '../contexts/DataContext';
import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Avatar } from '../components/ui/Avatar';
import { SegmentedControl } from '../components/ui/SegmentedControl';
import { ProgressBar } from '../components/ui/ProgressBar';
import { Radius, Shadow } from '../constants/theme';

const feedData = [
  { id: '1', name: 'Michael R.', ini: 'MR', action: 'completed a 7-day streak', detail: 'Logged glucose every day this week!', time: '2h ago', likes: 12, comments: 3, liked: false },
  { id: '2', name: 'Emma S.', ini: 'ES', action: 'hit 90% adherence', detail: 'On track for a healthier month', time: '4h ago', likes: 24, comments: 5, liked: true },
  { id: '3', name: 'David K.', ini: 'DK', action: 'earned the Early Bird badge', detail: 'Logged readings before 8 AM for 5 days', time: '6h ago', likes: 8, comments: 1, liked: false },
];
const leaderboard = [
  { rank: 1, name: 'Jessica M.', ini: 'JM', xp: 3250, streak: 21 },
  { rank: 2, name: 'Robert L.', ini: 'RL', xp: 2890, streak: 15 },
  { rank: 3, name: 'You', ini: 'S', xp: 2450, streak: 12, me: true },
  { rank: 4, name: 'Michael R.', ini: 'MR', xp: 2340, streak: 10 },
  { rank: 5, name: 'Emma S.', ini: 'ES', xp: 2180, streak: 8 },
];
const squadMembers = [
  { name: 'You', ini: 'S', status: 'on-track', tasksToday: 3, totalTasks: 4, me: true },
  { name: 'Emma S.', ini: 'ES', status: 'on-track', tasksToday: 4, totalTasks: 4 },
  { name: 'Michael R.', ini: 'MR', status: 'behind', tasksToday: 1, totalTasks: 4 },
  { name: 'David K.', ini: 'DK', status: 'on-track', tasksToday: 3, totalTasks: 4 },
  { name: 'Lisa W.', ini: 'LW', status: 'on-track', tasksToday: 2, totalTasks: 4 },
];
const challenge = { title: 'Log 5 days in a row', progress: 3, total: 5, reward: 100, participants: 128, daysLeft: 4 };

export default function SocialScreen() {
  const { colors } = useTheme();
  const { user } = useUser();
  const { data, toggleLike: toggleLikeData, isLiked, getWeeklyAdherence } = useData();
  const [feed, setFeed] = useState(feedData);
  const [tab, setTab] = useState(0);
  const adherence = getWeeklyAdherence();
  const doShare = (msg: string) => Share.share({ message: msg });
  const doCheer = (name: string) => Alert.alert('👏', `You cheered ${name}!`);
  const handleLike = (id: string) => { toggleLikeData(id); setFeed(p => p.map(i => i.id === id ? { ...i, liked: !isLiked(id), likes: isLiked(id) ? i.likes - 1 : i.likes + 1 } : i)); };

  return (
    <ScrollView style={[s.root, { backgroundColor: colors.background }]} contentContainerStyle={s.pad} showsVerticalScrollIndicator={false}>
      <View style={s.hdr}><Text style={[s.t24, { color: colors.foreground }]}>Community</Text><Text style={{ color: colors.mutedForeground, marginTop: 2 }}>Stay motivated together</Text></View>

      {/* Squad card */}
      <Card><CardHeader><View style={s.squadHdr}>
        <View style={s.squadHdrL}><Users size={18} color={colors.primary} /><Text style={[s.t16b, { color: colors.foreground }]}>Your Squad</Text></View>
        <View style={[s.squadBadge, { backgroundColor: colors.primary + '15' }]}><Text style={{ color: colors.primary, fontSize: 12, fontWeight: '600' }}>5 members</Text></View>
      </View></CardHeader>
        <CardContent style={s.squadContent}>
          <View style={s.squadGoal}><Text style={{ color: colors.mutedForeground, fontSize: 13 }}>This week's goal: Everyone hits 80% adherence</Text><ProgressBar progress={72} height={6} style={{ marginTop: 8 }} /><Text style={{ color: colors.mutedForeground, fontSize: 11, marginTop: 4 }}>72% squad average</Text></View>
          {squadMembers.map((m, i) => (
            <View key={i} style={[s.squadRow, i > 0 && { borderTopWidth: 1, borderTopColor: colors.border }]}>
              <Avatar initials={m.ini} size={36} highlight={m.me} />
              <View style={s.f1}><Text style={[s.t14m, { color: m.me ? colors.primary : colors.foreground }]}>{m.me ? `${user.name} (You)` : m.name}</Text></View>
              <View style={[s.statusBadge, { backgroundColor: m.status === 'on-track' ? '#ECFDF5' : '#FEF2F2' }]}><Text style={{ color: m.status === 'on-track' ? '#059669' : '#DC2626', fontSize: 11, fontWeight: '600' }}>{m.tasksToday}/{m.totalTasks}</Text></View>
              <Pressable onPress={() => doCheer(m.me ? user.name : m.name)} style={[s.cheerBtn, { backgroundColor: colors.primary + '15' }]}><Text style={{ fontSize: 14 }}>👏</Text></Pressable>
            </View>
          ))}
          <Button variant="outline" fullWidth onPress={() => doShare('Join my health squad on Besh! Download: https://besh.health')} style={{ marginTop: 8 }}><UserPlus size={16} color={colors.foreground} /><Text style={{ color: colors.foreground, fontSize: 14, fontWeight: '500' }}>Invite to Squad</Text></Button>
        </CardContent>
      </Card>

      {/* Challenge */}
      <View style={[s.challCard, { backgroundColor: colors.accent }, Shadow.lg]}>
        <View style={s.challTop}>
          <View style={s.f1}>
            <View style={s.challLabel}><Trophy size={18} color="#FFF" /><Text style={s.challLblT}>Weekly Challenge</Text></View>
            <Text style={s.challTitle}>{challenge.title}</Text>
            <Text style={s.challMeta}>{challenge.participants} participants · {challenge.daysLeft} days left</Text>
          </View>
          <View style={[s.rewardBadge, { backgroundColor: 'rgba(255,255,255,0.2)' }]}><Zap size={16} color="#FFF" /><Text style={s.rewardT}>+{challenge.reward}</Text></View>
        </View>
        <View style={{ marginTop: 12 }}><ProgressBar progress={(challenge.progress / challenge.total) * 100} height={8} trackColor="rgba(255,255,255,0.3)" fillColor="#FFF" /><Text style={s.challProg}>{challenge.progress}/{challenge.total} days</Text></View>
      </View>

      <SegmentedControl segments={['Activity Feed', 'Leaderboard']} activeIndex={tab} onSelect={setTab} />

      {tab === 0 ? (
        <View style={s.feedList}>{feed.map(item => (
          <Card key={item.id}><CardContent style={s.feedRow}>
            <Avatar initials={item.ini} size={40} />
            <View style={s.f1}>
              <View style={s.feedNameRow}><Text style={[s.t14b, { color: colors.foreground }]}>{item.name}</Text><Text style={[s.t13, { color: colors.mutedForeground }]}>{item.action}</Text></View>
              <Text style={[s.t13, { color: colors.mutedForeground, marginTop: 4 }]}>{item.detail}</Text>
              <View style={s.feedActs}>
                <Pressable onPress={() => handleLike(item.id)} style={s.feedAct}><Heart size={16} color={isLiked(item.id) ? '#EF4444' : colors.mutedForeground} fill={isLiked(item.id) ? '#EF4444' : 'none'} /><Text style={{ color: isLiked(item.id) ? '#EF4444' : colors.mutedForeground, fontSize: 13 }}>{item.likes}</Text></Pressable>
                <View style={s.feedAct}><MessageCircle size={16} color={colors.mutedForeground} /><Text style={{ color: colors.mutedForeground, fontSize: 13 }}>{item.comments}</Text></View>
                <Text style={{ marginLeft: 'auto' as any, color: colors.mutedForeground, fontSize: 12 }}>{item.time}</Text>
              </View>
            </View>
          </CardContent></Card>
        ))}</View>
      ) : (
        <Card><CardContent style={{ gap: 4 }}>{leaderboard.map(u => (
          <View key={u.rank} style={[s.lbRow, u.me && { backgroundColor: colors.primary + '15' }]}>
            <View style={[s.rankBadge, { backgroundColor: u.rank === 1 ? '#FEF3C7' : u.rank === 2 ? '#F1F5F9' : u.rank === 3 ? '#FFF7ED' : colors.muted }]}>
              {u.rank === 1 ? <Crown size={16} color="#D97706" /> : u.rank === 2 ? <Medal size={16} color="#64748B" /> : u.rank === 3 ? <Star size={16} color="#EA580C" /> : <Text style={{ color: colors.mutedForeground, fontSize: 13 }}>{u.rank}</Text>}
            </View>
            <Avatar initials={u.ini} size={40} highlight={u.me} />
            <View style={s.f1}><Text style={[s.t15m, { color: u.me ? colors.primary : colors.foreground }]}>{u.me ? `${user.name} (You)` : u.name}</Text><View style={s.lbStreak}><Flame size={12} color={colors.accent} /><Text style={{ color: colors.mutedForeground, fontSize: 12 }}>{u.me ? data.streak : u.streak} day streak</Text></View></View>
            <View style={[s.xpBadge, { backgroundColor: colors.primary + '15' }]}><Zap size={12} color={colors.primary} /><Text style={{ color: colors.primary, fontSize: 13, fontWeight: '600' }}>{(u.me ? data.totalXP : u.xp).toLocaleString()}</Text></View>
          </View>
        ))}</CardContent></Card>
      )}

      {/* Family Mode & Invite */}
      <Card><CardContent style={s.familyRow}>
        <View style={[s.famIcon, { backgroundColor: '#EF4444' + '15' }]}><Heart size={20} color="#EF4444" /></View>
        <View style={s.f1}><Text style={[s.t15b, { color: colors.foreground }]}>Family Mode</Text><Text style={{ color: colors.mutedForeground, fontSize: 13, marginTop: 2 }}>Share weekly summaries with family — they see your progress, not raw data</Text></View>
        <Pressable onPress={() => doShare(`${user.name}'s Besh health update this week: ${adherence}% adherence, ${data.streak}-day streak! 💪`)} style={[s.shareBtn, { backgroundColor: colors.primary }]}><Share2 size={16} color="#FFF" /></Pressable>
      </CardContent></Card>

      <Button variant="outline" fullWidth onPress={() => doShare('Check out Besh — a gamified diabetes care app! Download: https://besh.health')} style={{ height: 48 }}><Users size={16} color={colors.foreground} /><Text style={{ color: colors.foreground, fontSize: 15, fontWeight: '500' }}>Invite friends to join Besh</Text></Button>
      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1 }, pad: { padding: 16, gap: 16 }, hdr: { paddingTop: 8 }, f1: { flex: 1 },
  t24: { fontSize: 24, fontWeight: '700' }, t16b: { fontSize: 16, fontWeight: '600' },
  t15m: { fontSize: 15, fontWeight: '500' }, t15b: { fontSize: 15, fontWeight: '600' },
  t14b: { fontSize: 14, fontWeight: '600' }, t14m: { fontSize: 14, fontWeight: '500' },
  t13: { fontSize: 13 },
  // Squad
  squadHdr: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  squadHdrL: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  squadBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 },
  squadContent: { gap: 0 },
  squadGoal: { marginBottom: 12 },
  squadRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10 },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 999 },
  cheerBtn: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  // Challenge
  challCard: { borderRadius: Radius.xl, padding: 16 },
  challTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  challLabel: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  challLblT: { color: 'rgba(255,255,255,0.8)', fontSize: 13, fontWeight: '500' },
  challTitle: { color: '#FFF', fontSize: 18, fontWeight: '700', marginTop: 4 },
  challMeta: { color: 'rgba(255,255,255,0.8)', fontSize: 13, marginTop: 4 },
  rewardBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999 },
  rewardT: { color: '#FFF', fontWeight: '700', fontSize: 14 },
  challProg: { color: '#FFF', fontSize: 12, marginTop: 4 },
  // Feed
  feedList: { gap: 12 },
  feedRow: { flexDirection: 'row', gap: 12, padding: 16 },
  feedNameRow: { flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap' },
  feedActs: { flexDirection: 'row', alignItems: 'center', gap: 16, marginTop: 12 },
  feedAct: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  // Leaderboard
  lbRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12, paddingHorizontal: 12, borderRadius: Radius.lg },
  rankBadge: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  lbStreak: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 2 },
  xpBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 999 },
  // Family
  familyRow: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16 },
  famIcon: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  shareBtn: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
});
