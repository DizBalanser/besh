import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { ChevronLeft, ChevronRight } from 'lucide-react-native';
import { useTheme } from '../contexts/ThemeContext';
import { Radius } from '../constants/theme';

const DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

interface Props {
  loggedDays: string[]; // YYYY-MM-DD format
  onSelectDate: (date: string) => void;
  selectedDate: string | null;
}

export default function Calendar({ loggedDays, onSelectDate, selectedDate }: Props) {
  const { colors } = useTheme();
  const now = new Date();
  const [month, setMonth] = useState(now.getMonth());
  const [year, setYear] = useState(now.getFullYear());

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const todayStr = now.toISOString().slice(0, 10);

  const prevMonth = () => { if (month === 0) { setMonth(11); setYear(year - 1); } else setMonth(month - 1); };
  const nextMonth = () => { if (month === 11) { setMonth(0); setYear(year + 1); } else setMonth(month + 1); };
  const isCurrentMonth = month === now.getMonth() && year === now.getFullYear();

  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  return (
    <View>
      {/* Month navigation */}
      <View style={s.header}>
        <Pressable onPress={prevMonth} style={s.navBtn}><ChevronLeft size={20} color={colors.mutedForeground} /></Pressable>
        <Text style={[s.monthTitle, { color: colors.foreground }]}>{MONTHS[month]} {year}</Text>
        <Pressable onPress={nextMonth} disabled={isCurrentMonth} style={[s.navBtn, isCurrentMonth && { opacity: 0.3 }]}><ChevronRight size={20} color={colors.mutedForeground} /></Pressable>
      </View>
      {/* Day headers */}
      <View style={s.row}>
        {DAYS.map((d, i) => <Text key={i} style={[s.dayHeader, { color: colors.mutedForeground }]}>{d}</Text>)}
      </View>
      {/* Calendar grid */}
      <View style={s.grid}>
        {cells.map((day, i) => {
          if (day === null) return <View key={`e${i}`} style={s.cell} />;
          const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
          const isToday = dateStr === todayStr;
          const hasLog = loggedDays.includes(dateStr);
          const isSelected = dateStr === selectedDate;
          const isFuture = new Date(dateStr) > now;

          return (
            <Pressable
              key={dateStr}
              onPress={() => !isFuture && onSelectDate(dateStr)}
              style={[
                s.cell,
                isSelected && { backgroundColor: colors.primary },
                isToday && !isSelected && { borderWidth: 2, borderColor: colors.primary },
              ]}
            >
              <Text style={[
                s.dayText,
                { color: isFuture ? colors.mutedForeground + '40' : colors.foreground },
                isSelected && { color: '#FFF', fontWeight: '700' },
              ]}>{day}</Text>
              {hasLog && !isSelected && <View style={[s.dot, { backgroundColor: colors.primary }]} />}
              {hasLog && isSelected && <View style={[s.dot, { backgroundColor: '#FFF' }]} />}
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 },
  navBtn: { padding: 8 },
  monthTitle: { fontSize: 17, fontWeight: '600' },
  row: { flexDirection: 'row', marginBottom: 8 },
  dayHeader: { flex: 1, textAlign: 'center', fontSize: 12, fontWeight: '600' },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  cell: { width: '14.28%', aspectRatio: 1, alignItems: 'center', justifyContent: 'center', borderRadius: Radius.md },
  dayText: { fontSize: 14 },
  dot: { width: 5, height: 5, borderRadius: 2.5, marginTop: 2 },
});
