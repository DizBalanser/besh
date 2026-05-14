import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { TrendingUp, Flame, Zap, Droplets, Pill, Utensils, Footprints } from 'lucide-react-native';
import { useTheme } from '../contexts/ThemeContext';
import { useData } from '../contexts/DataContext';
import { useUser } from '../contexts/UserContext';
import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { ProgressBar } from '../components/ui/ProgressBar';
import Calendar from '../components/Calendar';
import { getLevelForXP } from '../constants/levels';
import { Radius, Shadow } from '../constants/theme';

export default function ProgressScreen() {
  const { colors } = useTheme();
  const { data, getWeeklyAdherence, getAverageGlucose, getDaysWithLogs, getLogsForDate } = useData();
  const { user } = useUser();
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const adherence = getWeeklyAdherence();
  const avgGlucose = getAverageGlucose(7);
  const loggedDays = getDaysWithLogs();
  const level = getLevelForXP(data.totalXP);
  const selectedLogs = selectedDate ? getLogsForDate(selectedDate) : null;
  const selectedTotal = selectedLogs ? selectedLogs.glucose.length + selectedLogs.meds.length + selectedLogs.meals.length + selectedLogs.activities.length : 0;

  // Weekly glucose data for bar chart
  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (6 - i));
    return d.toISOString().slice(0, 10);
  });
  const weekLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const weekData = weekDays.map(day => {
    const logs = getLogsForDate(day).glucose;
    if (logs.length === 0) return 0;
    return Math.round(logs.reduce((a, l) => a + l.value, 0) / logs.length);
  });
  const maxVal = Math.max(...weekData, 150);

  return (
    <ScrollView style={[s.root, { backgroundColor: colors.background }]} contentContainerStyle={s.pad} showsVerticalScrollIndicator={false}>
      <View style={s.hdr}><Text style={[s.t24, { color: colors.foreground }]}>Progress</Text><Text style={{ color: colors.mutedForeground, marginTop: 2 }}>Your health journey</Text></View>

      {/* Adherence circle */}
      <Card><CardContent style={s.adhRow}>
        <View style={s.adhCircle}>
          <View style={[s.adhOuter, { borderColor: colors.muted }]}>
            <View style={[s.adhFill, { borderColor: adherence > 70 ? '#10B981' : adherence > 40 ? '#F59E0B' : '#EF4444' }]}>
              <Text style={[s.adhPct, { color: colors.foreground }]}>{adherence}%</Text>
              <Text style={{ color: colors.mutedForeground, fontSize: 11 }}>adherence</Text>
            </View>
          </View>
        </View>
        <View style={s.f1}>
          <Text style={[s.t16b, { color: colors.foreground }]}>Treatment Adherence</Text>
          <Text style={[s.t13, { color: colors.mutedForeground, marginTop: 4 }]}>Based on your logging activity this week</Text>
          <View style={s.adhStats}>
            <View style={s.adhStat}><Flame size={14} color={colors.accent} /><Text style={[s.t13, { color: colors.foreground }]}>{data.streak} day streak</Text></View>
            <View style={s.adhStat}><Zap size={14} color={colors.primary} /><Text style={[s.t13, { color: colors.foreground }]}>{data.totalXP.toLocaleString()} XP</Text></View>
          </View>
        </View>
      </CardContent></Card>

      {/* Stats row */}
      <View style={s.row3}>
        <Card style={s.f1}><CardContent style={s.statC}><Droplets size={16} color="#EF4444" /><Text style={[s.statV, { color: colors.foreground }]}>{avgGlucose || '—'}</Text><Text style={[s.statL, { color: colors.mutedForeground }]}>Avg mg/dL</Text></CardContent></Card>
        <Card style={s.f1}><CardContent style={s.statC}><Flame size={16} color={colors.accent} /><Text style={[s.statV, { color: colors.foreground }]}>{data.streak}</Text><Text style={[s.statL, { color: colors.mutedForeground }]}>Streak</Text></CardContent></Card>
        <Card style={s.f1}><CardContent style={s.statC}><TrendingUp size={16} color="#10B981" /><Text style={[s.statV, { color: colors.foreground }]}>{level.emoji} {level.level}</Text><Text style={[s.statL, { color: colors.mutedForeground }]}>Level</Text></CardContent></Card>
      </View>

      {/* Glucose Chart */}
      <Card><CardHeader><Text style={[s.t16b, { color: colors.foreground }]}>Glucose Trend (7 days)</Text></CardHeader>
        <CardContent>
          <View style={s.chart}>
            {weekData.map((val, i) => (
              <View key={i} style={s.chartCol}>
                <View style={s.chartBarWrap}>
                  <View style={[s.chartBar, { height: val > 0 ? `${Math.max(10, (val / maxVal) * 100)}%` : '0%', backgroundColor: val > 140 ? '#EF4444' : val > 0 ? '#10B981' : colors.muted }]} />
                </View>
                {val > 0 && <Text style={{ color: colors.mutedForeground, fontSize: 10, marginTop: 2 }}>{val}</Text>}
                <Text style={{ color: colors.mutedForeground, fontSize: 11, marginTop: 2 }}>{weekLabels[i]}</Text>
              </View>
            ))}
          </View>
          {weekData.every(v => v === 0) && <Text style={{ color: colors.mutedForeground, textAlign: 'center', fontSize: 13, marginTop: 8 }}>Log glucose readings to see your trend</Text>}
        </CardContent>
      </Card>

      {/* Strava-style Calendar */}
      <Card><CardHeader><Text style={[s.t16b, { color: colors.foreground }]}>Activity Calendar</Text></CardHeader>
        <CardContent>
          <Calendar loggedDays={loggedDays} selectedDate={selectedDate} onSelectDate={setSelectedDate} />
          <View style={s.calLegend}>
            <View style={s.calLegendItem}><View style={[s.calDot, { backgroundColor: colors.primary }]} /><Text style={{ color: colors.mutedForeground, fontSize: 11 }}>Logged</Text></View>
            <View style={s.calLegendItem}><View style={[s.calDotOutline, { borderColor: colors.primary }]} /><Text style={{ color: colors.mutedForeground, fontSize: 11 }}>Today</Text></View>
            <Text style={{ color: colors.mutedForeground, fontSize: 11 }}>{loggedDays.length} days logged</Text>
          </View>
        </CardContent>
      </Card>

      {/* Selected date logs */}
      {selectedDate && selectedLogs && (
        <Card><CardHeader><Text style={[s.t16b, { color: colors.foreground }]}>
          {selectedDate === new Date().toISOString().slice(0, 10) ? 'Today' : new Date(selectedDate + 'T12:00:00').toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
          {' '}· {selectedTotal} entries</Text></CardHeader>
          <CardContent style={{ gap: 8 }}>
            {selectedTotal === 0 && <Text style={{ color: colors.mutedForeground, fontSize: 13 }}>No logs for this day</Text>}
            {selectedLogs.glucose.map(l => <View key={l.id} style={s.dayLogRow}><View style={[s.logDot, { backgroundColor: '#EF4444' }]} /><Droplets size={14} color="#EF4444" /><Text style={[s.t13, { color: colors.foreground }]}>{l.value} mg/dL</Text><Text style={[s.t12, { color: colors.mutedForeground }]}>{l.timing}</Text></View>)}
            {selectedLogs.meds.map(l => <View key={l.id} style={s.dayLogRow}><View style={[s.logDot, { backgroundColor: '#1A9E8C' }]} /><Pill size={14} color="#1A9E8C" /><Text style={[s.t13, { color: colors.foreground }]}>{l.name}</Text><Text style={[s.t12, { color: colors.mutedForeground }]}>{l.dose}</Text></View>)}
            {selectedLogs.meals.map(l => <View key={l.id} style={s.dayLogRow}><View style={[s.logDot, { backgroundColor: '#F59E0B' }]} /><Utensils size={14} color="#F59E0B" /><Text style={[s.t13, { color: colors.foreground }]}>{l.name}</Text><Text style={[s.t12, { color: colors.mutedForeground }]}>{l.carbs}g carbs</Text></View>)}
            {selectedLogs.activities.map(l => <View key={l.id} style={s.dayLogRow}><View style={[s.logDot, { backgroundColor: '#10B981' }]} /><Footprints size={14} color="#10B981" /><Text style={[s.t13, { color: colors.foreground }]}>{l.name}</Text><Text style={[s.t12, { color: colors.mutedForeground }]}>{l.duration} min</Text></View>)}
          </CardContent>
        </Card>
      )}

      {/* Insights */}
      <Card><CardHeader><Text style={[s.t16b, { color: colors.foreground }]}>Insights</Text></CardHeader>
        <CardContent style={{ gap: 12 }}>
          {data.glucoseLogs.length > 3 ? (
            <View style={[s.insightCard, { backgroundColor: '#ECFDF5' }]}>
              <TrendingUp size={18} color="#059669" /><Text style={{ color: '#059669', fontSize: 13, flex: 1 }}>Your average glucose is {avgGlucose} mg/dL over the last 7 days. {avgGlucose < 130 ? 'Great control!' : 'Consider reviewing your meals after high readings.'}</Text>
            </View>
          ) : (
            <View style={[s.insightCard, { backgroundColor: colors.muted }]}>
              <Droplets size={18} color={colors.mutedForeground} /><Text style={{ color: colors.mutedForeground, fontSize: 13, flex: 1 }}>Log more glucose readings to unlock personalized insights</Text>
            </View>
          )}
          {data.streak > 3 && (
            <View style={[s.insightCard, { backgroundColor: '#FFF7ED' }]}>
              <Flame size={18} color="#EA580C" /><Text style={{ color: '#EA580C', fontSize: 13, flex: 1 }}>Amazing {data.streak}-day streak! Consistency is the #1 factor in diabetes management.</Text>
            </View>
          )}
        </CardContent>
      </Card>
      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1 }, pad: { padding: 16, gap: 16 }, hdr: { paddingTop: 8 }, f1: { flex: 1 },
  t24: { fontSize: 24, fontWeight: '700' }, t16b: { fontSize: 16, fontWeight: '600' },
  t13: { fontSize: 13 }, t12: { fontSize: 12 },
  adhRow: { flexDirection: 'row', alignItems: 'center', gap: 16, padding: 16 },
  adhCircle: { alignItems: 'center' },
  adhOuter: { width: 88, height: 88, borderRadius: 44, borderWidth: 6, alignItems: 'center', justifyContent: 'center' },
  adhFill: { width: 74, height: 74, borderRadius: 37, borderWidth: 4, alignItems: 'center', justifyContent: 'center' },
  adhPct: { fontSize: 22, fontWeight: '800' },
  adhStats: { flexDirection: 'row', gap: 16, marginTop: 10 },
  adhStat: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  row3: { flexDirection: 'row', gap: 10 },
  statC: { alignItems: 'center', padding: 12, gap: 4 },
  statV: { fontSize: 18, fontWeight: '700' }, statL: { fontSize: 11 },
  chart: { flexDirection: 'row', justifyContent: 'space-between', height: 120, alignItems: 'flex-end' },
  chartCol: { flex: 1, alignItems: 'center' },
  chartBarWrap: { width: 24, height: 90, justifyContent: 'flex-end' },
  chartBar: { width: 24, borderRadius: 4, minHeight: 4 },
  calLegend: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 12, justifyContent: 'center' },
  calLegendItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  calDot: { width: 8, height: 8, borderRadius: 4 },
  calDotOutline: { width: 8, height: 8, borderRadius: 4, borderWidth: 2 },
  dayLogRow: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingVertical: 6 },
  logDot: { width: 6, height: 6, borderRadius: 3 },
  insightCard: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, padding: 14, borderRadius: Radius.lg },
});
