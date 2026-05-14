import React, { useState, useRef } from 'react';
import { View, Text, FlatList, Pressable, TextInput, KeyboardAvoidingView, Platform, StyleSheet, ScrollView as HScroll } from 'react-native';
import { Sparkles, Send, Lightbulb, Heart, TrendingUp, Clock, Bot, AlertTriangle, Globe } from 'lucide-react-native';
import { useTheme } from '../contexts/ThemeContext';
import { useUser } from '../contexts/UserContext';
import { AVATARS } from '../constants/avatars';
import { Radius, Shadow } from '../constants/theme';

interface Msg { id: string; role: 'user' | 'coach'; content: string; ts: Date }
const quickPrompts = [
  { text: 'Why is my glucose high?', icon: TrendingUp },
  { text: 'Tips for better sleep', icon: Clock },
  { text: 'Healthy snack ideas', icon: Heart },
  { text: 'Motivation boost', icon: Lightbulb },
  { text: 'Fasting tips (Ramadan)', icon: Globe },
  { text: 'Local healthy meals', icon: Globe },
];
const responses: Record<string, string> = {
  'Why is my glucose high?': 'Looking at your recent logs, your glucose was slightly elevated after dinner (142 mg/dL). This could be related to carb-heavy meals.\n\nTips:\n• Pair carbs with protein and fiber\n• A 10-min walk after meals helps\n• Consider smaller portions of starchy foods',
  'Tips for better sleep': 'Quality sleep is crucial for glucose management:\n\n• Keep a consistent sleep schedule\n• Avoid heavy meals 2-3h before bed\n• Limit screen time before sleeping\n• Keep your bedroom cool and dark\n• Try a calming herbal tea',
  'Healthy snack ideas': 'Diabetes-friendly snacks:\n\n🥜 Handful of almonds (15g carbs)\n🧀 Cheese with apple slices (12g)\n🥒 Veggies with hummus (10g)\n🫐 Greek yogurt with berries (15g)\n🥚 Hard-boiled eggs (0g carbs)',
  'Motivation boost': 'You\'re doing amazing! Let me remind you:\n\n✨ 12-day logging streak\n📈 92% treatment adherence\n💪 Glucose improved by 12% this week\n\nEvery healthy choice is an investment in your future self. Keep going! 🌟',
  'Fasting tips (Ramadan)': 'During Ramadan, diabetes management needs extra care:\n\n🌙 Have a balanced Suhoor with slow-release carbs (oats, whole grain)\n🥤 Stay well hydrated during non-fasting hours\n📊 Monitor glucose more frequently\n💊 Talk to your doctor about medication timing\n🍽️ Break fast gradually — dates + water, then wait 15 min\n\nBesh adapts your mission schedule for fasting days! 🌟',
  'Local healthy meals': 'Here are culturally-relevant healthy options:\n\n🥘 Lentil soup (dal) — low GI, high fiber\n🥗 Tabbouleh — fresh, low carb\n🍗 Grilled kebab with salad — high protein\n🥣 Buckwheat porridge — slow energy release\n🫖 Green tea — supports glucose metabolism\n\nI can adapt suggestions to your regional cuisine! Just tell me where you\'re from.',
};

export default function CoachScreen() {
  const { colors } = useTheme();
  const { user } = useUser();
  const avatar = AVATARS.find(a => a.id === user.avatarId) || AVATARS[0];
  const [msgs, setMsgs] = useState<Msg[]>([{ id: '1', role: 'coach', content: `Hi ${user.name}! I'm your Besh AI coach ${avatar.emoji.happy}\n\nI've been reviewing your progress and I'm impressed with your ${user.streak}-day streak! 🎉\n\nYour glucose levels have been trending in the right direction. Is there anything you'd like to discuss today?`, ts: new Date(Date.now() - 60000) }]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const listRef = useRef<FlatList>(null);

  // Nudge cards
  const nudges = [
    { icon: AlertTriangle, color: '#F59E0B', bg: '#FFFBEB', text: 'Your glucose was high after dinner 3 days in a row. Try a walk after your next meal!' },
    { icon: TrendingUp, color: '#10B981', bg: '#ECFDF5', text: `Your streak is at ${user.streak} days! One more log keeps it alive.` },
  ];

  const send = (text: string) => {
    setMsgs(p => [...p, { id: Date.now().toString(), role: 'user', content: text, ts: new Date() }]);
    setInput(''); setTyping(true);
    setTimeout(() => {
      const r = responses[text] || `That's a great question, ${user.name}. Let me analyze your health data and give you personalized advice. Based on your ${user.streak}-day streak and recent glucose patterns, here's what I recommend...`;
      setMsgs(p => [...p, { id: (Date.now() + 1).toString(), role: 'coach', content: r, ts: new Date() }]);
      setTyping(false);
    }, 1500);
  };

  const renderMsg = ({ item }: { item: Msg }) => (
    <View style={[s.msgRow, item.role === 'user' && s.msgRowU]}>
      {item.role === 'coach' && <View style={s.coachAv}><Bot size={16} color="#FFF" /></View>}
      <View style={[s.bubble, item.role === 'coach' ? [s.coachB, { backgroundColor: colors.card }, Shadow.sm] : [s.userB, { backgroundColor: colors.primary }]]}>
        <Text style={[s.msgT, { color: item.role === 'coach' ? colors.foreground : '#FFF' }]}>{item.content}</Text>
        <Text style={[s.msgTime, { color: item.role === 'coach' ? colors.mutedForeground : 'rgba(255,255,255,0.7)' }]}>{item.ts.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</Text>
      </View>
    </View>
  );

  return (
    <KeyboardAvoidingView style={[s.root, { backgroundColor: colors.background }]} behavior={Platform.OS === 'ios' ? 'padding' : undefined} keyboardVerticalOffset={90}>
      <View style={[s.header, { backgroundColor: colors.card, borderBottomColor: colors.border }]}>
        <View style={s.coachAvLg}><Sparkles size={24} color="#FFF" /></View>
        <View style={s.f1}><Text style={[s.t18b, { color: colors.foreground }]}>Besh AI Coach</Text><Text style={{ color: colors.mutedForeground, fontSize: 13 }}>Personalized guidance for {user.name}</Text></View>
        <Text style={{ fontSize: 28 }}>{avatar.emoji.happy}</Text>
      </View>
      {/* Nudge cards */}
      <HScroll horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.nudgeRow}>
        {nudges.map((n, i) => { const I = n.icon; return (
          <View key={i} style={[s.nudge, { backgroundColor: n.bg }]}>
            <I size={16} color={n.color} /><Text style={[s.nudgeT, { color: n.color }]} numberOfLines={2}>{n.text}</Text>
          </View>
        ); })}
      </HScroll>
      <FlatList ref={listRef} data={msgs} renderItem={renderMsg} keyExtractor={i => i.id} contentContainerStyle={s.msgList} onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
        ListFooterComponent={typing ? <View style={s.msgRow}><View style={s.coachAv}><Bot size={16} color="#FFF" /></View><View style={[s.coachB, { backgroundColor: colors.card }, Shadow.sm]}><View style={s.dots}>{[0, 1, 2].map(d => <View key={d} style={[s.dot, { backgroundColor: colors.mutedForeground + '80' }]} />)}</View></View></View> : null}
      />
      <View style={[s.prompts, { backgroundColor: colors.card + 'CC', borderTopColor: colors.border }]}>
        <FlatList horizontal data={quickPrompts} showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }} renderItem={({ item }) => { const I = item.icon; return (<Pressable onPress={() => send(item.text)} style={[s.promptChip, { backgroundColor: colors.muted }]}><I size={14} color={colors.mutedForeground} /><Text style={{ color: colors.mutedForeground, fontSize: 13, fontWeight: '500' }}>{item.text}</Text></Pressable>); }} keyExtractor={i => i.text} />
      </View>
      <View style={[s.inputBar, { backgroundColor: colors.card, borderTopColor: colors.border }]}>
        <TextInput value={input} onChangeText={setInput} placeholder="Ask your health coach..." placeholderTextColor={colors.mutedForeground} style={[s.textInput, { backgroundColor: colors.background, color: colors.foreground, borderColor: colors.border }]} onSubmitEditing={() => input.trim() && send(input.trim())} />
        <Pressable onPress={() => input.trim() && send(input.trim())} disabled={!input.trim() || typing} style={[s.sendBtn, { backgroundColor: colors.primary, opacity: !input.trim() || typing ? 0.5 : 1 }]}><Send size={20} color="#FFF" /></Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1 }, f1: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, paddingTop: 8, borderBottomWidth: 1 },
  coachAvLg: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#5B3DC8', alignItems: 'center', justifyContent: 'center' },
  t18b: { fontSize: 18, fontWeight: '700' },
  nudgeRow: { paddingHorizontal: 16, paddingVertical: 10, gap: 8 },
  nudge: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 14, paddingVertical: 10, borderRadius: Radius.lg, maxWidth: 280 },
  nudgeT: { fontSize: 12, fontWeight: '500', flex: 1 },
  msgList: { padding: 16, gap: 16, paddingBottom: 8 },
  msgRow: { flexDirection: 'row', gap: 8, alignItems: 'flex-end' },
  msgRowU: { flexDirection: 'row-reverse' },
  coachAv: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#5B3DC8', alignItems: 'center', justifyContent: 'center' },
  bubble: { maxWidth: '80%', borderRadius: 16, paddingHorizontal: 14, paddingVertical: 10 },
  coachB: { borderTopLeftRadius: 4 }, userB: { borderTopRightRadius: 4 },
  msgT: { fontSize: 14, lineHeight: 21 }, msgTime: { fontSize: 11, marginTop: 6 },
  dots: { flexDirection: 'row', gap: 4, paddingVertical: 4 },
  dot: { width: 8, height: 8, borderRadius: 4 },
  prompts: { paddingHorizontal: 16, paddingVertical: 10, borderTopWidth: 1 },
  promptChip: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 14, paddingVertical: 10, borderRadius: 999 },
  inputBar: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 16, borderTopWidth: 1 },
  textInput: { flex: 1, height: 48, borderRadius: 24, borderWidth: 1, paddingHorizontal: 16, fontSize: 14 },
  sendBtn: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
});
