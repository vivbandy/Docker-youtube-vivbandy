import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useJourneyStore from '../store/journeyStore';
import { indiaPathway } from '../data/immigrationData';

/**
 * Interactive component for handling stage interactions
 * Manages decisions, wait times, lotteries, and roadblocks
 */

const StageInteraction = () => {
  const {
    currentStage,
    moveToStage,
    addTimeElapsed,
    addCost,
    addEvent,
    addDelay,
    incrementLotteryAttempt,
    setMaxLotteryAttempts,
    userProfile,
    lotteryAttempts,
  } = useJourneyStore();

  const [isProcessing, setIsProcessing] = useState(false);
  const [showRealityCheck, setShowRealityCheck] = useState(false);
  const [timeProgress, setTimeProgress] = useState(0);

  const currentStageData = indiaPathway.stages[currentStage];

  // Show reality check after certain actions
  useEffect(() => {
    if (currentStageData?.realityCheck) {
      const timer = setTimeout(() => {
        setShowRealityCheck(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [currentStage]);

  // Handle decision choice
  const handleChoice = (choice) => {
    if (choice.next) {
      // Check if STEM requirement
      if (choice.conditional && userProfile.fieldOfStudy !== 'STEM') {
        addEvent({
          type: 'warning',
          message: 'This option requires a STEM degree. Choosing alternative path.',
        });
        return;
      }

      // Set max lottery attempts based on path
      if (choice.next === 'stem_to_h1b') {
        setMaxLotteryAttempts(3);
      }

      moveToStage(choice.next);
      setShowRealityCheck(false);
    }

    if (choice.isAbandonment) {
      addEvent({
        type: 'failure',
        message: 'You abandoned the immigration process and returned home.',
      });
    }
  };

  // Handle wait period with time progression
  const handleWaitPeriod = async () => {
    setIsProcessing(true);
    const duration = currentStageData.duration;
    const avgDuration = (duration.min + duration.max) / 2;

    // Add costs if any
    if (currentStageData.costs) {
      const totalCost = Object.values(currentStageData.costs)
        .filter(v => typeof v === 'number')
        .reduce((sum, cost) => sum + cost, 0);
      addCost(totalCost);
    }

    // Simulate time progression with animation
    const steps = 20;
    const stepDuration = 100; // ms
    const timePerStep = avgDuration / steps;

    for (let i = 0; i <= steps; i++) {
      await new Promise(resolve => setTimeout(resolve, stepDuration));
      setTimeProgress((i / steps) * 100);
      if (i < steps) {
        addTimeElapsed(timePerStep);
      }
    }

    // Check for roadblocks
    let roadblockHit = false;
    if (currentStageData.roadblocks) {
      for (const roadblock of currentStageData.roadblocks) {
        const random = Math.random();
        if (random < roadblock.probability) {
          roadblockHit = true;
          addEvent({
            type: 'failure',
            message: roadblock.message,
          });

          if (roadblock.delayMonths) {
            addDelay(currentStage, roadblock.delayMonths);
            addTimeElapsed(roadblock.delayMonths);
            await new Promise(resolve => setTimeout(resolve, 1000));
          }

          if (roadblock.impact === 'restart' || roadblock.impact === 'deportation') {
            // Force return to earlier stage or end journey
            moveToStage('end_journey');
            setIsProcessing(false);
            return;
          }
          break; // Only one roadblock per stage
        }
      }
    }

    if (!roadblockHit) {
      addEvent({
        type: 'success',
        message: `Completed: ${currentStageData.title}`,
      });
    }

    setTimeProgress(0);
    setIsProcessing(false);

    // Auto-move to next stage if defined
    if (currentStageData.next) {
      setTimeout(() => moveToStage(currentStageData.next), 1000);
    } else if (currentStageData.onSuccess) {
      setTimeout(() => moveToStage(currentStageData.onSuccess), 1000);
    }
  };

  // Handle lottery
  const handleLottery = async () => {
    setIsProcessing(true);
    incrementLotteryAttempt();

    // Add costs
    if (currentStageData.costs) {
      const totalCost = Object.values(currentStageData.costs)
        .filter(v => typeof v === 'number')
        .reduce((sum, cost) => sum + cost, 0);
      addCost(totalCost);
    }

    // Simulate lottery animation
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Determine success based on probability
    const probability = userProfile.degreeLevel === 'masters'
      ? currentStageData.probability.masters
      : currentStageData.probability.bachelors;

    const won = Math.random() < probability;

    if (won) {
      addEvent({
        type: 'success',
        message: '🎉 H-1B Lottery: SELECTED! Congratulations!',
      });
      setTimeout(() => moveToStage(currentStageData.onSuccess), 1500);
    } else {
      addEvent({
        type: 'failure',
        message: '❌ H-1B Lottery: Not selected this year.',
      });
      setTimeout(() => moveToStage(currentStageData.onFailure), 1500);
    }

    setIsProcessing(false);
  };

  // Render based on stage type
  const renderStageContent = () => {
    switch (currentStageData.type) {
      case 'decision':
        return (
          <div className="space-y-4">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                {currentStageData.title}
              </h2>
              <p className="text-gray-600">
                {currentStageData.description}
              </p>
            </div>

            <div className="space-y-3">
              {currentStageData.choices.map((choice, index) => (
                <motion.button
                  key={index}
                  onClick={() => handleChoice(choice)}
                  className={`
                    w-full p-4 rounded-lg border-2 text-left transition-all
                    ${choice.isAbandonment
                      ? 'border-red-300 bg-red-50 hover:bg-red-100 hover:border-red-400'
                      : 'border-blue-300 bg-blue-50 hover:bg-blue-100 hover:border-blue-400'
                    }
                  `}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={choice.conditional && userProfile.fieldOfStudy !== 'STEM'}
                >
                  <div className="font-semibold text-gray-800">{choice.label}</div>
                  {choice.requirements && (
                    <div className="text-sm text-gray-600 mt-1">
                      Requirements: {choice.requirements.join(', ')}
                    </div>
                  )}
                  {choice.note && (
                    <div className="text-xs text-gray-500 mt-1 italic">{choice.note}</div>
                  )}
                  {choice.conditional && userProfile.fieldOfStudy !== 'STEM' && (
                    <div className="text-xs text-red-600 mt-1 font-medium">
                      Not available (requires STEM degree)
                    </div>
                  )}
                </motion.button>
              ))}
            </div>
          </div>
        );

      case 'wait':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                {currentStageData.title}
              </h2>
              <p className="text-gray-600 mb-4">
                {currentStageData.description}
              </p>
              <div className="text-lg font-semibold text-purple-600">
                Expected Duration: {currentStageData.duration.min === currentStageData.duration.max
                  ? `${currentStageData.duration.min} months`
                  : `${currentStageData.duration.min}-${currentStageData.duration.max} months`}
              </div>
            </div>

            {currentStageData.requirements && (
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-semibold text-gray-700 mb-2">Requirements:</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  {currentStageData.requirements.map((req, index) => (
                    <li key={index}>• {req}</li>
                  ))}
                </ul>
              </div>
            )}

            {isProcessing ? (
              <div className="space-y-4">
                <div className="text-center text-gray-600">
                  Time is passing...
                </div>
                <div className="w-full bg-gray-200 rounded-full h-4">
                  <motion.div
                    className="bg-gradient-to-r from-purple-500 to-blue-500 h-4 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${timeProgress}%` }}
                  />
                </div>
              </div>
            ) : (
              <button
                onClick={handleWaitPeriod}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-3 px-6 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-600 transition-all"
              >
                Begin This Stage
              </button>
            )}
          </div>
        );

      case 'lottery':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="text-6xl mb-4">🎰</div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                {currentStageData.title}
              </h2>
              <p className="text-gray-600 mb-4">
                {currentStageData.description}
              </p>
              {currentStageData.probability && (
                <div className="bg-yellow-50 rounded-lg p-4 inline-block">
                  <div className="text-sm text-gray-600 mb-1">Your odds:</div>
                  <div className="text-2xl font-bold text-yellow-700">
                    {Math.round((userProfile.degreeLevel === 'masters'
                      ? currentStageData.probability.masters
                      : currentStageData.probability.bachelors) * 100)}%
                  </div>
                </div>
              )}
            </div>

            {isProcessing ? (
              <div className="text-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                  className="text-6xl inline-block"
                >
                  🎲
                </motion.div>
                <div className="mt-4 text-gray-600">Drawing results...</div>
              </div>
            ) : (
              <button
                onClick={handleLottery}
                className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white py-3 px-6 rounded-lg font-semibold hover:from-yellow-600 hover:to-orange-600 transition-all"
              >
                Enter the Lottery
              </button>
            )}
          </div>
        );

      case 'milestone':
      case 'goal':
        return (
          <div className="space-y-6 text-center">
            <div className="text-6xl">🎉</div>
            <h2 className="text-3xl font-bold text-green-600">
              {currentStageData.title}
            </h2>
            <p className="text-gray-600 text-lg">
              {currentStageData.description}
            </p>
            {currentStageData.isGoal && (
              <div className="bg-green-50 rounded-lg p-6">
                <div className="text-2xl font-bold text-green-700 mb-2">
                  Journey Complete!
                </div>
                <div className="text-gray-600">
                  You have achieved your goal of becoming a Legal Permanent Resident.
                </div>
              </div>
            )}
          </div>
        );

      default:
        return (
          <div className="text-center text-gray-600">
            {currentStageData.description}
          </div>
        );
    }
  };

  return (
    <div className="flex-1 flex items-center justify-center p-8">
      <motion.div
        key={currentStage}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        className="max-w-2xl w-full bg-white rounded-xl shadow-2xl p-8"
      >
        {renderStageContent()}

        {/* Reality Check Modal */}
        <AnimatePresence>
          {showRealityCheck && currentStageData.realityCheck && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
              onClick={() => setShowRealityCheck(false)}
            >
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                className="bg-white rounded-xl p-8 max-w-lg mx-4"
                onClick={(e) => e.stopPropagation()}
              >
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  Reality Check
                </h3>
                <p className="text-gray-700 mb-4">
                  {currentStageData.realityCheck.fact}
                </p>
                <div className="text-sm text-gray-500 mb-6">
                  Source: {currentStageData.realityCheck.source}
                </div>
                <button
                  onClick={() => setShowRealityCheck(false)}
                  className="w-full bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors"
                >
                  Continue
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default StageInteraction;
