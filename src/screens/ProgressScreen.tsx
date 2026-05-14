import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { TrendingUp, Target, Zap, Flame, ArrowRight, Calendar, Sparkles, TrendingDown } from 'lucide-react-native';
import { useTheme } from '../contexts/ThemeContext';
import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { SegmentedControl } from '../components/ui/SegmentedControl';
import { Radius, Shadow } from '../constants/theme';

const weeklyData = [
  { day: 'Mon', glucose: 105 }, { day: 'Tue', glucose: 118 },
  { day: 'Wed', glucose: 142 }, { day: 'Thu', glucose: 98 },
  { day: 'Fri', glucose: 108 }, { day: 'Sat', glucose: 125 },
  { day: 'Sun', glucose: 112 },
];
const stats = { avgGlucose: 112, adherence: 92, streak: 12, totalXP: 2450 };

export default function ProgressScreen() {
  const { colors, isDark } = useTheme();
  const [timeRange, setTimeRange] = useState(0);
  const maxG = Math.max(...weeklyData.map(d => d.glucose));
  const circ = 2 * Math.PI * 40;

  return (
    <ScrollView style={[s.root, { backgroundColor: colors.background }]} contentContainerStyle={s.pad} showsVerticalScrollIndicator={false}>
      <View style={s.hdr}><Text style={[s.t24, { color: colors.foreground }]}>Your Progress</Text><Text style={{ color: colors.mutedForeground, marginTop: 2 }}>Track your health journey</Text></View>
      <SegmentedControl segments={['This Week', 'This Month']} activeIndex={timeRange} onSelect={setTimeRange} />
      {/* Adherence */}
      <View style={[s.adCard, { backgroundColor: colors.primary }, Shadow.lg]}>
        <View style={s.adRow}>
          <View>
            <Text style={s.adLbl}>Treatment Adherence</Text>
            <Text style={s.adVal}>{stats.adherence}%</Text>
            <View style={s.adTrend}><TrendingUp size={16} color="rgba(255,255,255,0.8)" /><Text style={s.adTrendT}>+5% from last week</Text></View>
          </View>
          <View style={s.circWrap}>
            <Svg width={96} height={96} style={{ transform: [{ rotate: '-90deg' }] }}>
              <Circle cx={48} cy={48} r={40} fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth={8} />
              <Circle cx={48} cy={48} r={40} fill="none" stroke="#FFF" strokeWidth={8} strokeLinecap="round" strokeDasharray={`${(stats.adherence / 100) * circ} ${circ}`} />
            </Svg>
            <View style={s.circIco}><Target size={32} color="rgba(255,255,255,0.8)" /></View>
          </View>
        </View>
      </View>
      {/* Stats */}
      <View style={s.row3}>
        <Card style={s.f1}><CardContent style={s.ctr}><Text style={[s.t22, { color: colors.foreground }]}>{stats.avgGlucose}</Text><Text style={[s.t11, { color: colors.mutedForeground }]}>Avg mg/dL</Text></CardContent></Card>
        <Card style={s.f1}><CardContent style={s.ctr}><View style={s.icoRow}><Flame size={16} color={colors.accent} /><Text style={[s.t22, { color: colors.foreground }]}>{stats.streak}</Text></View><Text style={[s.t11, { color: colors.mutedForeground }]}>Day streak</Text></CardContent></Card>
        <Card style={s.f1}><CardContent style={s.ctr}><View style={s.icoRow}><Zap size={16} color={colors.primary} /><Text style={[s.t22, { color: colors.foreground }]}>{(stats.totalXP / 1000).toFixed(1)}k</Text></View><Text style={[s.t11, { color: colors.mutedForeground }]}>Total XP</Text></CardContent></Card>
      </View>
      {/* Chart */}
      <Card>
        <CardHeader><View style={s.chHdr}><Text style={[s.t16b, { color: colors.foreground }]}>Glucose Trend</Text><Pressable style={s.chAct}><Calendar size={16} color={colors.primary} /><Text style={{ color: colors.primary, fontSize: 14 }}>View all</Text></Pressable></View></CardHeader>
        <CardContent>
          <View style={s.bars}>{weeklyData.map((d, i) => { const h = (d.glucose / maxG) * 100; const ok = d.glucose >= 80 && d.glucose <= 130; return (<View key={i} style={s.barC}><Text style={[s.t11, { color: colors.mutedForeground }]}>{d.glucose}</Text><View style={s.barT}><View style={[s.bar, { height: `${h}%` as any, backgroundColor: ok ? colors.primary : colors.accent }]} /></View><Text style={[s.t11, { color: colors.mutedForeground }]}>{d.day}</Text></View>); })}</View>
          <View style={s.leg}><View style={s.legI}><View style={[s.dot, { backgroundColor: colors.primary }]} /><Text style={[s.t12, { color: colors.mutedForeground }]}>In range</Text></View><View style={s.legI}><View style={[s.dot, { backgroundColor: colors.accent }]} /><Text style={[s.t12, { color: colors.mutedForeground }]}>Outside range</Text></View></View>
        </CardContent>
      </Card>
      {/* Insights */}
      <Text style={[s.t18b, { color: colors.foreground }]}>Weekly Insights</Text>
      {[{ t: 'You improved by 12% this week', d: 'Your average glucose dropped from 127 to 112 mg/dL', I: TrendingDown, c: '#059669', bg: '#ECFDF5' }, { t: 'Risk decreasing by 18%', d: 'If you continue this trend, your A1C may drop by 0.3% next month', I: Sparkles, c: colors.primary, bg: colors.primary + '18' }].map((ins, i) => (<Card key={i}><CardContent style={s.insR}><View style={[s.insIco, { backgroundColor: isDark ? ins.c + '20' : ins.bg }]}><ins.I size={20} color={ins.c} /></View><View style={s.f1}><Text style={[s.t15m, { color: colors.foreground }]}>{ins.t}</Text><Text style={[s.t13, { color: colors.mutedForeground, marginTop: 4 }]}>{ins.d}</Text></View><ArrowRight size={20} color={colors.mutedForeground} /></CardContent></Card>))}
      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1 }, pad: { padding: 16, gap: 20 }, hdr: { paddingTop: 8 },
  t24: { fontSize: 24, fontWeight: '700' }, t22: { fontSize: 22, fontWeight: '700' },
  t18b: { fontSize: 18, fontWeight: '600' }, t16b: { fontSize: 16, fontWeight: '600' },
  t15m: { fontSize: 15, fontWeight: '500' }, t13: { fontSize: 13 },
  t12: { fontSize: 12 }, t11: { fontSize: 11 },
  adCard: { borderRadius: Radius.xl, padding: 20 },
  adRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  adLbl: { fontSize: 14, fontWeight: '500', color: 'rgba(255,255,255,0.8)' },
  adVal: { fontSize: 36, fontWeight: '700', color: '#FFF', marginTop: 4 },
  adTrend: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 8 },
  adTrendT: { fontSize: 13, color: 'rgba(255,255,255,0.8)' },
  circWrap: { width: 96, height: 96 },
  circIco: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' },
  row3: { flexDirection: 'row', gap: 10 }, f1: { flex: 1 },
  ctr: { alignItems: 'center', padding: 14 },
  icoRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  chHdr: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  chAct: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  bars: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', height: 120, gap: 6 },
  barC: { flex: 1, alignItems: 'center', gap: 6 },
  barT: { flex: 1, width: '100%', justifyContent: 'flex-end' },
  bar: { width: '100%', borderTopLeftRadius: 6, borderTopRightRadius: 6 },
  leg: { flexDirection: 'row', justifyContent: 'center', gap: 16, marginTop: 16 },
  legI: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  insR: { flexDirection: 'row', alignItems: 'flex-start', gap: 14, padding: 16 },
  insIco: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center' },
});
