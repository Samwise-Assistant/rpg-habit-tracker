# 🎮 RPG Habit Tracker

A gamified habit tracking dashboard with RPG mechanics. Level up your character by completing daily habits!

## ✨ Features

### 🧙 Character System
- **4 Stats**: Strength (STR), Intelligence (INT), Dexterity (DEX), Constitution (CON)
- **4 Classes**: Warrior, Scholar, Rogue, Guardian
- **Level & XP**: Gain XP from habits, level up to increase stats
- **Streak Tracking**: Build streaks for bonus rewards

### 🎯 Habit Quests
- Daily habits with XP rewards
- Stat-specific rewards (Exercise → STR, Reading → INT)
- Visual progress tracking
- One-click completion

### 🏆 Achievements
- Unlock badges for milestones
- Track your progress
- Visual reward system

### 🎨 Design
- Dark fantasy RPG theme
- Neon accents (purple, gold, green)
- Responsive layout (mobile + desktop)
- Smooth animations

## 🚀 Getting Started

### Development
```bash
npm install
npm run dev
```

### Build for Production
```bash
npm run build
```

The `dist/` folder will contain the static files ready for deployment.

## 📦 Deployment Options

### 1. GitHub Pages (Free)
```bash
# Build first
npm run build

# Deploy to gh-pages branch
npm install -g gh-pages
gh-pages -d dist
```

### 2. Netlify (Free)
- Connect GitHub repo
- Build command: `npm run build`
- Publish directory: `dist`

### 3. Vercel (Free)
- Connect GitHub repo
- Framework: Vite
- Build: `npm run build`
- Output: `dist`

### 4. Self-Hosted
Upload the `dist/` folder contents to any static web server.

## 🎮 How It Works

### Habit → Stats Mapping (Default)
| Habit | XP | Stat |
|-------|-----|------|
| Exercise 30min | 20 | STR 💪 |
| Read 10 pages | 15 | INT 🧠 |
| Drink 2L water | 10 | CON ❤️ |
| Meditate 10min | 15 | DEX ⚡ |
| Learn something new | 25 | INT 🧠 |

### Character Classes
- **Warrior** (STR bonus): Focus on physical training
- **Scholar** (INT bonus): Focus on learning
- **Rogue** (DEX bonus): Focus on agility/adaptability
- **Guardian** (CON bonus): Focus on health/wellness

### Leveling System
- Level 1: 100 XP needed
- Each level: +20% XP required
- Gain +1 to all stats every 5 levels

## 🗂️ Data Storage

All data is saved to `localStorage`:
- Character progress (level, XP, stats)
- Habits and completion status
- Streak count
- Achievements

## 🛠️ Tech Stack

- **React 19** — UI framework
- **Vite** — Build tool
- **Lucide React** — Icons
- **CSS3** — Styling with CSS variables
- **localStorage** — Data persistence

## 📱 Screenshots

### Desktop View
```
┌─────────────────┬─────────────────┬─────────────────┐
│   🧙 CHARACTER  │   🎯 QUESTS     │   🏆 BADGES     │
│   Lv.5 Warrior  │   [habits...]   │   [achievements]│
│   XP: 340/500   │                 │                 │
└─────────────────┴─────────────────┴─────────────────┘
```

### Mobile View
Responsive grid adapts to single column on small screens.

## 🔮 Future Features

- [ ] Connect to focus-cli backend API
- [ ] Custom habit creation
- [ ] Character customization (avatar, name)
- [ ] Weekly/monthly reports
- [ ] Sound effects & music
- [ ] Social features (share achievements)
- [ ] PWA support (install as app)

## 📝 License

MIT
