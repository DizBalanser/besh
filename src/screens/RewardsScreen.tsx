import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet, Alert } from 'react-native';
import { Gift, Zap, CheckCircle2 } from 'lucide-react-native';
import { useTheme } from '../contexts/ThemeContext';
import { useData } from '../contexts/DataContext';
import { Card, CardContent } from '../components/ui/Card';
import { REWARDS } from '../constants/missions';
import { getLevelForXP } from '../constants/levels';
import { Radius, Shadow } from '../constants/theme';

export default function RewardsScreen() {
  const { colors } = useTheme();
  const { data, redeemReward, isRedeemed } = useData();
  const [filter, setFilter] = useState('All');
  const cats = ['All', 'Health', 'Lifestyle', 'Exclusive'];
  const filtered = filter === 'All' ? REWARDS : REWARDS.filter(r => r.category === filter);
  const lvl = getLevelForXP(data.totalXP);

  const handleRedeem = (r: typeof REWARDS[0]) => {
    if (isRedeemed(r.id)) { Alert.alert('Already Redeemed', 'You\'ve already redeemed this reward!'); return; }
    if (data.totalXP < r.xpCost) { Alert.alert('Not Enough XP', `You need ${r.xpCost - data.totalXP} more XP to redeem "${r.name}".`); return; }
    Alert.alert('Redeem Reward?', `Spend ${r.xpCost} XP on "${r.name}"?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Redeem!', onPress: () => {
        const success = redeemReward(r.id, r.xpCost);
        if (success) Alert.alert('🎉 Redeemed!', `You got "${r.name}"! Your new balance: ${data.totalXP - r.xpCost} XP`);
      }},
    ]);
  };

  return (
    <ScrollView style={[s.root, { backgroundColor: colors.background }]} contentContainerStyle={s.pad} showsVerticalScrollIndicator={false}>
      <View style={s.hdr}><Text style={[s.t24, { color: colors.foreground }]}>Rewards</Text><Text style={{ color: colors.mutedForeground, marginTop: 2 }}>Earn perks for healthy habits</Text></View>
      {/* XP balance */}
      <View style={[s.balCard, { backgroundColor: colors.primary }, Shadow.lg]}>
        <View><Text style={s.balLbl}>Your Balance</Text><View style={s.balRow}><Zap size={24} color="#FFF" /><Text style={s.balVal}>{data.totalXP.toLocaleString()} XP</Text></View><Text style={s.balSub}>{lvl.emoji} Level {lvl.level} — {lvl.title}</Text></View>
        <View style={s.balIcon}><Gift size={40} color="rgba(255,255,255,0.3)" /></View>
      </View>
      {/* Filters */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.filterRow}>
        {cats.map(c => (<Pressable key={c} onPress={() => setFilter(c)} style={[s.filterChip, { backgroundColor: filter === c ? colors.primary : colors.muted }]}><Text style={{ color: filter === c ? '#FFF' : colors.mutedForeground, fontSize: 13, fontWeight: '600' }}>{c}</Text></Pressable>))}
      </ScrollView>
      {/* Reward cards */}
      {filtered.map(r => { const canAfford = data.totalXP >= r.xpCost; const redeemed = isRedeemed(r.id); return (
        <Card key={r.id}><CardContent style={s.rwRow}>
          <Text style={s.rwEmoji}>{r.emoji}</Text>
          <View style={s.f1}>
            <Text style={[s.t15b, { color: colors.foreground }]}>{r.name}</Text>
            <Text style={{ color: colors.mutedForeground, fontSize: 13, marginTop: 2 }}>{r.description}</Text>
            <View style={[s.costBadge, { backgroundColor: redeemed ? '#10B98118' : canAfford ? colors.primary + '15' : colors.muted }]}>
              {redeemed ? <CheckCircle2 size={12} color="#10B981" /> : <Zap size={12} color={canAfford ? colors.primary : colors.mutedForeground} />}
              <Text style={{ color: redeemed ? '#10B981' : canAfford ? colors.primary : colors.mutedForeground, fontSize: 13, fontWeight: '600' }}>{redeemed ? 'Redeemed' : `${r.xpCost} XP`}</Text>
            </View>
          </View>
          <Pressable onPress={() => handleRedeem(r)} disabled={redeemed} style={[s.redeemBtn, { backgroundColor: redeemed ? '#10B981' : canAfford ? colors.primary : colors.muted }]}>
            <Text style={{ color: redeemed || canAfford ? '#FFF' : colors.mutedForeground, fontSize: 13, fontWeight: '600' }}>{redeemed ? '✓' : canAfford ? 'Redeem' : 'Locked'}</Text>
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
