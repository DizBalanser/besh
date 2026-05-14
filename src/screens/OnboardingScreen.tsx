import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Dimensions } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import { useUser } from '../contexts/UserContext';
import { AVATARS } from '../constants/avatars';
import { Radius, Shadow } from '../constants/theme';

const { width } = Dimensions.get('window');

type Step = 'welcome' | 'name' | 'goal' | 'avatar' | 'ready';
const GOALS = [
  { id: 'consistent', label: 'Stay consistent daily', emoji: '🎯' },
  { id: 'a1c', label: 'Lower my A1C', emoji: '📉' },
  { id: 'habits', label: 'Build healthy habits', emoji: '💪' },
  { id: 'weight', label: 'Manage my weight', emoji: '⚖️' },
];

export default function OnboardingScreen() {
  const { colors } = useTheme();
  const { setName, setGoal, setAvatarId, completeOnboarding } = useUser();
  const [step, setStep] = useState<Step>('welcome');
  const [nameVal, setNameVal] = useState('');
  const [goalVal, setGoalVal] = useState('');
  const [avatarVal, setAvatarVal] = useState('sunny');

  const Btn = ({ label, onPress, disabled }: { label: string; onPress: () => void; disabled?: boolean }) => (
    <Pressable onPress={onPress} disabled={disabled} style={[s.btn, { backgroundColor: colors.primary, opacity: disabled ? 0.4 : 1 }]}>
      <Text style={s.btnT}>{label}</Text>
    </Pressable>
  );

  if (step === 'welcome') return (
    <View style={[s.root, { backgroundColor: colors.background }]}>
      <View style={s.center}>
        <Text style={s.bigEmoji}>🩺</Text>
        <Text style={[s.title, { color: colors.foreground }]}>Welcome to Besh</Text>
        <Text style={[s.sub, { color: colors.mutedForeground }]}>Your Health. Your Game.{'\n'}Your Squad.</Text>
        <Text style={[s.desc, { color: colors.mutedForeground }]}>Turn daily diabetes care into a journey worth winning — with your AI companion by your side.</Text>
      </View>
      <View style={s.bottom}><Btn label="Get Started 🚀" onPress={() => setStep('name')} /></View>
    </View>
  );

  if (step === 'name') return (
    <View style={[s.root, { backgroundColor: colors.background }]}>
      <View style={s.topSection}>
        <Text style={s.stepEmoji}>👋</Text>
        <Text style={[s.title, { color: colors.foreground }]}>What should we call you?</Text>
        <Text style={[s.sub, { color: colors.mutedForeground }]}>Your companion needs to know your name!</Text>
        <TextInput value={nameVal} onChangeText={setNameVal} placeholder="Enter your name" placeholderTextColor={colors.mutedForeground + '80'} style={[s.input, { color: colors.foreground, backgroundColor: colors.card, borderColor: colors.border }]} autoFocus />
      </View>
      <View style={s.bottom}><Btn label="Continue" disabled={!nameVal.trim()} onPress={() => { setName(nameVal.trim()); setStep('goal'); }} /></View>
    </View>
  );

  if (step === 'goal') return (
    <View style={[s.root, { backgroundColor: colors.background }]}>
      <View style={s.topSection}>
        <Text style={s.stepEmoji}>🎯</Text>
        <Text style={[s.title, { color: colors.foreground }]}>What's your main goal?</Text>
        <Text style={[s.sub, { color: colors.mutedForeground }]}>We'll personalize your journey</Text>
        <View style={s.goalGrid}>{GOALS.map(g => (
          <Pressable key={g.id} onPress={() => setGoalVal(g.id)} style={[s.goalCard, { backgroundColor: colors.card, borderColor: goalVal === g.id ? colors.primary : colors.border, borderWidth: goalVal === g.id ? 2 : 1 }, Shadow.sm]}>
            <Text style={s.goalEmoji}>{g.emoji}</Text>
            <Text style={[s.goalLabel, { color: colors.foreground }]}>{g.label}</Text>
          </Pressable>
        ))}</View>
      </View>
      <View style={s.bottom}><Btn label="Continue" disabled={!goalVal} onPress={() => { setGoal(goalVal); setStep('avatar'); }} /></View>
    </View>
  );

  if (step === 'avatar') return (
    <View style={[s.root, { backgroundColor: colors.background }]}>
      <View style={s.topSection}>
        <Text style={s.stepEmoji}>🐾</Text>
        <Text style={[s.title, { color: colors.foreground }]}>Pick your companion</Text>
        <Text style={[s.sub, { color: colors.mutedForeground }]}>They'll cheer you on every day!</Text>
        <View style={s.avatarGrid}>{AVATARS.map(a => (
          <Pressable key={a.id} onPress={() => setAvatarVal(a.id)} style={[s.avatarCard, { backgroundColor: colors.card, borderColor: avatarVal === a.id ? a.color : colors.border, borderWidth: avatarVal === a.id ? 3 : 1 }, Shadow.sm]}>
            <Text style={s.avatarEmoji}>{a.emoji.happy}</Text>
            <Text style={[s.avatarName, { color: colors.foreground }]}>{a.name}</Text>
            <Text style={[s.avatarDesc, { color: colors.mutedForeground }]} numberOfLines={2}>{a.personality}</Text>
          </Pressable>
        ))}</View>
      </View>
      <View style={s.bottom}><Btn label="Choose & Continue" onPress={() => { setAvatarId(avatarVal); setStep('ready'); }} /></View>
    </View>
  );

  // Ready screen
  const chosen = AVATARS.find(a => a.id === avatarVal) || AVATARS[0];
  return (
    <View style={[s.root, { backgroundColor: colors.background }]}>
      <View style={s.center}>
        <Text style={s.readyEmoji}>{chosen.emoji.celebrating}</Text>
        <Text style={[s.title, { color: colors.foreground }]}>You're all set, {nameVal}!</Text>
        <Text style={[s.sub, { color: colors.mutedForeground }]}>{chosen.name} is ready to start this journey with you</Text>
        <View style={[s.readyCard, { backgroundColor: colors.primary + '15' }]}>
          <Text style={[s.readyLine, { color: colors.primary }]}>🎯 Goal: {GOALS.find(g => g.id === goalVal)?.label}</Text>
          <Text style={[s.readyLine, { color: colors.primary }]}>🐾 Companion: {chosen.name}</Text>
          <Text style={[s.readyLine, { color: colors.primary }]}>🌱 Starting Level: Rookie</Text>
        </View>
      </View>
      <View style={s.bottom}><Btn label="Start My First Mission! 🚀" onPress={completeOnboarding} /></View>
    </View>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, padding: 24, justifyContent: 'space-between' },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  topSection: { flex: 1, paddingTop: 60, alignItems: 'center' },
  bottom: { paddingBottom: 24 },
  bigEmoji: { fontSize: 64, marginBottom: 16 },
  stepEmoji: { fontSize: 48, marginBottom: 12 },
  title: { fontSize: 28, fontWeight: '800', textAlign: 'center' },
  sub: { fontSize: 16, textAlign: 'center', marginTop: 8, lineHeight: 24 },
  desc: { fontSize: 14, textAlign: 'center', marginTop: 16, lineHeight: 22, paddingHorizontal: 20 },
  btn: { height: 56, borderRadius: Radius.lg, alignItems: 'center', justifyContent: 'center' },
  btnT: { color: '#FFF', fontSize: 18, fontWeight: '700' },
  input: { width: '100%', height: 56, borderRadius: Radius.lg, borderWidth: 1, paddingHorizontal: 20, fontSize: 18, marginTop: 24, textAlign: 'center' },
  goalGrid: { width: '100%', gap: 12, marginTop: 24 },
  goalCard: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 18, borderRadius: Radius.lg },
  goalEmoji: { fontSize: 28 },
  goalLabel: { fontSize: 16, fontWeight: '600', flex: 1 },
  avatarGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 24, justifyContent: 'center' },
  avatarCard: { width: (width - 72) / 2, padding: 16, borderRadius: Radius.xl, alignItems: 'center', gap: 6 },
  avatarEmoji: { fontSize: 44 },
  avatarName: { fontSize: 16, fontWeight: '700' },
  avatarDesc: { fontSize: 12, textAlign: 'center', lineHeight: 16 },
  readyEmoji: { fontSize: 72, marginBottom: 16 },
  readyCard: { marginTop: 24, padding: 20, borderRadius: Radius.lg, alignSelf: 'stretch' },
  readyLine: { fontSize: 15, fontWeight: '600', marginVertical: 4 },
});
