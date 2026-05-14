import React, { useState, useRef } from 'react';
import { View, Text, FlatList, Pressable, TextInput, KeyboardAvoidingView, Platform, StyleSheet, ScrollView as HScroll } from 'react-native';
import { Sparkles, Send, Lightbulb, Heart, TrendingUp, Clock, Bot, Globe } from 'lucide-react-native';
import { useTheme } from '../contexts/ThemeContext';
import { useUser } from '../contexts/UserContext';
import { useData } from '../contexts/DataContext';
import { AVATARS } from '../constants/avatars';
import { getLevelForXP } from '../constants/levels';
import { chatWithGemini, HealthContext } from '../services/gemini';
import { Radius, Shadow } from '../constants/theme';

interface Msg { id: string; role: 'user' | 'coach'; content: string; ts: Date }
interface GeminiMsg { role: 'user' | 'model'; parts: { text: string }[] }

const quickPrompts = [
  { text: 'Why is my glucose high?', icon: TrendingUp },
  { text: 'Healthy snack ideas', icon: Heart },
  { text: 'Tips for better sleep', icon: Clock },
  { text: 'Motivation boost', icon: Lightbulb },
  { text: 'Fasting tips (Ramadan)', icon: Globe },
  { text: 'Local healthy meals', icon: Globe },
];

export default function CoachScreen() {
  const { colors } = useTheme();
  const { user } = useUser();
  const { data, getWeeklyAdherence, getAverageGlucose } = useData();
  const avatar = AVATARS.find(a => a.id === user.avatarId) || AVATARS[0];
  const level = getLevelForXP(data.totalXP);
  const adherence = getWeeklyAdherence();
  const avgGlucose = getAverageGlucose(7);

  const recentGlucose = data.glucoseLogs.slice(-5).map(l => ({
    value: l.value, timing: l.timing,
    date: new Date(l.ts).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
  }));

  const healthCtx: HealthContext = {
    userName: user.name, streak: data.streak, adherence, avgGlucose,
    recentGlucose, totalXP: data.totalXP, level: level.title, companionName: avatar.name,
  };

  const greeting = `Hi ${user.name}! I'm your Besh AI coach ${avatar.emoji.happy}\n\n${data.streak > 0 ? `Wow, ${data.streak}-day streak! ` : ''}${adherence > 0 ? `${adherence}% adherence this week. ` : ''}${avgGlucose > 0 ? `Average glucose: ${avgGlucose} mg/dL. ` : ''}\n\nHow can I help you today?`;

  const [msgs, setMsgs] = useState<Msg[]>([{ id: '1', role: 'coach', content: greeting, ts: new Date(Date.now() - 60000) }]);
  const [geminiHistory, setGeminiHistory] = useState<GeminiMsg[]>([]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const listRef = useRef<FlatList>(null);

  const send = async (text: string) => {
    const userMsg: Msg = { id: Date.now().toString(), role: 'user', content: text, ts: new Date() };
    setMsgs(p => [...p, userMsg]);
    setInput('');
    setTyping(true);

    const newHistory: GeminiMsg[] = [...geminiHistory, { role: 'user', parts: [{ text }] }];

    try {
      const response = await chatWithGemini(data.geminiKey, text, geminiHistory, healthCtx);
      const coachMsg: Msg = { id: (Date.now() + 1).toString(), role: 'coach', content: response, ts: new Date() };
      setMsgs(p => [...p, coachMsg]);
      setGeminiHistory([...newHistory, { role: 'model', parts: [{ text: response }] }]);
    } catch {
      setMsgs(p => [...p, { id: (Date.now() + 1).toString(), role: 'coach', content: 'Sorry, I had trouble connecting. Try again in a moment!', ts: new Date() }]);
    }
    setTyping(false);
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
        <View style={s.f1}>
          <Text style={[s.t18b, { color: colors.foreground }]}>Besh AI Coach</Text>
          <Text style={{ color: data.geminiKey ? '#10B981' : colors.mutedForeground, fontSize: 13 }}>{data.geminiKey ? '● Connected (Gemini)' : '○ Offline mode'}</Text>
        </View>
        <Text style={{ fontSize: 28 }}>{avatar.emoji.happy}</Text>
      </View>

      <FlatList ref={listRef} data={msgs} renderItem={renderMsg} keyExtractor={i => i.id} contentContainerStyle={s.msgList} onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
        ListFooterComponent={typing ? <View style={s.msgRow}><View style={s.coachAv}><Bot size={16} color="#FFF" /></View><View style={[s.coachB, { backgroundColor: colors.card }, Shadow.sm]}><View style={s.dots}>{[0, 1, 2].map(d => <View key={d} style={[s.dot, { backgroundColor: colors.mutedForeground + '80' }]} />)}</View></View></View> : null}
      />

      <View style={[s.prompts, { backgroundColor: colors.card + 'CC', borderTopColor: colors.border }]}>
        <FlatList horizontal data={quickPrompts} showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }} renderItem={({ item }) => { const I = item.icon; return (
          <Pressable onPress={() => !typing && send(item.text)} style={[s.promptChip, { backgroundColor: colors.muted }]}>
            <I size={14} color={colors.mutedForeground} /><Text style={{ color: colors.mutedForeground, fontSize: 13, fontWeight: '500' }}>{item.text}</Text>
          </Pressable>
        ); }} keyExtractor={i => i.text} />
      </View>

      <View style={[s.inputBar, { backgroundColor: colors.card, borderTopColor: colors.border }]}>
        <TextInput value={input} onChangeText={setInput} placeholder="Ask your health coach..." placeholderTextColor={colors.mutedForeground} style={[s.textInput, { backgroundColor: colors.background, color: colors.foreground, borderColor: colors.border }]} onSubmitEditing={() => input.trim() && !typing && send(input.trim())} />
        <Pressable onPress={() => input.trim() && !typing && send(input.trim())} disabled={!input.trim() || typing} style={[s.sendBtn, { backgroundColor: colors.primary, opacity: !input.trim() || typing ? 0.5 : 1 }]}>
          <Send size={20} color="#FFF" />
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1 }, f1: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16, paddingTop: 8, borderBottomWidth: 1 },
  coachAvLg: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#5B3DC8', alignItems: 'center', justifyContent: 'center' },
  t18b: { fontSize: 18, fontWeight: '700' },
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
