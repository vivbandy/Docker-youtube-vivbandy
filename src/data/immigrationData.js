/**
 * Immigration Pathway Data Model
 *
 * This structure is designed to be scalable for multiple countries and visa types.
 * Each pathway contains stages, decision points, wait times, and probabilities.
 */

export const countries = {
  india: {
    name: 'India',
    code: 'IN',
    retrogression: true, // Subject to visa bulletin retrogression
    backlogs: {
      EB2: 120, // months average
      EB3: 96,
    }
  },
  // Future: Add other countries
  // china: { ... },
  // mexico: { ... },
};

export const visaCategories = {
  F1: {
    name: 'F-1 Student Visa',
    type: 'non-immigrant',
    description: 'Academic student visa for full-time study at accredited institutions',
    averageDuration: 48, // months (4 years)
    canLeadToGreenCard: true,
  },
  STEM_OPT: {
    name: 'STEM OPT Extension',
    type: 'work-authorization',
    description: 'Optional Practical Training extension for STEM degree holders',
    averageDuration: 24, // months (additional 24 beyond regular 12-month OPT)
    requirement: 'Must have STEM degree',
    canLeadToGreenCard: true,
  },
  H1B: {
    name: 'H-1B Specialty Occupation',
    type: 'non-immigrant',
    description: 'Work visa for specialty occupations requiring bachelor\'s degree or higher',
    maxDuration: 72, // months (6 years, can be extended if I-140 approved)
    lotteryBased: true,
    canLeadToGreenCard: true,
  },
  I140: {
    name: 'I-140 Immigrant Petition',
    type: 'immigrant-petition',
    description: 'Immigrant petition for alien worker - establishes priority date',
    processingTime: 12, // months average for premium processing
    categories: ['EB-1', 'EB-2', 'EB-3'],
  },
  GREEN_CARD: {
    name: 'Lawful Permanent Resident',
    type: 'immigrant',
    description: 'Permanent residency in the United States',
    isGoal: true,
  }
};

/**
 * Immigration pathway for India nationals
 * This is a directed graph where each node represents a stage
 */
export const indiaPathway = {
  id: 'india-student-to-gc',
  name: 'India: Student to Green Card',
  startingPoint: 'intent',

  stages: {
    intent: {
      id: 'intent',
      title: 'Planning to Come to the US',
      description: 'You are in India, considering your options to come to the United States',
      type: 'decision',
      position: { x: 0, y: 0 }, // Board game position
      choices: [
        {
          label: 'Student (F-1 Visa)',
          next: 'f1_application',
          requirements: ['University admission', 'Financial proof', 'No immigrant intent']
        },
        {
          label: 'Work (H-1B Visa)',
          next: 'h1b_lottery',
          requirements: ['Job offer', 'Bachelor\'s degree', 'Sponsoring employer'],
          note: 'Direct H-1B is possible but rare without US degree'
        },
      ],
      realityCheck: {
        fact: 'Over 1 million Indian students have studied in the US, but only a fraction successfully transition to permanent residency.',
        source: 'Open Doors Report'
      }
    },

    f1_application: {
      id: 'f1_application',
      title: 'Applying for F-1 Visa',
      description: 'Preparing documents, taking TOEFL/GRE, applying to universities',
      type: 'wait',
      duration: { min: 6, max: 18, unit: 'months' }, // Time to get admission + visa
      position: { x: 1, y: 0 },
      costs: {
        application: 5000,
        sevis: 350,
        visa: 160,
        description: 'University applications, test fees, visa fees'
      },
      roadblocks: [
        {
          type: 'visa_denial',
          probability: 0.15, // 15% chance
          impact: 'restart',
          message: 'Visa denied under 214(b) - presumption of immigrant intent. You must reapply.'
        }
      ],
      onSuccess: 'f1_studies',
      realityCheck: {
        fact: 'In 2023, approximately 15% of F-1 visa applications from India were denied.',
        source: 'US State Department'
      }
    },

    f1_studies: {
      id: 'f1_studies',
      title: 'Studying in the US (F-1)',
      description: 'Completing your degree program while maintaining legal status',
      type: 'wait',
      duration: { min: 24, max: 60, unit: 'months' }, // 2-5 years depending on degree
      position: { x: 2, y: 0 },
      costs: {
        tuition: 200000, // $200k average for full program
        living: 60000,
        description: 'Tuition and living expenses'
      },
      requirements: [
        'Maintain full-time enrollment',
        'Keep valid F-1 status',
        'No unauthorized work'
      ],
      roadblocks: [
        {
          type: 'status_violation',
          probability: 0.05,
          impact: 'deportation',
          message: 'Status violation - you must leave the US and restart the entire process.'
        }
      ],
      next: 'graduation_decision',
      realityCheck: {
        fact: 'International students spend an average of $50,000-70,000 per year on tuition and living expenses.',
        source: 'NAFSA'
      }
    },

    graduation_decision: {
      id: 'graduation_decision',
      title: 'Graduated - What Next?',
      description: 'You have completed your degree. Time to decide your next step.',
      type: 'decision',
      position: { x: 3, y: 0 },
      choices: [
        {
          label: 'Apply for OPT (all degrees)',
          next: 'opt_period',
          requirements: ['Graduated', 'Apply within 60 days of completion']
        },
        {
          label: 'Apply for STEM OPT Extension (STEM only)',
          next: 'stem_opt',
          requirements: ['STEM degree', 'Employer E-Verify enrollment'],
          conditional: 'Must have STEM degree'
        },
        {
          label: 'Return to India',
          next: 'end_journey',
          isAbandonment: true
        }
      ]
    },

    opt_period: {
      id: 'opt_period',
      title: 'OPT Period (12 months)',
      description: 'Working on Optional Practical Training authorization',
      type: 'wait',
      duration: { min: 12, max: 12, unit: 'months' },
      position: { x: 4, y: -1 },
      requirements: ['Find job in field of study', 'Report to SEVP'],
      next: 'opt_to_h1b',
    },

    stem_opt: {
      id: 'stem_opt',
      title: 'STEM OPT Extension (24 months)',
      description: 'Extended work authorization for STEM degree holders',
      type: 'wait',
      duration: { min: 24, max: 24, unit: 'months' },
      position: { x: 4, y: 1 },
      requirements: ['STEM degree', 'Employer E-Verify', 'Proper I-983 training plan'],
      next: 'stem_to_h1b',
      realityCheck: {
        fact: 'STEM OPT gives you 3 chances at the H-1B lottery (versus 1 for regular OPT).',
        source: 'USCIS'
      }
    },

    opt_to_h1b: {
      id: 'opt_to_h1b',
      title: 'Applying for H-1B',
      description: 'Your employer is sponsoring you for H-1B. Time for the lottery.',
      type: 'lottery',
      position: { x: 5, y: -1 },
      next: 'h1b_lottery',
      attemptsAllowed: 1,
    },

    stem_to_h1b: {
      id: 'stem_to_h1b',
      title: 'Applying for H-1B (STEM)',
      description: 'Your employer is sponsoring you for H-1B. You have 3 chances with STEM OPT.',
      type: 'lottery',
      position: { x: 5, y: 1 },
      next: 'h1b_lottery',
      attemptsAllowed: 3,
    },

    h1b_lottery: {
      id: 'h1b_lottery',
      title: 'H-1B Lottery',
      description: 'Waiting for lottery results... 85,000 visas for ~400,000+ applicants',
      type: 'lottery',
      position: { x: 6, y: 0 },
      probability: {
        masters: 0.45, // ~45% for advanced degree
        bachelors: 0.25, // ~25% for bachelor's
      },
      onSuccess: 'h1b_approved',
      onFailure: 'h1b_lottery_failed',
      costs: {
        filing: 5000,
        legal: 3000,
        description: 'Employer typically pays, but counts as your "cost"'
      },
      realityCheck: {
        fact: 'In 2024, only ~26% of H-1B applicants were selected in the lottery. Indians comprised ~75% of all H-1B beneficiaries.',
        source: 'USCIS H-1B Statistics'
      }
    },

    h1b_lottery_failed: {
      id: 'h1b_lottery_failed',
      title: 'H-1B Lottery - Not Selected',
      description: 'You were not selected in the lottery this year.',
      type: 'decision',
      position: { x: 7, y: -2 },
      choices: [
        {
          label: 'Try again next year (if time remaining)',
          next: 'h1b_lottery',
          requirements: ['Valid status', 'Employer still willing to sponsor']
        },
        {
          label: 'Explore alternatives (L-1, O-1)',
          next: 'alternative_visas',
          note: 'Not implemented in MVP'
        },
        {
          label: 'Return to India',
          next: 'end_journey',
          isAbandonment: true
        }
      ]
    },

    h1b_approved: {
      id: 'h1b_approved',
      title: 'H-1B Approved!',
      description: 'Congratulations! Your H-1B petition was approved. You can now work for up to 6 years.',
      type: 'milestone',
      position: { x: 7, y: 0 },
      duration: { min: 3, max: 6, unit: 'months' }, // Processing time
      next: 'h1b_working',
      realityCheck: {
        fact: 'You just won a lottery with worse odds than getting into Harvard. But the journey is far from over.',
        source: 'Analysis'
      }
    },

    h1b_working: {
      id: 'h1b_working',
      title: 'Working on H-1B',
      description: 'You are working in the US on H-1B status. The clock is ticking on your 6-year limit.',
      type: 'wait',
      position: { x: 8, y: 0 },
      duration: { min: 12, max: 72, unit: 'months' }, // Can work 1-6 years
      requirements: ['Maintain employment', 'Same or similar role', 'Employer remains willing to sponsor'],
      roadblocks: [
        {
          type: 'job_loss',
          probability: 0.15, // 15% chance over 6 years
          impact: 'grace_period',
          message: 'You lost your job. You have 60 days to find a new H-1B sponsor or leave the US.',
          gracePeriod: 60
        },
        {
          type: 'employer_withdrawal',
          probability: 0.08,
          impact: 'restart',
          message: 'Your employer is no longer willing to sponsor your green card.'
        }
      ],
      next: 'green_card_decision',
    },

    green_card_decision: {
      id: 'green_card_decision',
      title: 'Ready for Green Card Process?',
      description: 'Your employer can start the green card (I-140) process. This will establish your priority date.',
      type: 'decision',
      position: { x: 9, y: 0 },
      choices: [
        {
          label: 'Start PERM Labor Certification',
          next: 'perm_process',
          requirements: ['Employer willing to sponsor', 'Job requirements met']
        },
        {
          label: 'Wait longer on H-1B',
          next: 'h1b_working',
          note: 'Risk running out of H-1B time'
        },
        {
          label: 'Give up and return to India',
          next: 'end_journey',
          isAbandonment: true
        }
      ]
    },

    perm_process: {
      id: 'perm_process',
      title: 'PERM Labor Certification',
      description: 'Employer must prove no qualified US workers available for your position',
      type: 'wait',
      duration: { min: 6, max: 18, unit: 'months' },
      position: { x: 10, y: 0 },
      costs: {
        legal: 8000,
        recruitment: 5000,
        description: 'Legal fees and recruitment costs'
      },
      roadblocks: [
        {
          type: 'audit',
          probability: 0.30, // 30% of PERM cases audited
          impact: 'delay',
          message: 'Your PERM application was audited. This adds 6-12 months.',
          delayMonths: 9
        },
        {
          type: 'qualified_us_worker',
          probability: 0.10,
          impact: 'denial',
          message: 'A qualified US worker applied. PERM denied. You must restart.'
        }
      ],
      onSuccess: 'i140_filing',
    },

    i140_filing: {
      id: 'i140_filing',
      title: 'Filing I-140 Petition',
      description: 'Your employer is filing the I-140 immigrant petition. Your priority date is established!',
      type: 'wait',
      duration: { min: 4, max: 12, unit: 'months' },
      position: { x: 11, y: 0 },
      costs: {
        filing: 700,
        premium: 2500, // Premium processing option
        legal: 5000,
        description: 'I-140 filing and legal fees'
      },
      onSuccess: 'priority_date_wait',
      realityCheck: {
        fact: 'Your priority date is now locked. For EB-2 India, you may wait 10-20 years for your number to become current.',
        source: 'Visa Bulletin historical data'
      }
    },

    priority_date_wait: {
      id: 'priority_date_wait',
      title: 'Waiting for Priority Date',
      description: 'Your I-140 is approved, but your priority date is not current. You are in the queue.',
      type: 'wait',
      duration: { min: 60, max: 240, unit: 'months' }, // 5-20 years for India EB-2/3
      position: { x: 12, y: 0 },
      requirements: ['Maintain H-1B or other valid status', 'Cannot change employers without porting'],
      roadblocks: [
        {
          type: 'retrogression',
          probability: 0.40,
          impact: 'delay',
          message: 'Visa bulletin retrogressed. Your wait time increased by 2 years.',
          delayMonths: 24
        },
        {
          type: 'job_loss_during_wait',
          probability: 0.25, // Over 10+ years, high probability
          impact: 'complicated',
          message: 'Job loss during I-140 wait. You need to port your priority date or risk losing it.',
        },
        {
          type: 'aging_out_children',
          probability: 0.15,
          impact: 'family_separation',
          message: 'Your child turned 21 and aged out. They cannot immigrate with you anymore.',
        }
      ],
      next: 'priority_date_current',
      realityCheck: {
        fact: 'As of 2024, EB-2 India priority dates are current for applications filed before 2012. That\'s a 12+ year wait.',
        source: 'USCIS Visa Bulletin'
      }
    },

    priority_date_current: {
      id: 'priority_date_current',
      title: 'Priority Date is Current!',
      description: 'After years of waiting, your priority date is finally current. You can file I-485.',
      type: 'milestone',
      position: { x: 13, y: 0 },
      next: 'i485_filing',
    },

    i485_filing: {
      id: 'i485_filing',
      title: 'Filing I-485 Adjustment of Status',
      description: 'Filing for adjustment of status to permanent resident',
      type: 'wait',
      duration: { min: 12, max: 36, unit: 'months' },
      position: { x: 14, y: 0 },
      costs: {
        filing: 1140,
        medical: 500,
        legal: 4000,
        description: 'I-485 application, medical exam, legal fees'
      },
      roadblocks: [
        {
          type: 'rfe',
          probability: 0.25,
          impact: 'delay',
          message: 'Request for Evidence (RFE) issued. Adds 3-6 months.',
          delayMonths: 4
        }
      ],
      onSuccess: 'green_card_approved',
    },

    green_card_approved: {
      id: 'green_card_approved',
      title: 'Green Card Approved!',
      description: 'Congratulations! You are now a Lawful Permanent Resident of the United States.',
      type: 'goal',
      position: { x: 15, y: 0 },
      isGoal: true,
    },

    end_journey: {
      id: 'end_journey',
      title: 'Journey Ended',
      description: 'Your immigration journey has ended.',
      type: 'end',
      position: { x: 15, y: -3 },
      isAbandonment: true,
    },

    alternative_visas: {
      id: 'alternative_visas',
      title: 'Alternative Visa Options',
      description: 'Placeholder for L-1, O-1, and other visa categories',
      type: 'placeholder',
      position: { x: 7, y: -3 },
      next: 'end_journey',
    }
  }
};

// Helper function to calculate total costs
export const calculateTotalCosts = (journeyPath) => {
  return journeyPath.reduce((total, stageId) => {
    const stage = indiaPathway.stages[stageId];
    if (stage?.costs) {
      return total + Object.values(stage.costs)
        .filter(v => typeof v === 'number')
        .reduce((sum, cost) => sum + cost, 0);
    }
    return total;
  }, 0);
};

// Helper function to calculate total time
export const calculateTotalTime = (journeyPath, delays = {}) => {
  return journeyPath.reduce((total, stageId) => {
    const stage = indiaPathway.stages[stageId];
    if (stage?.duration) {
      const avgDuration = (stage.duration.min + stage.duration.max) / 2;
      const delay = delays[stageId] || 0;
      return total + avgDuration + delay;
    }
    return total;
  }, 0);
};
