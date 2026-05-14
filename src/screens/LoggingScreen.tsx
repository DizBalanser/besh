import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet, TextInput, Dimensions } from 'react-native';
import { Droplets, Pill, Utensils, Footprints, CheckCircle2, Zap, Clock, ChevronLeft, Flame } from 'lucide-react-native';
import { useTheme } from '../contexts/ThemeContext';
import { useData } from '../contexts/DataContext';
import { Card, CardContent } from '../components/ui/Card';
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
const mealOptions = [
  { name: 'Oatmeal with berries', carbs: 45 },
  { name: 'Grilled chicken salad', carbs: 15 },
  { name: 'Greek yogurt', carbs: 12 },
  { name: 'Whole grain toast', carbs: 25 },
  { name: 'Rice with vegetables', carbs: 55 },
  { name: 'Soup & bread', carbs: 35 },
];
const medOptions = [
  { name: 'Metformin', dose: '500mg' },
  { name: 'Metformin', dose: '1000mg' },
  { name: 'Insulin (Rapid)', dose: '10 units' },
  { name: 'Insulin (Long)', dose: '20 units' },
  { name: 'Glipizide', dose: '5mg' },
];
const activityOptions = [
  { name: 'Walking', duration: 10 },
  { name: 'Walking', duration: 30 },
  { name: 'Jogging', duration: 20 },
  { name: 'Yoga', duration: 15 },
  { name: 'Cycling', duration: 30 },
  { name: 'Stretching', duration: 10 },
];
const timings = ['Fasting', 'Before meal', 'After meal', 'Before bed'];

export default function LoggingScreen() {
  const { colors, isDark } = useTheme();
  const { data, addGlucoseLog, addMedLog, addMealLog, addActivityLog, getLogsForDate } = useData();
  const [activeLog, setActiveLog] = useState<LogType | null>(null);
  const [glucoseVal, setGlucoseVal] = useState('');
  const [timing, setTiming] = useState<string | null>(null);
  const [customMeal, setCustomMeal] = useState('');
  const [customCarbs, setCustomCarbs] = useState('');
  const [customMedName, setCustomMedName] = useState('');
  const [customMedDose, setCustomMedDose] = useState('');
  const [customActivity, setCustomActivity] = useState('');
  const [customDuration, setCustomDuration] = useState('');
  const [logged, setLogged] = useState(false);
  const [earnedXP, setEarnedXP] = useState(0);

  const todayStr = new Date().toISOString().slice(0, 10);
  const todayLogs = getLogsForDate(todayStr);

  const showSuccess = (xp: number) => { setLogged(true); setEarnedXP(xp); setTimeout(() => { setLogged(false); setActiveLog(null); resetForms(); }, 2000); };
  const resetForms = () => { setGlucoseVal(''); setTiming(null); setCustomMeal(''); setCustomCarbs(''); setCustomMedName(''); setCustomMedDose(''); setCustomActivity(''); setCustomDuration(''); };

  // Success screen
  if (logged) return (
    <View style={[s.center, { backgroundColor: colors.background }]}>
      <View style={s.successIco}><CheckCircle2 size={40} color="#FFF" /></View>
      <Text style={[s.t24, { color: colors.foreground, marginTop: 16 }]}>Logged!</Text>
      <View style={[s.xpBig, { backgroundColor: colors.accent + '30' }]}><Zap size={20} color={colors.accent} /><Text style={[s.t18b, { color: colors.accent }]}>+{earnedXP} XP</Text></View>
      <View style={s.streakRow}><Flame size={16} color={colors.accent} /><Text style={{ color: colors.mutedForeground, fontSize: 14 }}>{data.streak > 0 ? `${data.streak} day streak maintained!` : 'Streak started! Keep going!'}</Text></View>
    </View>
  );

  // --- GLUCOSE ---
  if (activeLog === 'glucose') return (
    <ScrollView style={[s.root, { backgroundColor: colors.background }]} contentContainerStyle={s.pad}>
      <Pressable onPress={() => setActiveLog(null)} style={s.backBtn}><ChevronLeft size={20} color={colors.foreground} /><Text style={[s.t16b, { color: colors.foreground }]}>Log Glucose</Text></Pressable>
      <Text style={[s.label, { color: colors.mutedForeground }]}>Blood glucose (mg/dL)</Text>
      <TextInput value={glucoseVal} onChangeText={setGlucoseVal} placeholder="Enter value" placeholderTextColor={colors.mutedForeground + '80'} keyboardType="numeric" style={[s.input, { backgroundColor: colors.card, color: colors.foreground, borderColor: colors.border }]} />
      <Text style={[s.label, { color: colors.mutedForeground }]}>Quick select</Text>
      <View style={s.chipRow}>{glucoseSugg.map(g => (
        <Pressable key={g.value} onPress={() => setGlucoseVal(g.value)} style={[s.chip, { backgroundColor: glucoseVal === g.value ? colors.primary : colors.card, borderColor: colors.border }]}>
          <Text style={{ color: glucoseVal === g.value ? '#FFF' : colors.foreground, fontWeight: '600', fontSize: 16 }}>{g.value}</Text>
          <Text style={{ color: glucoseVal === g.value ? 'rgba(255,255,255,0.7)' : colors.mutedForeground, fontSize: 11 }}>{g.label}</Text>
        </Pressable>
      ))}</View>
      <Text style={[s.label, { color: colors.mutedForeground }]}>Timing</Text>
      <View style={s.timingRow}>{timings.map(t => (
        <Pressable key={t} onPress={() => setTiming(t)} style={[s.timingChip, { backgroundColor: timing === t ? colors.primary : colors.muted }]}>
          <Text style={{ color: timing === t ? '#FFF' : colors.mutedForeground, fontSize: 13, fontWeight: '500' }}>{t}</Text>
        </Pressable>
      ))}</View>
      <Pressable disabled={!glucoseVal || !timing} onPress={() => { addGlucoseLog(parseInt(glucoseVal), timing!); showSuccess(15); }} style={[s.logBtn, { backgroundColor: colors.primary, opacity: (!glucoseVal || !timing) ? 0.4 : 1 }]}>
        <Text style={s.logBtnT}>Log Reading (+15 XP)</Text>
      </Pressable>
    </ScrollView>
  );

  // --- MEDICATION ---
  if (activeLog === 'medication') return (
    <ScrollView style={[s.root, { backgroundColor: colors.background }]} contentContainerStyle={s.pad}>
      <Pressable onPress={() => setActiveLog(null)} style={s.backBtn}><ChevronLeft size={20} color={colors.foreground} /><Text style={[s.t16b, { color: colors.foreground }]}>Log Medication</Text></Pressable>
      <Text style={[s.label, { color: colors.mutedForeground }]}>Quick select</Text>
      {medOptions.map((m, i) => (
        <Pressable key={i} onPress={() => { addMedLog(m.name, m.dose); showSuccess(10); }} style={[s.optionRow, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={[s.optIcon, { backgroundColor: '#1A9E8C18' }]}><Pill size={18} color="#1A9E8C" /></View>
          <View style={s.f1}><Text style={[s.t15m, { color: colors.foreground }]}>{m.name}</Text><Text style={{ color: colors.mutedForeground, fontSize: 13 }}>{m.dose}</Text></View>
          <View style={[s.xpSmall, { backgroundColor: colors.accent + '18' }]}><Text style={{ color: colors.accent, fontSize: 11, fontWeight: '600' }}>+10 XP</Text></View>
        </Pressable>
      ))}
      <Text style={[s.label, { color: colors.mutedForeground, marginTop: 16 }]}>Or add custom</Text>
      <TextInput value={customMedName} onChangeText={setCustomMedName} placeholder="Medication name" placeholderTextColor={colors.mutedForeground + '80'} style={[s.input, { backgroundColor: colors.card, color: colors.foreground, borderColor: colors.border }]} />
      <TextInput value={customMedDose} onChangeText={setCustomMedDose} placeholder="Dose (e.g. 500mg)" placeholderTextColor={colors.mutedForeground + '80'} style={[s.input, { backgroundColor: colors.card, color: colors.foreground, borderColor: colors.border }]} />
      <Pressable disabled={!customMedName || !customMedDose} onPress={() => { addMedLog(customMedName, customMedDose); showSuccess(10); }} style={[s.logBtn, { backgroundColor: colors.primary, opacity: (!customMedName || !customMedDose) ? 0.4 : 1 }]}>
        <Text style={s.logBtnT}>Log Medication (+10 XP)</Text>
      </Pressable>
    </ScrollView>
  );

  // --- MEAL ---
  if (activeLog === 'meal') return (
    <ScrollView style={[s.root, { backgroundColor: colors.background }]} contentContainerStyle={s.pad}>
      <Pressable onPress={() => setActiveLog(null)} style={s.backBtn}><ChevronLeft size={20} color={colors.foreground} /><Text style={[s.t16b, { color: colors.foreground }]}>Log Meal</Text></Pressable>
      <Text style={[s.label, { color: colors.mutedForeground }]}>Quick select</Text>
      {mealOptions.map((m, i) => (
        <Pressable key={i} onPress={() => { addMealLog(m.name, m.carbs); showSuccess(10); }} style={[s.optionRow, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={[s.optIcon, { backgroundColor: '#F59E0B18' }]}><Utensils size={18} color="#F59E0B" /></View>
          <View style={s.f1}><Text style={[s.t15m, { color: colors.foreground }]}>{m.name}</Text><Text style={{ color: colors.mutedForeground, fontSize: 13 }}>{m.carbs}g carbs</Text></View>
          <View style={[s.xpSmall, { backgroundColor: colors.accent + '18' }]}><Text style={{ color: colors.accent, fontSize: 11, fontWeight: '600' }}>+10 XP</Text></View>
        </Pressable>
      ))}
      <Text style={[s.label, { color: colors.mutedForeground, marginTop: 16 }]}>Or add custom</Text>
      <TextInput value={customMeal} onChangeText={setCustomMeal} placeholder="Meal name" placeholderTextColor={colors.mutedForeground + '80'} style={[s.input, { backgroundColor: colors.card, color: colors.foreground, borderColor: colors.border }]} />
      <TextInput value={customCarbs} onChangeText={setCustomCarbs} placeholder="Carbs (g)" placeholderTextColor={colors.mutedForeground + '80'} keyboardType="numeric" style={[s.input, { backgroundColor: colors.card, color: colors.foreground, borderColor: colors.border }]} />
      <Pressable disabled={!customMeal} onPress={() => { addMealLog(customMeal, parseInt(customCarbs) || 0); showSuccess(10); }} style={[s.logBtn, { backgroundColor: colors.primary, opacity: !customMeal ? 0.4 : 1 }]}>
        <Text style={s.logBtnT}>Log Meal (+10 XP)</Text>
      </Pressable>
    </ScrollView>
  );

  // --- ACTIVITY ---
  if (activeLog === 'activity') return (
    <ScrollView style={[s.root, { backgroundColor: colors.background }]} contentContainerStyle={s.pad}>
      <Pressable onPress={() => setActiveLog(null)} style={s.backBtn}><ChevronLeft size={20} color={colors.foreground} /><Text style={[s.t16b, { color: colors.foreground }]}>Log Activity</Text></Pressable>
      <Text style={[s.label, { color: colors.mutedForeground }]}>Quick select</Text>
      {activityOptions.map((a, i) => (
        <Pressable key={i} onPress={() => { addActivityLog(a.name, a.duration); showSuccess(20); }} style={[s.optionRow, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={[s.optIcon, { backgroundColor: '#10B98118' }]}><Footprints size={18} color="#10B981" /></View>
          <View style={s.f1}><Text style={[s.t15m, { color: colors.foreground }]}>{a.name}</Text><Text style={{ color: colors.mutedForeground, fontSize: 13 }}>{a.duration} min</Text></View>
          <View style={[s.xpSmall, { backgroundColor: colors.accent + '18' }]}><Text style={{ color: colors.accent, fontSize: 11, fontWeight: '600' }}>+20 XP</Text></View>
        </Pressable>
      ))}
      <Text style={[s.label, { color: colors.mutedForeground, marginTop: 16 }]}>Or add custom</Text>
      <TextInput value={customActivity} onChangeText={setCustomActivity} placeholder="Activity name" placeholderTextColor={colors.mutedForeground + '80'} style={[s.input, { backgroundColor: colors.card, color: colors.foreground, borderColor: colors.border }]} />
      <TextInput value={customDuration} onChangeText={setCustomDuration} placeholder="Duration (min)" placeholderTextColor={colors.mutedForeground + '80'} keyboardType="numeric" style={[s.input, { backgroundColor: colors.card, color: colors.foreground, borderColor: colors.border }]} />
      <Pressable disabled={!customActivity} onPress={() => { addActivityLog(customActivity, parseInt(customDuration) || 0); showSuccess(20); }} style={[s.logBtn, { backgroundColor: colors.primary, opacity: !customActivity ? 0.4 : 1 }]}>
        <Text style={s.logBtnT}>Log Activity (+20 XP)</Text>
      </Pressable>
    </ScrollView>
  );

  // --- MAIN GRID ---
  const totalToday = todayLogs.glucose.length + todayLogs.meds.length + todayLogs.meals.length + todayLogs.activities.length;
  return (
    <ScrollView style={[s.root, { backgroundColor: colors.background }]} contentContainerStyle={s.pad} showsVerticalScrollIndicator={false}>
      <View style={s.hdr}><Text style={[s.t24, { color: colors.foreground }]}>Quick Log</Text><Text style={{ color: colors.mutedForeground, marginTop: 2 }}>Track your daily health actions</Text></View>
      <View style={s.grid}>{quickLogs.map(ql => { const I = ql.icon; return (
        <Pressable key={ql.id} onPress={() => setActiveLog(ql.id)} style={[s.gridCard, { backgroundColor: isDark ? colors.card : ql.bg }, Shadow.sm]}>
          <View style={[s.gridIcon, { backgroundColor: ql.color + '20' }]}><I size={24} color={ql.color} /></View>
          <Text style={[s.gridTitle, { color: colors.foreground }]}>{ql.title}</Text>
          <View style={[s.xpSmall, { backgroundColor: ql.color + '18' }]}><Zap size={10} color={ql.color} /><Text style={{ color: ql.color, fontSize: 11, fontWeight: '600' }}>+{ql.xp} XP</Text></View>
        </Pressable>
      ); })}</View>

      {/* Today's Logs */}
      <View style={s.secH}><Text style={[s.secT, { color: colors.foreground }]}>Today's Logs</Text><Text style={{ color: colors.mutedForeground, fontSize: 13 }}>{totalToday} entries</Text></View>
      {totalToday === 0 && <Card><CardContent style={{ padding: 24, alignItems: 'center' }}><Text style={{ color: colors.mutedForeground, fontSize: 14 }}>No logs yet today. Tap above to start!</Text></CardContent></Card>}
      {todayLogs.glucose.map(l => (
        <Card key={l.id}><CardContent style={s.logRow}><View style={[s.logDot, { backgroundColor: '#EF4444' }]} /><View style={s.f1}><Text style={[s.t14m, { color: colors.foreground }]}>{l.value} mg/dL</Text><Text style={{ color: colors.mutedForeground, fontSize: 12 }}>{l.timing} · {new Date(l.ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</Text></View><Droplets size={16} color="#EF4444" /></CardContent></Card>
      ))}
      {todayLogs.meds.map(l => (
        <Card key={l.id}><CardContent style={s.logRow}><View style={[s.logDot, { backgroundColor: '#1A9E8C' }]} /><View style={s.f1}><Text style={[s.t14m, { color: colors.foreground }]}>{l.name}</Text><Text style={{ color: colors.mutedForeground, fontSize: 12 }}>{l.dose} · {new Date(l.ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</Text></View><Pill size={16} color="#1A9E8C" /></CardContent></Card>
      ))}
      {todayLogs.meals.map(l => (
        <Card key={l.id}><CardContent style={s.logRow}><View style={[s.logDot, { backgroundColor: '#F59E0B' }]} /><View style={s.f1}><Text style={[s.t14m, { color: colors.foreground }]}>{l.name}</Text><Text style={{ color: colors.mutedForeground, fontSize: 12 }}>{l.carbs}g carbs · {new Date(l.ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</Text></View><Utensils size={16} color="#F59E0B" /></CardContent></Card>
      ))}
      {todayLogs.activities.map(l => (
        <Card key={l.id}><CardContent style={s.logRow}><View style={[s.logDot, { backgroundColor: '#10B981' }]} /><View style={s.f1}><Text style={[s.t14m, { color: colors.foreground }]}>{l.name}</Text><Text style={{ color: colors.mutedForeground, fontSize: 12 }}>{l.duration} min · {new Date(l.ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</Text></View><Footprints size={16} color="#10B981" /></CardContent></Card>
      ))}
      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const { width } = Dimensions.get('window');
const s = StyleSheet.create({
  root: { flex: 1 }, pad: { padding: 16, gap: 14 }, center: { flex: 1, alignItems: 'center', justifyContent: 'center' }, f1: { flex: 1 },
  hdr: { paddingTop: 8 }, t24: { fontSize: 24, fontWeight: '700' }, t18b: { fontSize: 18, fontWeight: '700' },
  t16b: { fontSize: 16, fontWeight: '600' }, t15m: { fontSize: 15, fontWeight: '500' }, t14m: { fontSize: 14, fontWeight: '500' },
  backBtn: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 8 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  gridCard: { width: (width - 44) / 2, padding: 20, borderRadius: Radius.xl, alignItems: 'center', gap: 10 },
  gridIcon: { width: 52, height: 52, borderRadius: 26, alignItems: 'center', justifyContent: 'center' },
  gridTitle: { fontSize: 15, fontWeight: '600' },
  successIco: { width: 72, height: 72, borderRadius: 36, backgroundColor: '#10B981', alignItems: 'center', justifyContent: 'center' },
  xpBig: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 20, paddingVertical: 10, borderRadius: 999, marginTop: 16 },
  xpSmall: { flexDirection: 'row', alignItems: 'center', gap: 3, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 999 },
  streakRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 12 },
  label: { fontSize: 13, fontWeight: '500', marginBottom: 8, marginTop: 4 },
  input: { height: 52, borderRadius: Radius.lg, borderWidth: 1, paddingHorizontal: 16, fontSize: 18, marginBottom: 8 },
  chipRow: { flexDirection: 'row', gap: 10, marginBottom: 8 },
  chip: { flex: 1, padding: 14, borderRadius: Radius.lg, borderWidth: 1, alignItems: 'center', gap: 2 },
  timingRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  timingChip: { paddingHorizontal: 14, paddingVertical: 10, borderRadius: 999 },
  logBtn: { height: 52, borderRadius: Radius.lg, alignItems: 'center', justifyContent: 'center', marginTop: 8 },
  logBtnT: { color: '#FFF', fontSize: 16, fontWeight: '600' },
  optionRow: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: Radius.lg, borderWidth: 1, marginBottom: 8 },
  optIcon: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  secH: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
  secT: { fontSize: 18, fontWeight: '600' },
  logRow: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14 },
  logDot: { width: 8, height: 8, borderRadius: 4 },
});
