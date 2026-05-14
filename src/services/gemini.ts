// Gemini AI Service for Besh Coach
const API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-lite:generateContent';

export interface HealthContext {
  userName: string;
  streak: number;
  adherence: number;
  avgGlucose: number;
  recentGlucose: { value: number; timing: string; date: string }[];
  totalXP: number;
  level: string;
  companionName: string;
}

const SYSTEM_PROMPT = (ctx: HealthContext) => `You are Besh, a friendly, encouraging AI health coach for people with diabetes. You speak in a warm, supportive tone — like a caring friend, not a doctor.

USER PROFILE:
- Name: ${ctx.userName}
- Current streak: ${ctx.streak} days
- Weekly adherence: ${ctx.adherence}%
- Average glucose (7-day): ${ctx.avgGlucose || 'No data yet'} mg/dL
- Recent glucose readings: ${ctx.recentGlucose.length > 0 ? ctx.recentGlucose.map(r => `${r.value} mg/dL (${r.timing}, ${r.date})`).join(', ') : 'None yet'}
- XP: ${ctx.totalXP}, Level: ${ctx.level}
- Companion: ${ctx.companionName}

RULES:
- Be encouraging and celebrate progress, no matter how small
- Give practical, actionable tips (not generic advice)
- Be culturally sensitive — user may be fasting (Ramadan), eating local cuisine, etc.
- Reference their actual data when relevant ("Your glucose has been trending...")
- Keep responses concise (2-4 short paragraphs max)
- Use emojis sparingly but warmly
- Never diagnose or prescribe — suggest they consult their doctor for medical decisions
- If they share concerning readings (>200 or <70 mg/dL), gently suggest contacting their healthcare provider`;

interface GeminiMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
}

export async function chatWithGemini(
  apiKey: string,
  userMessage: string,
  history: GeminiMessage[],
  context: HealthContext
): Promise<string> {
  try {
    const contents: GeminiMessage[] = [
      { role: 'user', parts: [{ text: SYSTEM_PROMPT(context) }] },
      { role: 'model', parts: [{ text: `Hi ${context.userName}! I'm your Besh health coach. I'm here to help you stay on track. What can I help you with today? 😊` }] },
      ...history,
      { role: 'user', parts: [{ text: userMessage }] },
    ];

    const response = await fetch(`${API_URL}?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents,
        generationConfig: {
          temperature: 0.8,
          topP: 0.95,
          maxOutputTokens: 512,
        },
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      console.warn('Gemini API error:', err);
      return getFallbackResponse(userMessage, context);
    }

    const data = await response.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    return text || getFallbackResponse(userMessage, context);
  } catch (error) {
    console.warn('Gemini fetch error:', error);
    return getFallbackResponse(userMessage, context);
  }
}

// Smart fallback when API is unavailable
function getFallbackResponse(message: string, ctx: HealthContext): string {
  const msg = message.toLowerCase();

  if (msg.includes('glucose') || msg.includes('sugar') || msg.includes('high') || msg.includes('reading')) {
    if (ctx.avgGlucose > 140) return `Looking at your recent readings, your average is ${ctx.avgGlucose} mg/dL — a bit elevated. Here are some tips:\n\n• Try a 10-15 min walk after meals\n• Pair carbs with protein and fiber\n• Stay hydrated throughout the day\n\nSmall changes add up! You've got this 💪`;
    if (ctx.avgGlucose > 0) return `Your average glucose is ${ctx.avgGlucose} mg/dL — that's looking ${ctx.avgGlucose < 120 ? 'great' : 'okay'}! Keep logging consistently so we can spot trends early. ${ctx.streak > 3 ? `Your ${ctx.streak}-day streak is amazing!` : 'Let\'s build that streak!'} 📊`;
    return `I don't have enough glucose data yet to give personalized advice. Start by logging a few readings — fasting in the morning and 2 hours after meals are the most useful! 🩺`;
  }

  if (msg.includes('sleep') || msg.includes('tired')) return `Quality sleep is crucial for glucose management, ${ctx.userName}:\n\n🌙 Consistent bedtime each night\n🍽️ No heavy meals 2-3h before bed\n📱 Limit screen time before sleeping\n🌡️ Keep your bedroom cool and dark\n\nBetter sleep = better glucose control!`;

  if (msg.includes('snack') || msg.includes('food') || msg.includes('eat') || msg.includes('meal')) return `Great diabetes-friendly snack options:\n\n🥜 Almonds or walnuts (healthy fats)\n🧀 Cheese with apple slices\n🥒 Veggies with hummus\n🫐 Greek yogurt with berries\n🥚 Hard-boiled eggs\n\nThe key is pairing carbs with protein or fat to slow glucose spikes!`;

  if (msg.includes('motivat') || msg.includes('hard') || msg.includes('struggle') || msg.includes('give up')) return `${ctx.userName}, I see you. Managing diabetes every single day is genuinely hard — and you're doing it.\n\n${ctx.streak > 0 ? `✨ ${ctx.streak}-day streak — that's real dedication!` : 'Every day is a fresh start.'}\n${ctx.totalXP > 0 ? `💪 ${ctx.totalXP} XP earned through consistent action` : ''}\n\nYou don't need to be perfect. You just need to keep showing up. And ${ctx.companionName} is right here with you! 🐾`;

  if (msg.includes('ramadan') || msg.includes('fast')) return `Fasting during Ramadan with diabetes needs extra care:\n\n🌅 Suhoor: Choose slow-release carbs (oats, whole grain)\n🥤 Stay hydrated during non-fasting hours\n📊 Monitor glucose more often\n💊 Talk to your doctor about medication timing\n🍽️ Break fast gradually — dates + water first\n\nBesh will adapt your mission schedule for fasting days! 🌙`;

  if (msg.includes('exercise') || msg.includes('walk') || msg.includes('active')) return `Movement is one of the best tools for glucose management!\n\n🚶 10-min walk after meals lowers post-meal spikes\n💪 Even light activity counts\n🏠 No gym needed — walking, stretching, dancing all work\n\n${ctx.streak > 5 ? `With your ${ctx.streak}-day streak, you clearly know consistency!` : 'Start small — even 5 minutes helps!'} Try to add a short walk after your next meal 🎯`;

  return `That's a great question, ${ctx.userName}! While I think about the best advice for you, here's what I know:\n\n${ctx.streak > 0 ? `📈 You're on a ${ctx.streak}-day streak — keep it going!` : '🌱 Let\'s start building good habits today!'}\n${ctx.adherence > 0 ? `💊 ${ctx.adherence}% weekly adherence` : ''}\n\nRemember: every small healthy choice compounds over time. ${ctx.companionName} believes in you! 🐾`;
}
