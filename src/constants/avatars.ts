// Avatar characters — emoji-based companion system
export interface AvatarCharacter {
  id: string;
  name: string;
  emoji: { happy: string; tired: string; sick: string; celebrating: string; poweredUp: string };
  color: string;
  personality: string;
}

export const AVATARS: AvatarCharacter[] = [
  {
    id: 'sunny',
    name: 'Sunny',
    emoji: { happy: '😊', tired: '😴', sick: '🤒', celebrating: '🥳', poweredUp: '💪' },
    color: '#F59E0B',
    personality: 'Cheerful and energetic. Always finds the bright side!',
  },
  {
    id: 'luna',
    name: 'Luna',
    emoji: { happy: '🌙', tired: '😪', sick: '🌧️', celebrating: '✨', poweredUp: '⭐' },
    color: '#7C5CE7',
    personality: 'Calm and wise. Guides you with gentle wisdom.',
  },
  {
    id: 'rex',
    name: 'Rex',
    emoji: { happy: '🦊', tired: '😮‍💨', sick: '🤕', celebrating: '🎉', poweredUp: '🔥' },
    color: '#E8842E',
    personality: 'Bold and adventurous. Turns every task into a quest!',
  },
  {
    id: 'mochi',
    name: 'Mochi',
    emoji: { happy: '🐼', tired: '😿', sick: '🤧', celebrating: '🎊', poweredUp: '🚀' },
    color: '#10B981',
    personality: 'Gentle and supportive. Your best health buddy.',
  },
];

export function getAvatarState(streak: number, tasksCompletedToday: number, totalTasksToday: number): keyof AvatarCharacter['emoji'] {
  if (tasksCompletedToday === totalTasksToday && totalTasksToday > 0) return 'celebrating';
  if (streak >= 7) return 'poweredUp';
  if (streak === 0) return 'sick';
  if (streak === 1) return 'tired';
  return 'happy';
}

export function getAvatarGreeting(name: string, avatarName: string, streak: number, hour: number): string {
  if (hour < 12) {
    if (streak >= 7) return `Good morning, ${name}! ${avatarName} is fired up — ${streak} days strong! 🔥`;
    if (streak >= 3) return `Morning, ${name}! ${avatarName} is excited to keep the streak going!`;
    if (streak === 0) return `Hey ${name}, ${avatarName} missed you yesterday. Let's start fresh today!`;
    return `Good morning, ${name}! ${avatarName} is ready for today's missions!`;
  } else if (hour < 18) {
    if (streak >= 7) return `Keep it up, ${name}! ${avatarName} is proud of your ${streak}-day streak!`;
    return `Hey ${name}! ${avatarName} is cheering you on this afternoon!`;
  } else {
    if (streak >= 3) return `Evening, ${name}! Almost done for today — ${avatarName} believes in you!`;
    return `Evening, ${name}! Time to wrap up today's missions with ${avatarName}!`;
  }
}
