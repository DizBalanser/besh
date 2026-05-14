import React from 'react';
import { View, Text, Pressable, StyleSheet, Modal } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import { Radius } from '../constants/theme';

interface Props {
  visible: boolean;
  level: number;
  title: string;
  emoji: string;
  avatarEmoji: string;
  onDismiss: () => void;
}

export default function LevelUpModal({ visible, level, title, emoji, avatarEmoji, onDismiss }: Props) {
  const { colors } = useTheme();
  if (!visible) return null;

  return (
    <Modal transparent animationType="fade" visible={visible} onRequestClose={onDismiss}>
      <Pressable style={s.overlay} onPress={onDismiss}>
        <View style={[s.card, { backgroundColor: colors.card }]}>
          <Text style={s.confetti}>🎉✨🎊</Text>
          <Text style={s.avatarBig}>{avatarEmoji}</Text>
          <Text style={[s.congrats, { color: colors.primary }]}>LEVEL UP!</Text>
          <View style={[s.levelBadge, { backgroundColor: colors.primary + '15' }]}>
            <Text style={[s.levelText, { color: colors.primary }]}>{emoji} Level {level}</Text>
          </View>
          <Text style={[s.titleText, { color: colors.foreground }]}>{title}</Text>
          <Text style={[s.subtitle, { color: colors.mutedForeground }]}>Keep going — every healthy action counts!</Text>
          <Pressable onPress={onDismiss} style={[s.btn, { backgroundColor: colors.primary }]}>
            <Text style={s.btnText}>Keep Going! 💪</Text>
          </Pressable>
        </View>
      </Pressable>
    </Modal>
  );
}

const s = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', alignItems: 'center', justifyContent: 'center', padding: 32 },
  card: { width: '100%', borderRadius: Radius.xl, padding: 32, alignItems: 'center' },
  confetti: { fontSize: 40, marginBottom: 8 },
  avatarBig: { fontSize: 64, marginBottom: 8 },
  congrats: { fontSize: 28, fontWeight: '800', letterSpacing: 2, marginBottom: 12 },
  levelBadge: { paddingHorizontal: 20, paddingVertical: 8, borderRadius: 999, marginBottom: 8 },
  levelText: { fontSize: 18, fontWeight: '700' },
  titleText: { fontSize: 22, fontWeight: '700', marginTop: 4 },
  subtitle: { fontSize: 14, textAlign: 'center', marginTop: 8, lineHeight: 20 },
  btn: { marginTop: 24, height: 52, borderRadius: Radius.lg, paddingHorizontal: 40, alignItems: 'center', justifyContent: 'center' },
  btnText: { color: '#FFF', fontSize: 17, fontWeight: '700' },
});
