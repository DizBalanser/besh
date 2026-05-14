import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet, Alert } from 'react-native';
import { Gift, Zap, Filter } from 'lucide-react-native';
import { useTheme } from '../contexts/ThemeContext';
import { useUser } from '../contexts/UserContext';
import { Card, CardContent } from '../components/ui/Card';
import { REWARDS } from '../constants/missions';
import { getLevelForXP } from '../constants/levels';
import { Radius, Shadow } from '../constants/theme';

export default function RewardsScreen() {
  const { colors } = useTheme();
  const { user } = useUser();
  const [filter, setFilter] = useState('All');
  const cats = ['All', 'Health', 'Lifestyle', 'Exclusive'];
  const filtered = filter === 'All' ? REWARDS : REWARDS.filter(r => r.category === filter);
  const lvl = getLevelForXP(user.xp);

  const redeem = (r: typeof REWARDS[0]) => {
    if (user.xp < r.xpCost) Alert.alert('Not enough XP', `You need ${r.xpCost - user.xp} more XP to redeem this reward.`);
    else Alert.alert('Redeem Reward?', `Spend ${r.xpCost} XP on "${r.name}"?`, [{ text: 'Cancel' }, { text: 'Redeem!', onPress: () => {} }]);
  };

  return (
    <ScrollView style={[s.root, { backgroundColor: colors.background }]} contentContainerStyle={s.pad} showsVerticalScrollIndicator={false}>
      <View style={s.hdr}><Text style={[s.t24, { color: colors.foreground }]}>Rewards</Text><Text style={{ color: colors.mutedForeground, marginTop: 2 }}>Earn perks for healthy habits</Text></View>
      {/* XP balance */}
      <View style={[s.balCard, { backgroundColor: colors.primary }, Shadow.lg]}>
        <View><Text style={s.balLbl}>Your Balance</Text><View style={s.balRow}><Zap size={24} color="#FFF" /><Text style={s.balVal}>{user.xp.toLocaleString()} XP</Text></View><Text style={s.balSub}>{lvl.emoji} Level {lvl.level} — {lvl.title}</Text></View>
        <View style={s.balIcon}><Gift size={40} color="rgba(255,255,255,0.3)" /></View>
      </View>
      {/* Filters */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.filterRow}>
        {cats.map(c => (<Pressable key={c} onPress={() => setFilter(c)} style={[s.filterChip, { backgroundColor: filter === c ? colors.primary : colors.muted }]}><Text style={{ color: filter === c ? '#FFF' : colors.mutedForeground, fontSize: 13, fontWeight: '600' }}>{c}</Text></Pressable>))}
      </ScrollView>
      {/* Reward cards */}
      {filtered.map(r => { const canAfford = user.xp >= r.xpCost; return (
        <Card key={r.id}><CardContent style={s.rwRow}>
          <Text style={s.rwEmoji}>{r.emoji}</Text>
          <View style={s.f1}>
            <Text style={[s.t15b, { color: colors.foreground }]}>{r.name}</Text>
            <Text style={{ color: colors.mutedForeground, fontSize: 13, marginTop: 2 }}>{r.description}</Text>
            <View style={[s.costBadge, { backgroundColor: canAfford ? colors.primary + '15' : colors.muted }]}>
              <Zap size={12} color={canAfford ? colors.primary : colors.mutedForeground} />
              <Text style={{ color: canAfford ? colors.primary : colors.mutedForeground, fontSize: 13, fontWeight: '600' }}>{r.xpCost} XP</Text>
            </View>
          </View>
          <Pressable onPress={() => redeem(r)} style={[s.redeemBtn, { backgroundColor: canAfford ? colors.primary : colors.muted }]}>
            <Text style={{ color: canAfford ? '#FFF' : colors.mutedForeground, fontSize: 13, fontWeight: '600' }}>{canAfford ? 'Redeem' : 'Locked'}</Text>
          </Pressable>
        </CardContent></Card>
      ); })}
      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1 }, pad: { padding: 16, gap: 16 }, hdr: { paddingTop: 8 }, f1: { flex: 1 },
  t24: { fontSize: 24, fontWeight: '700' }, t15b: { fontSize: 15, fontWeight: '600' },
  balCard: { borderRadius: Radius.xl, padding: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  balLbl: { color: 'rgba(255,255,255,0.7)', fontSize: 13, fontWeight: '500' },
  balRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 4 },
  balVal: { color: '#FFF', fontSize: 28, fontWeight: '800' },
  balSub: { color: 'rgba(255,255,255,0.8)', fontSize: 13, marginTop: 4 },
  balIcon: { opacity: 0.5 },
  filterRow: { gap: 8, paddingVertical: 4 },
  filterChip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 999 },
  rwRow: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16 },
  rwEmoji: { fontSize: 36 },
  costBadge: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 999, alignSelf: 'flex-start', marginTop: 8 },
  redeemBtn: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: Radius.md },
});
