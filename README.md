# Besh 🩺

**Diabetes Care Reimagined — Turn Lonely Checklists into a Game Worth Winning**

Besh is an AI-powered accountability companion for people with diabetes. Instead of just tracking data, the app actively engages users every day — reminding, motivating, and guiding them through small, consistent actions.

## ✨ Features

### 🎮 Gamified Missions (Like Duolingo)
- Daily streaks, XP points, and level-ups for healthy actions
- Themed missions: "Conquer Sugar Week", "Morning Warrior", "Med Master"
- 10 progression levels from Rookie to Besh Master
- Miss a day? Your companion gets sick. Win a week? Earn real rewards

### 👥 Social Accountability (Like Strava)
- Health Squads of 5-10 people with shared weekly goals
- Activity feed with likes and cheers
- Weekly challenges with leaderboards
- Family Mode — share weekly summaries, not raw data

### 🤖 AI Health Coach
- Personalized guidance powered by Google Gemini AI
- Culturally aware (Ramadan fasting, local food suggestions)
- Proactive behavioral nudges based on your patterns
- Real-time tips, not generic reminders

### 🐾 Companion System
- Pick your health companion: Sunny, Luna, Rex, or Mochi
- 5 emotional states that react to your streaks and actions
- Dynamic greetings based on time of day and progress

### 🎁 Rewards Store
- Earn XP for every healthy action
- Redeem for real perks: lab tests, pharmacy discounts, clinic credits

## 📱 Screenshots

The app includes 6 main screens:
- **Home** — Daily missions, avatar companion, AI coach card
- **Progress** — Adherence tracking, glucose charts, weekly insights
- **Quick Log** — Log glucose, medication, meals, and activity
- **Community** — Squad, feed, leaderboard, challenges
- **AI Coach** — Chat with your personal health coach
- **Settings** — Profile, dark mode, companion, rewards

## 🛠️ Tech Stack

- **Framework**: React Native (Expo SDK 54)
- **Language**: TypeScript
- **Navigation**: React Navigation (Bottom Tabs)
- **Styling**: StyleSheet.create() with centralized design system
- **Storage**: AsyncStorage for data persistence
- **AI**: Google Gemini API integration
- **Icons**: Lucide React Native
- **Charts**: React Native SVG

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Expo Go app on your phone (for testing)

### Installation

```bash
# Clone the repository
git clone https://github.com/DizBalanser/besh.git
cd besh

# Install dependencies
npm install

# Start the dev server
npx expo start
```

Scan the QR code with **Expo Go** on your Android phone to run the app.

### Build APK

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Build APK (cloud build)
eas build --platform android --profile preview
```

## 📁 Project Structure

```
├── App.tsx                          # Root entry point
├── app.json                         # Expo configuration
├── eas.json                         # Build profiles
└── src/
    ├── constants/
    │   ├── theme.ts                 # Design system (colors, typography, spacing)
    │   ├── avatars.ts               # Companion characters & state logic
    │   ├── levels.ts                # XP → Level progression system
    │   └── missions.ts             # Themed missions & rewards catalog
    ├── contexts/
    │   ├── ThemeContext.tsx          # Dark/light mode with persistence
    │   ├── UserContext.tsx           # User profile & onboarding state
    │   └── DataContext.tsx           # Central data store (logs, XP, streaks)
    ├── components/ui/
    │   ├── Card.tsx                  # Card, CardContent, CardHeader
    │   ├── Button.tsx               # Multi-variant button
    │   ├── Avatar.tsx               # Initials-based avatar
    │   ├── ProgressBar.tsx          # Progress indicator
    │   └── SegmentedControl.tsx     # Tab toggle
    ├── navigation/
    │   └── AppNavigator.tsx         # Bottom tab navigator
    └── screens/
        ├── OnboardingScreen.tsx     # Welcome → Name → Goal → Avatar → Ready
        ├── HomeScreen.tsx           # Daily missions, companion, coach card
        ├── ProgressScreen.tsx       # Adherence, glucose chart, insights
        ├── LoggingScreen.tsx        # Quick-log for glucose, meds, meals, activity
        ├── SocialScreen.tsx         # Squad, feed, leaderboard, family mode
        ├── CoachScreen.tsx          # AI chat with Gemini integration
        ├── RewardsScreen.tsx        # XP rewards store
        └── SettingsScreen.tsx       # Profile, theme, companion, settings
```

## 🎯 The Problem We Solve

> 537M adults worldwide have diabetes. 50% don't follow their treatment plan within the first year. The gap isn't medical — it's human.

Patients face a lonely, clinical, joyless daily routine with zero emotional support. Besh turns diabetes management from a passive tracking experience into an active, human-centered journey that drives real behavior change.

## 👥 Team

- **Zhanel** — Product & Research
- **Aizhan** — Strategy & Business
- **Sanat** — Engineering & Development

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.
