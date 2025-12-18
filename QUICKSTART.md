# ImmiViz - Quick Start Guide

## What You Have

A fully functional **MVP** of the ImmiViz interactive immigration pathway visualizer! 🎉

## Project Status

✅ **Complete and Ready to Run**
- React app with Vite build system
- Board game-style visualization
- Interactive journey flow with real data
- Time progression system
- Reality Check screens
- Cost and age tracking
- H-1B lottery simulation
- Probabilistic roadblocks

## File Structure

```
immiviz/
├── src/
│   ├── components/
│   │   ├── BoardGame.jsx          ✅ Board game visualization
│   │   ├── Sidebar.jsx            ✅ Stats sidebar
│   │   └── StageInteraction.jsx   ✅ Interactive stages
│   ├── data/
│   │   └── immigrationData.js     ✅ Complete India pathway data
│   ├── store/
│   │   └── journeyStore.js        ✅ State management
│   ├── styles/
│   │   └── index.css              ✅ Tailwind styles
│   ├── App.jsx                    ✅ Main app
│   └── main.jsx                   ✅ Entry point
├── Configuration files             ✅ All set up
├── README.md                       ✅ Full documentation
└── DATA_SOURCES.md                 ✅ Data references
```

## How to Run

### Step 1: Install Dependencies

```bash
npm install
```

This will install:
- React 18.3
- Vite 5.4
- Tailwind CSS 3.4
- Framer Motion 11.0
- Zustand 4.5

### Step 2: Start Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Step 3: Try the Journey!

1. Enter your profile (age, STEM/non-STEM, degree level)
2. Click "Start Your Journey"
3. Make decisions at each stage
4. Watch time progress and costs accumulate
5. Experience the lottery and roadblocks
6. See if you reach the Green Card!

## Key Features to Test

### 1. Onboarding Flow
- Age selection
- STEM vs non-STEM (affects OPT duration and lottery attempts)
- Master's vs Bachelor's (affects H-1B lottery odds)

### 2. Board Game View
- Color-coded stages (decision, wait, lottery, milestone)
- Visual path progression
- Collapsible view

### 3. Interactive Stages

**Decision Points:**
- Intent to come to US
- F-1 vs direct H-1B
- OPT vs STEM OPT
- Continue or abandon

**Wait Periods:**
- F-1 application (6-18 months)
- F-1 studies (2-5 years)
- H-1B working (up to 6 years)
- I-140 wait (5-20 years for India!)

**Lottery:**
- H-1B lottery with real odds
- Different probabilities for Master's vs Bachelor's
- Animated lottery experience

**Roadblocks:**
- Visa denials (15% chance)
- Job loss during H-1B
- PERM audits
- Visa retrogression
- More!

### 4. Sidebar Tracking
- Current age (watch it increase!)
- Time elapsed (months → years)
- Total costs (can exceed $300k+)
- Recent events log
- Journey progress bar

### 5. Reality Check Screens
- Facts appear during stages
- Real statistics from USCIS, State Dept
- Educational and impactful

## What Works Right Now

✅ Complete F-1 → H-1B → Green Card pathway for India
✅ All probabilistic events (lottery, roadblocks)
✅ Time progression with contextual pacing
✅ Cost accumulation
✅ Age tracking
✅ Multiple decision points
✅ Success and failure paths
✅ Journey completion/abandonment
✅ Restart functionality

## Known Limitations (By Design for MVP)

- Only India pathway implemented
- Only student → work → GC path (no family-based, L-1, O-1)
- No analytics dashboard yet (Phase 2)
- Board game layout is simplified (not fully graph-based yet)
- No mobile responsive design yet
- No data persistence (resets on refresh)

## Next Steps for Development

### Immediate Improvements
1. **Visual Polish:**
   - Improve board game layout (true graph visualization)
   - Add more animations
   - Better mobile responsiveness

2. **Data Enhancement:**
   - Validate all statistics with immigration attorneys
   - Add more reality check facts
   - Fine-tune probabilities

3. **User Experience:**
   - Add sound effects (optional)
   - Improve accessibility (ARIA labels, keyboard nav)
   - Add tutorial/walkthrough

### Phase 2 Features
1. **Analytics Dashboard:**
   - Track aggregate data (anonymous)
   - Show completion rates
   - Display average times by country
   - Abandonment points visualization

2. **More Pathways:**
   - China EB-2/EB-3
   - Mexico pathways
   - Direct H-1B (without F-1)
   - L-1 transfer path
   - O-1 extraordinary ability

3. **More Visa Types:**
   - Family-based immigration
   - EB-1 (priority workers)
   - Asylum process
   - Diversity lottery

## Testing Scenarios

Try these to see different outcomes:

1. **Successful Journey (STEM Master's):**
   - Choose STEM field
   - Choose Master's degree
   - Select F-1 path
   - Choose STEM OPT
   - Win H-1B lottery (may take multiple tries)
   - Navigate to Green Card

2. **Failed Lottery (Non-STEM Bachelor's):**
   - Choose Non-STEM
   - Choose Bachelor's
   - Select F-1 path
   - Only 1 lottery attempt with ~25% odds
   - Likely to fail and abandon

3. **Roadblock Scenarios:**
   - Keep restarting to hit different roadblocks:
     - F-1 visa denial
     - H-1B lottery failure
     - Job loss during H-1B
     - PERM audit delays
     - Priority date retrogression

## Architecture Notes

### Adding a New Country

1. Add to `countries` object in `immigrationData.js`
2. Create new pathway (e.g., `chinaPathway`)
3. Define stages with country-specific timelines
4. Update App.jsx to allow country selection

### Adding a New Visa Type

1. Add to `visaCategories` in `immigrationData.js`
2. Add new stages to relevant pathway
3. Create connections between stages
4. Test the full flow

### Scalability

The data model is designed to be modular:
- Countries are separate from pathways
- Visa categories are reusable
- Stages are self-contained with all metadata
- Easy to extend without breaking existing code

## Build for Production

```bash
npm run build
```

Outputs to `dist/` directory. Deploy to:
- Vercel (recommended for Vite apps)
- Netlify
- GitHub Pages
- Any static hosting

## Environment Variables

None needed for MVP! Everything runs client-side.

For Phase 2 analytics, you'll need:
- Firebase/Supabase config for anonymous data collection

## Troubleshooting

**Port 5173 already in use:**
```bash
# Kill the process
lsof -ti:5173 | xargs kill -9
# Or specify different port
npm run dev -- --port 3000
```

**Module not found errors:**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Performance

The app should be very fast:
- Minimal dependencies
- Efficient state management (Zustand)
- Optimized animations (Framer Motion)
- No API calls (all data is local)

Expected bundle size: ~200-300KB gzipped

## Browser Support

Tested on:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

Requires modern browser with ES6+ support.

## Questions?

Check:
1. README.md for full documentation
2. DATA_SOURCES.md for data references
3. Code comments in each file
4. Immigration data structure in `immigrationData.js`

## Have Fun!

This is a powerful educational tool. Share it widely to help people understand the immigration journey. 🌍

---

**You just built something meaningful!** 🎉
