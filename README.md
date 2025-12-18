# ImmiViz - Interactive US Immigration Pathway Visualizer

An interactive web application that visualizes the complexity, challenges, and timelines of the US immigration journey. Built to educate and raise awareness about the legal pathway to permanent residency in the United States.

## 🎯 Project Vision

ImmiViz gamifies the US immigration experience to highlight:
- The multitude of steps and decisions required for legal immigration
- Long wait times and uncertainty (10-20+ years for some nationalities)
- Probabilistic roadblocks (lotteries, denials, delays)
- Financial costs and life impact (aging, family separation)
- The stark reality faced by millions seeking the American Dream

## 🚀 Features (MVP)

### Current Implementation
- ✅ **Interactive Journey Flow**: Board game-style visualization of immigration stages
- ✅ **Multiple Pathways**: F-1 Student → OPT → H-1B → Green Card for India nationals
- ✅ **Real-time Simulation**: Watch months and years tick by
- ✅ **Probabilistic Events**:
  - H-1B lottery with real odds (~26% selection rate)
  - Random roadblocks (visa denials, job loss, audits, retrogression)
  - STEM vs non-STEM differences
- ✅ **Reality Check Screens**: Educational facts displayed during wait periods
- ✅ **Contextual Sidebar**: Live tracking of age, time elapsed, costs, and events
- ✅ **Decision Points**: User choices that impact the journey
- ✅ **Data-Driven**: Based on real USCIS timelines and probabilities

### Upcoming Features
- 📊 Analytics Dashboard (aggregate data from all sessions)
- 🌍 Additional countries (China, Mexico, etc.)
- 🛂 More visa types (L-1, O-1, EB-1, family-based)
- 📱 Mobile responsive design
- 🔊 Accessibility improvements
- 📈 Data visualization of completion rates, abandonment points

## 🛠️ Tech Stack

- **Frontend**: React 18.3
- **Build Tool**: Vite 5.4
- **Styling**: Tailwind CSS 3.4
- **Animation**: Framer Motion 11.0
- **State Management**: Zustand 4.5
- **Language**: JavaScript (ES6+)

## 📁 Project Structure

```
immiviz/
├── src/
│   ├── components/
│   │   ├── BoardGame.jsx          # Visual board game display
│   │   ├── Sidebar.jsx            # Status and stats sidebar
│   │   └── StageInteraction.jsx   # Interactive stage handling
│   ├── data/
│   │   └── immigrationData.js     # Immigration pathway data model
│   ├── store/
│   │   └── journeyStore.js        # Zustand state management
│   ├── styles/
│   │   └── index.css              # Global styles
│   ├── App.jsx                    # Main app component
│   └── main.jsx                   # Entry point
├── public/
├── index.html
├── package.json
├── vite.config.js
└── tailwind.config.js
```

## 🏗️ Architecture Highlights

### Scalable Data Model
The immigration data is structured to easily add new countries and visa types:

```javascript
// countries, visaCategories, and pathways are separate
export const countries = { india: {...}, china: {...} };
export const visaCategories = { F1: {...}, H1B: {...} };
export const indiaPathway = { stages: {...} };
```

### Stage Types
- `decision`: User makes a choice
- `wait`: Time passes, costs accumulate, roadblocks possible
- `lottery`: Probabilistic outcome (e.g., H-1B lottery)
- `milestone`: Achievement unlocked
- `goal`: Journey completed successfully
- `end`: Journey terminated

### State Management
Zustand provides simple, performant state management:
- User profile (age, nationality, field)
- Journey progress (current stage, visited stages, path taken)
- Time tracking (months elapsed, current age)
- Events and roadblocks encountered
- Costs accumulated

## 🎮 How to Use

### For Users
1. Enter your age, field of study, and degree level
2. Start your journey from India as a prospective student
3. Make decisions at each stage
4. Experience wait times, lottery outcomes, and roadblocks
5. See if you successfully obtain a Green Card

### For Developers
See **Getting Started** below.

## 💻 Getting Started

### Prerequisites
- Node.js 18+ and npm (or yarn/pnpm)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd immiviz

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The app will be available at `http://localhost:5173`

## 📊 Data Sources

The timelines, probabilities, and costs are based on:

1. **USCIS Official Data**
   - [USCIS Processing Times](https://egov.uscis.gov/processing-times/)
   - [Visa Bulletin](https://travel.state.gov/content/travel/en/legal/visa-law0/visa-bulletin.html)
   - [H-1B Cap Season Reports](https://www.uscis.gov/working-in-the-united-states/temporary-workers/h-1b-specialty-occupations)

2. **US State Department**
   - Visa approval/denial rates
   - Country-specific backlogs

3. **Research Organizations**
   - [American Immigration Council](https://www.americanimmigrationcouncil.org/)
   - [Migration Policy Institute](https://www.migrationpolicy.org/)
   - [NAFSA](https://www.nafsa.org/)

4. **Community Data**
   - [VisaJourney Processing Times](https://www.visajourney.com/timeline/)
   - Immigration attorney reports

See `DATA_SOURCES.md` for detailed references.

## 🎨 Design Principles

1. **Empathetic but Matter-of-Fact**: Show reality without sensationalism
2. **Educational First**: Every interaction teaches about the process
3. **Non-Cluttered**: Clean UI that highlights complexity through experience, not visual chaos
4. **Procedural**: Users can't skip steps (just like real life)
5. **Data-Driven**: Numbers based on real-world statistics

## 🤝 Contributing

This is an educational project. Contributions welcome for:
- Additional country pathways
- More accurate data and statistics
- UI/UX improvements
- Accessibility enhancements
- Bug fixes

## 📝 Roadmap

### Phase 1 (MVP) ✅
- India: F-1 → H-1B → Green Card pathway
- Basic board game visualization
- Time progression and costs
- Reality Check screens

### Phase 2
- Analytics dashboard
- Multiple countries (China, Mexico, Philippines)
- Family-based immigration paths
- L-1, O-1 visa options

### Phase 3
- Mobile app
- Sharing journey results
- Policy change simulations
- Comparative analysis tools

## ⚖️ Legal Disclaimer

This is an educational tool and simulation. It is NOT legal advice. Immigration law is complex and changes frequently. Timelines, costs, and probabilities are approximations based on historical data. Consult with a qualified immigration attorney for your specific situation.

## 🔒 Privacy

- No personal data is collected
- All user inputs stay in the browser (local state only)
- Future analytics will be completely anonymous (no PII)

## 📄 License

[To be determined - suggest MIT or Creative Commons]

## 🙏 Acknowledgments

This project aims to give voice to the millions navigating the complex US immigration system, many of whom wait decades for their chance at permanent residency.

## 📬 Contact

[Add contact information or leave blank for now]

---

**Built with ❤️ to educate and advocate for immigration reform**
