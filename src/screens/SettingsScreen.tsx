import React from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet, Switch, Alert } from 'react-native';
import { User, Bell, Moon, Sun, Monitor, Ruler, Info, ChevronRight, Heart, Shield, LogOut, Gift, Users, Globe } from 'lucide-react-native';
import { useTheme } from '../contexts/ThemeContext';
import { useUser } from '../contexts/UserContext';
import { AVATARS } from '../constants/avatars';
import { getLevelForXP } from '../constants/levels';
import { Card, CardContent } from '../components/ui/Card';
import { Radius } from '../constants/theme';

export default function SettingsScreen() {
  const { colors, mode, setMode, isDark } = useTheme();
  const { user } = useUser();
  const avatar = AVATARS.find(a => a.id === user.avatarId) || AVATARS[0];
  const level = getLevelForXP(user.xp);

  const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <View style={s.section}><Text style={[s.secTitle, { color: colors.mutedForeground }]}>{title}</Text><Card>{children}</Card></View>
  );
  const Row = ({ icon: Icon, iconColor, label, right, onPress, last }: any) => (
    <Pressable onPress={onPress} style={[s.row, !last && { borderBottomWidth: 1, borderBottomColor: colors.border }]}>
      <View style={[s.rowIcon, { backgroundColor: (iconColor || colors.primary) + '18' }]}><Icon size={18} color={iconColor || colors.primary} /></View>
      <Text style={[s.rowLabel, { color: colors.foreground }]}>{label}</Text>
      <View>{right || <ChevronRight size={18} color={colors.mutedForeground} />}</View>
    </Pressable>
  );

  return (
    <ScrollView style={[s.root, { backgroundColor: colors.background }]} contentContainerStyle={s.pad} showsVerticalScrollIndicator={false}>
      <View style={s.hdr}><Text style={[s.t24, { color: colors.foreground }]}>Settings</Text></View>

      {/* Profile card */}
      <Card>
        <CardContent style={s.profileRow}>
          <View style={[s.profileAv, { backgroundColor: avatar.color }]}><Text style={s.profileEmoji}>{avatar.emoji.happy}</Text></View>
          <View style={s.f1}>
            <Text style={[s.t18b, { color: colors.foreground }]}>{user.name}</Text>
            <View style={s.lvlRow}><Text style={{ color: colors.mutedForeground, fontSize: 13 }}>{level.emoji} Level {level.level} — {level.title}</Text></View>
            <Text style={{ color: colors.primary, fontSize: 13, fontWeight: '600' }}>{user.xp.toLocaleString()} XP</Text>
          </View>
          <ChevronRight size={20} color={colors.mutedForeground} />
        </CardContent>
      </Card>

      <Section title="COMPANION">
        <Row icon={User} label={`Companion: ${avatar.name}`} />
        <Row icon={Globe} label="Language & Region" last />
      </Section>

      <Section title="APPEARANCE">
        <Row icon={isDark ? Moon : Sun} iconColor={isDark ? '#7C5CE7' : '#F59E0B'} label="Dark Mode" right={<Switch value={isDark} onValueChange={v => setMode(v ? 'dark' : 'light')} trackColor={{ false: colors.muted, true: colors.primary + '60' }} thumbColor={isDark ? colors.primary : '#f4f3f4'} />} />
        <Row icon={Monitor} label="System Theme" right={<Switch value={mode === 'system'} onValueChange={v => setMode(v ? 'system' : isDark ? 'dark' : 'light')} trackColor={{ false: colors.muted, true: colors.primary + '60' }} thumbColor={mode === 'system' ? colors.primary : '#f4f3f4'} />} last />
      </Section>

      <Section title="HEALTH">
        <Row icon={Ruler} iconColor="#10B981" label="Units (mg/dL)" />
        <Row icon={Bell} iconColor="#E8842E" label="Smart Reminders" />
        <Row icon={Heart} iconColor="#EF4444" label="Health Data" last />
      </Section>

      <Section title="SOCIAL">
        <Row icon={Users} iconColor="#5B3DC8" label="My Squad" />
        <Row icon={Heart} iconColor="#EF4444" label="Family Mode" />
        <Row icon={Gift} iconColor="#E8842E" label="Rewards Store" last />
      </Section>

      <Section title="ABOUT">
        <Row icon={Shield} iconColor="#64748B" label="Privacy Policy" />
        <Row icon={Info} iconColor="#6366F1" label="App Version" right={<Text style={{ color: colors.mutedForeground, fontSize: 13 }}>1.0.0</Text>} last />
      </Section>

      <Pressable onPress={() => Alert.alert('Sign Out', 'Are you sure?')} style={[s.logoutBtn, { borderColor: colors.destructive }]}>
        <LogOut size={18} color={colors.destructive} /><Text style={[s.logoutT, { color: colors.destructive }]}>Sign Out</Text>
      </Pressable>
      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1 }, pad: { padding: 16, gap: 20 }, hdr: { paddingTop: 8 }, f1: { flex: 1 },
  t24: { fontSize: 24, fontWeight: '700' }, t18b: { fontSize: 18, fontWeight: '700' },
  section: { gap: 8 },
  secTitle: { fontSize: 12, fontWeight: '600', letterSpacing: 0.5, marginLeft: 4 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14 },
  rowIcon: { width: 34, height: 34, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  rowLabel: { flex: 1, fontSize: 15, fontWeight: '500' },
  profileRow: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16 },
  profileAv: { width: 52, height: 52, borderRadius: 26, alignItems: 'center', justifyContent: 'center' },
  profileEmoji: { fontSize: 28 },
  lvlRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 2 },
  logoutBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 14, borderRadius: Radius.lg, borderWidth: 1 },
  logoutT: { fontSize: 15, fontWeight: '600' },
});
