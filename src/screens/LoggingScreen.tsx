import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet, TextInput, Dimensions } from 'react-native';
import { Droplets, Pill, Utensils, Footprints, CheckCircle2, Zap, Clock, ChevronRight, Flame } from 'lucide-react-native';
import { useTheme } from '../contexts/ThemeContext';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Radius, Shadow } from '../constants/theme';

type LogType = 'glucose' | 'medication' | 'meal' | 'activity';
const quickLogs = [
  { id: 'glucose' as LogType, title: 'Glucose', icon: Droplets, color: '#EF4444', bg: '#FEF2F2', xp: 15 },
  { id: 'medication' as LogType, title: 'Medication', icon: Pill, color: '#1A9E8C', bg: '#E6F7F5', xp: 10 },
  { id: 'meal' as LogType, title: 'Meal', icon: Utensils, color: '#F59E0B', bg: '#FFFBEB', xp: 10 },
  { id: 'activity' as LogType, title: 'Activity', icon: Footprints, color: '#10B981', bg: '#ECFDF5', xp: 20 },
];
const glucoseSugg = [
  { value: '95', label: 'Normal', time: 'Fasting' },
  { value: '120', label: 'Good', time: '2h after meal' },
  { value: '140', label: 'Slightly high', time: 'Before bed' },
];
const meals = [
  { name: 'Oatmeal with berries', carbs: 45, recent: true },
  { name: 'Grilled chicken salad', carbs: 15, recent: true },
  { name: 'Greek yogurt', carbs: 12, recent: false },
  { name: 'Whole grain toast', carbs: 25, recent: false },
];
const timings = ['Fasting', 'Before meal', 'After meal', 'Before bed'];

export default function LoggingScreen() {
  const { colors, isDark } = useTheme();
  const [activeLog, setActiveLog] = useState<LogType | null>(null);
  const [glucoseVal, setGlucoseVal] = useState('');
  const [timing, setTiming] = useState<string | null>(null);
  const [logged, setLogged] = useState(false);
  const [earnedXP, setEarnedXP] = useState(0);

  const doLog = (xp: number) => { setLogged(true); setEarnedXP(xp); setTimeout(() => { setLogged(false); setGlucoseVal(''); setTiming(null); setActiveLog(null); }, 2000); };

  if (logged) {
    return (
      <View style={[s.center, { backgroundColor: colors.background }]}>
        <View style={s.successIco}><CheckCircle2 size={40} color="#FFF" /></View>
        <Text style={[s.t24, { color: colors.foreground, marginTop: 16 }]}>Logged!</Text>
        <View style={[s.xpBig, { backgroundColor: colors.accent + '30' }]}><Zap size={20} color={colors.accent} /><Text style={[s.t18b, { color: colors.accent }]}>+{earnedXP} XP</Text></View>
        <View style={s.streakRow}><Flame size={16} color={colors.accent} /><Text style={{ color: colors.mutedForeground, fontSize: 14 }}>12 day streak maintained!</Text></View>
      </View>
    );
  }

  if (activeLog === 'glucose') {
    return (
      <ScrollView style={[s.root, { backgroundColor: colors.background }]} contentContainerStyle={s.pad}>
        <Pressable onPress={() => setActiveLog(null)}><Text style={{ color: colors.primary, fontSize: 14 }}>← Back</Text></Pressable>
        <Text style={[s.t24, { color: colors.foreground, marginTop: 8 }]}>Log Glucose</Text>
        <Text style={{ color: colors.mutedForeground }}>Enter your blood sugar reading</Text>
        <Card><CardContent style={s.inputRow}>
          <View style={[s.ico48, { backgroundColor: '#FEF2F2' }]}><Droplets size={24} color="#EF4444" /></View>
          <View style={s.f1}><TextInput value={glucoseVal} onChangeText={setGlucoseVal} placeholder="Enter value" placeholderTextColor={colors.mutedForeground + '80'} keyboardType="numeric" style={[s.bigInput, { color: colors.foreground }]} /><Text style={{ color: colors.mutedForeground, fontSize: 13 }}>mg/dL</Text></View>
        </CardContent></Card>
        <Text style={[s.secLbl, { color: colors.mutedForeground }]}>Quick select</Text>
        <View style={s.row3}>{glucoseSugg.map(sg => (<Pressable key={sg.value} onPress={() => setGlucoseVal(sg.value)} style={[s.sugCard, { borderColor: glucoseVal === sg.value ? colors.primary : colors.border, backgroundColor: glucoseVal === sg.value ? colors.primary + '15' : colors.card }]}><Text style={[s.t20b, { color: colors.foreground }]}>{sg.value}</Text><Text style={[s.t11, { color: colors.mutedForeground }]}>{sg.label}</Text></Pressable>))}</View>
        <Text style={[s.secLbl, { color: colors.mutedForeground }]}>When was this?</Text>
        <View style={s.chipRow}>{timings.map(t => (<Pressable key={t} onPress={() => setTiming(t)} style={[s.chip, { backgroundColor: timing === t ? colors.primary : colors.muted }]}><Clock size={14} color={timing === t ? '#FFF' : colors.mutedForeground} /><Text style={{ color: timing === t ? '#FFF' : colors.mutedForeground, fontSize: 13, fontWeight: '500' }}>{t}</Text></Pressable>))}</View>
        <Button variant="default" size="lg" fullWidth disabled={!glucoseVal || !timing} onPress={() => doLog(15)} style={{ height: 56 }}>
          <CheckCircle2 size={20} color="#FFF" /><Text style={{ color: '#FFF', fontSize: 17, fontWeight: '600' }}>Log Reading</Text>
          <View style={[s.xpInBtn, { backgroundColor: 'rgba(255,255,255,0.2)' }]}><Zap size={12} color="#FFF" /><Text style={{ color: '#FFF', fontSize: 12 }}>+15</Text></View>
        </Button>
        <View style={{ height: 40 }} />
      </ScrollView>
    );
  }

  if (activeLog === 'meal') {
    return (
      <ScrollView style={[s.root, { backgroundColor: colors.background }]} contentContainerStyle={s.pad}>
        <Pressable onPress={() => setActiveLog(null)}><Text style={{ color: colors.primary, fontSize: 14 }}>← Back</Text></Pressable>
        <Text style={[s.t24, { color: colors.foreground, marginTop: 8 }]}>Log Meal</Text>
        <Text style={{ color: colors.mutedForeground }}>Track your carbs and nutrition</Text>
        <Text style={[s.secLbl, { color: colors.mutedForeground }]}>Recent meals</Text>
        {meals.filter(m => m.recent).map(m => (<Pressable key={m.name} onPress={() => doLog(10)}><Card><CardContent style={s.mealRow}><View style={s.mealLeft}><View style={[s.ico40, { backgroundColor: '#FFFBEB' }]}><Utensils size={20} color="#F59E0B" /></View><View><Text style={[s.t15m, { color: colors.foreground }]}>{m.name}</Text><Text style={{ color: colors.mutedForeground, fontSize: 13 }}>{m.carbs}g carbs</Text></View></View><ChevronRight size={20} color={colors.mutedForeground} /></CardContent></Card></Pressable>))}
        <Text style={[s.secLbl, { color: colors.mutedForeground }]}>Suggestions</Text>
        <View style={s.chipRow}>{meals.filter(m => !m.recent).map(m => (<Pressable key={m.name} onPress={() => doLog(10)} style={[s.chip, { backgroundColor: colors.muted }]}><Text style={{ color: colors.mutedForeground, fontSize: 13, fontWeight: '500' }}>{m.name} ({m.carbs}g)</Text></Pressable>))}</View>
        <Button variant="outline" size="lg" fullWidth onPress={() => {}} style={{ height: 56 }}><Text style={{ color: colors.foreground, fontSize: 17, fontWeight: '600' }}>+ Add custom meal</Text></Button>
        <View style={{ height: 40 }} />
      </ScrollView>
    );
  }

  // Default: Quick log grid
  return (
    <ScrollView style={[s.root, { backgroundColor: colors.background }]} contentContainerStyle={s.pad} showsVerticalScrollIndicator={false}>
      <View style={s.hdr}><Text style={[s.t24, { color: colors.foreground }]}>Quick Log</Text><Text style={{ color: colors.mutedForeground }}>What would you like to track?</Text></View>
      <View style={s.grid}>{quickLogs.map(lg => { const I = lg.icon; const cardW = (Dimensions.get('window').width - 32 - 12) / 2; return (<Pressable key={lg.id} onPress={() => setActiveLog(lg.id)} style={({ pressed }) => [{ opacity: pressed ? 0.85 : 1, transform: [{ scale: pressed ? 0.97 : 1 }], width: cardW }]}><Card><CardContent style={s.gridContent}><View style={[s.ico56, { backgroundColor: isDark ? lg.color + '20' : lg.bg }]}><I size={28} color={lg.color} /></View><Text style={[s.t15b, { color: colors.foreground }]}>{lg.title}</Text><View style={s.xpSmall}><Zap size={12} color={colors.accent} /><Text style={{ color: colors.mutedForeground, fontSize: 12 }}>+{lg.xp} XP</Text></View></CardContent></Card></Pressable>); })}</View>
      <Text style={[s.secLbl, { color: colors.mutedForeground }]}>Today's logs</Text>
      <Card><CardContent style={{ padding: 0 }}>
        {[{ t: 'Metformin taken', sub: '8:30 AM', xp: 10 }, { t: 'Glucose: 98 mg/dL', sub: '7:15 AM · Fasting', xp: 15 }].map((l, i) => (<View key={i} style={[s.logRow, i > 0 && { borderTopWidth: 1, borderTopColor: colors.border }]}><View style={s.logLeft}><View style={[s.ico32, { backgroundColor: '#ECFDF5' }]}><CheckCircle2 size={16} color="#059669" /></View><View><Text style={[s.t14m, { color: colors.foreground }]}>{l.t}</Text><Text style={{ color: colors.mutedForeground, fontSize: 12 }}>{l.sub}</Text></View></View><Text style={{ color: '#059669', fontSize: 12 }}>+{l.xp} XP</Text></View>))}
      </CardContent></Card>
      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1 }, pad: { padding: 16, gap: 20 }, hdr: { paddingTop: 8 }, f1: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16 },
  t24: { fontSize: 24, fontWeight: '700' }, t22: { fontSize: 22, fontWeight: '700' },
  t20b: { fontSize: 20, fontWeight: '700' }, t18b: { fontSize: 18, fontWeight: '600' },
  t15m: { fontSize: 15, fontWeight: '500' }, t15b: { fontSize: 15, fontWeight: '600' },
  t14m: { fontSize: 14, fontWeight: '500' }, t11: { fontSize: 11 },
  secLbl: { fontSize: 13, fontWeight: '500' },
  successIco: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#10B981', alignItems: 'center', justifyContent: 'center' },
  xpBig: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 16, paddingVertical: 10, borderRadius: 999, marginTop: 16 },
  streakRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 12 },
  inputRow: { flexDirection: 'row', alignItems: 'center', gap: 16, padding: 16 },
  bigInput: { fontSize: 30, fontWeight: '700' },
  row3: { flexDirection: 'row', gap: 8 },
  sugCard: { flex: 1, borderWidth: 2, borderRadius: Radius.lg, padding: 12, alignItems: 'center' },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 14, paddingVertical: 10, borderRadius: 999 },
  xpInBtn: { flexDirection: 'row', alignItems: 'center', gap: 2, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 999 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  gridCard: { width: '100%' },
  gridContent: { alignItems: 'center', padding: 24 },
  ico56: { width: 56, height: 56, borderRadius: 28, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  ico48: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  ico40: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  ico32: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  xpSmall: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 8 },
  mealRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16 },
  mealLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  logRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 16 },
  logLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
});
