# SmartChess

A futuristic, AI-powered chess platform with gamification, real-time gameplay, and adaptive learning features.

## Features

### 🎮 Play
- **Quick Play**: Bullet, Blitz, Rapid, and Classical time controls
- **AI Opponents**: Multiple difficulty levels with adaptive AI
- **Custom Games**: Create private matches with friends
- **Spectate Mode**: Watch live games from top players
- **Real-time Chat**: Communicate during matches

### 📚 Learn
- **AI Tutor**: Personalized chess coaching powered by AI
- **Daily Puzzles**: Solve tactical puzzles and earn XP
- **Interactive Tutorials**: Learn openings, tactics, endgames, and speed chess
- **Post-Game Analysis**: AI-powered move analysis with accuracy tracking
- **Learning Paths**: Structured progression through chess concepts
- **Skill Tracking**: Monitor progress across tactics, openings, strategy, and endgames

### 🏆 Compete
- **Tournaments**: Join live tournaments with prize pools
- **Leaderboards**: Global and friends rankings
- **Challenges**: Accept and create player challenges
- **Rating System**: Track your competitive rating

### 🎁 Rewards
- **Coins & Cash**: Earn rewards through gameplay and achievements
- **Shop**: Purchase themes, avatars, effects, and boosts
- **Daily Missions**: Complete tasks for bonus rewards
- **Achievement System**: Unlock badges and titles

### 🎯 Gamification
- **XP System**: Gain experience points from games and puzzles
- **Level Progression**: Advance through 100+ levels
- **Achievements**: Unlock special badges and titles
- **Streaks**: Maintain daily play streaks for bonuses

### 🛡️ Anti-Cheat
- **AI Detection**: Monitor for suspicious move patterns
- **Behavior Analysis**: Track unusual gameplay indicators
- **Admin Dashboard**: Review and manage cheat reports

### 👤 Profile & Dashboard
- **Player Stats**: Win rate, rating, games played, streaks
- **Match History**: Review past games with detailed stats
- **Customization**: Personalize themes, avatars, and board styles
- **Progress Tracking**: Visualize rating and skill improvements

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **3D Graphics**: Three.js
- **Charts**: Recharts
- **UI Components**: Radix UI + shadcn/ui
- **Fonts**: Geist Sans & Geist Mono
- **Analytics**: Vercel Analytics

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
\`\`\`bash
git clone <your-repo-url>
cd smartchess
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
# or
yarn install
# or
pnpm install
\`\`\`

3. Run the development server:
\`\`\`bash
npm run dev
# or
yarn dev
# or
pnpm dev
\`\`\`

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

\`\`\`bash
npm run build
npm start
\`\`\`

## Project Structure

\`\`\`
smartchess/
├── app/                      # Next.js app directory
│   ├── page.tsx             # Homepage with 3D chessboard
│   ├── login/               # Authentication pages
│   ├── register/
│   ├── profile-setup/
│   ├── dashboard/           # Player dashboard
│   ├── profile/             # User profile
│   ├── play/                # Chess gameplay
│   ├── learn/               # Learning section
│   ├── compete/             # Tournaments & leaderboards
│   ├── rewards/             # Rewards shop
│   ├── ai-tutor/            # AI coaching
│   └── admin/               # Admin dashboard
├── components/              # React components
│   ├── ui/                  # shadcn/ui components
│   ├── auth/                # Authentication components
│   ├── dashboard/           # Dashboard components
│   ├── play/                # Game components
│   ├── learn/               # Learning components
│   ├── compete/             # Competition components
│   ├── rewards/             # Rewards components
│   ├── ai-tutor/            # AI tutor components
│   └── admin/               # Admin components
├── lib/                     # Utility functions
├── hooks/                   # Custom React hooks
└── public/                  # Static assets
\`\`\`

## Features Roadmap

- [ ] Real-time multiplayer with WebSockets
- [ ] Chess engine integration (Stockfish)
- [ ] Video chat during games
- [ ] Mobile app (React Native)
- [ ] Tournament bracket system
- [ ] Team matches
- [ ] Puzzle rush mode
- [ ] Opening explorer
- [ ] Game database with millions of games
- [ ] Streaming integration

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.

## Acknowledgments

- Chess piece designs and board graphics
- Three.js community for 3D rendering examples
- shadcn/ui for beautiful UI components
- Vercel for hosting and deployment
