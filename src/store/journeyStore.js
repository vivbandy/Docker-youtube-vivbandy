import { create } from 'zustand';
import { indiaPathway } from '../data/immigrationData';

/**
 * Global state management for the immigration journey
 * Using Zustand for simplicity and performance
 */

const useJourneyStore = create((set, get) => ({
  // User profile
  userProfile: {
    nationality: 'india',
    age: 22,
    fieldOfStudy: 'STEM', // or 'NON_STEM'
    degreeLevel: 'masters', // or 'bachelors'
  },

  // Journey state
  currentStage: 'intent',
  visitedStages: [],
  journeyPath: ['intent'], // Track the actual path taken

  // Time tracking
  timeElapsed: 0, // in months
  startingAge: 22,
  currentAge: 22,

  // Events and roadblocks encountered
  eventsEncountered: [],
  delays: {}, // { stageId: delayMonths }

  // Costs accumulated
  totalCosts: 0,

  // Lottery attempts
  lotteryAttempts: {
    h1b: 0,
    maxAttempts: 1, // Updated based on STEM vs non-STEM
  },

  // Journey status
  journeyStatus: 'in_progress', // 'in_progress', 'completed', 'abandoned'
  journeyEndReason: null,

  // Actions
  setUserProfile: (profile) => set({
    userProfile: { ...get().userProfile, ...profile },
    startingAge: profile.age || get().startingAge,
    currentAge: profile.age || get().currentAge,
  }),

  moveToStage: (stageId) => {
    const currentState = get();
    const stage = indiaPathway.stages[stageId];

    if (!stage) {
      console.error(`Stage ${stageId} not found`);
      return;
    }

    // Add to visited stages if not already there
    const visitedStages = currentState.visitedStages.includes(stageId)
      ? currentState.visitedStages
      : [...currentState.visitedStages, stageId];

    // Add to journey path
    const journeyPath = [...currentState.journeyPath, stageId];

    set({
      currentStage: stageId,
      visitedStages,
      journeyPath,
    });

    // Check if this is a goal or end stage
    if (stage.isGoal) {
      set({ journeyStatus: 'completed', journeyEndReason: 'success' });
    } else if (stage.isAbandonment) {
      set({ journeyStatus: 'abandoned', journeyEndReason: 'user_choice' });
    }
  },

  addTimeElapsed: (months) => {
    const currentState = get();
    const newTimeElapsed = currentState.timeElapsed + months;
    const newAge = currentState.startingAge + Math.floor(newTimeElapsed / 12);

    set({
      timeElapsed: newTimeElapsed,
      currentAge: newAge,
    });
  },

  addEvent: (event) => {
    set({
      eventsEncountered: [...get().eventsEncountered, {
        ...event,
        timestamp: get().timeElapsed,
      }]
    });
  },

  addDelay: (stageId, months) => {
    set({
      delays: {
        ...get().delays,
        [stageId]: (get().delays[stageId] || 0) + months
      }
    });
  },

  addCost: (amount) => {
    set({
      totalCosts: get().totalCosts + amount
    });
  },

  incrementLotteryAttempt: () => {
    set({
      lotteryAttempts: {
        ...get().lotteryAttempts,
        h1b: get().lotteryAttempts.h1b + 1
      }
    });
  },

  setMaxLotteryAttempts: (attempts) => {
    set({
      lotteryAttempts: {
        ...get().lotteryAttempts,
        maxAttempts: attempts
      }
    });
  },

  resetJourney: () => {
    const profile = get().userProfile;
    set({
      currentStage: 'intent',
      visitedStages: [],
      journeyPath: ['intent'],
      timeElapsed: 0,
      startingAge: profile.age,
      currentAge: profile.age,
      eventsEncountered: [],
      delays: {},
      totalCosts: 0,
      lotteryAttempts: { h1b: 0, maxAttempts: 1 },
      journeyStatus: 'in_progress',
      journeyEndReason: null,
    });
  },

  // Get current stage data
  getCurrentStageData: () => {
    return indiaPathway.stages[get().currentStage];
  },
}));

export default useJourneyStore;
