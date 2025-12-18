import React from 'react';
import { motion } from 'framer-motion';
import { indiaPathway } from '../data/immigrationData';
import useJourneyStore from '../store/journeyStore';

/**
 * Board Game visualization component
 * Displays the immigration journey as a board game path
 */

const BoardGame = () => {
  const { currentStage, visitedStages, journeyPath } = useJourneyStore();
  const currentStageData = indiaPathway.stages[currentStage];

  // Create a visual path from the journey stages
  // For MVP, we'll use a simple linear layout that branches at decision points
  const renderStageNode = (stageId, index) => {
    const stage = indiaPathway.stages[stageId];
    const isCurrent = stageId === currentStage;
    const isVisited = visitedStages.includes(stageId);
    const isInPath = journeyPath.includes(stageId);

    // Determine node appearance based on type
    const getNodeStyle = () => {
      if (stage.isGoal) return 'bg-green-500 border-green-600';
      if (stage.isAbandonment) return 'bg-red-500 border-red-600';
      if (stage.type === 'lottery') return 'bg-yellow-500 border-yellow-600';
      if (stage.type === 'decision') return 'bg-blue-500 border-blue-600';
      if (stage.type === 'wait') return 'bg-purple-500 border-purple-600';
      if (stage.type === 'milestone') return 'bg-green-400 border-green-500';
      return 'bg-gray-400 border-gray-500';
    };

    const baseStyle = getNodeStyle();
    const opacity = isCurrent ? 'opacity-100' : isVisited ? 'opacity-80' : 'opacity-40';
    const scale = isCurrent ? 'scale-110' : 'scale-100';

    return (
      <motion.div
        key={stageId}
        className={`relative ${opacity}`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: isCurrent || isVisited ? 1 : 0.4, y: 0 }}
        transition={{ delay: index * 0.1 }}
      >
        {/* Connector line to previous stage */}
        {index > 0 && isInPath && (
          <div className="absolute -left-8 top-1/2 w-8 h-1 bg-gray-300" />
        )}

        {/* Stage node */}
        <motion.div
          className={`
            relative w-32 h-32 rounded-lg border-4 ${baseStyle} ${scale}
            flex flex-col items-center justify-center p-2 cursor-pointer
            shadow-lg hover:shadow-xl transition-shadow
            ${isCurrent ? 'ring-4 ring-white ring-offset-2' : ''}
          `}
          whileHover={{ scale: 1.05 }}
        >
          {/* Stage icon/emoji */}
          <div className="text-3xl mb-1">
            {stage.type === 'decision' && '🤔'}
            {stage.type === 'wait' && '⏳'}
            {stage.type === 'lottery' && '🎰'}
            {stage.type === 'milestone' && '🎉'}
            {stage.isGoal && '🎯'}
            {stage.isAbandonment && '✈️'}
          </div>

          {/* Stage title */}
          <div className="text-xs font-semibold text-white text-center leading-tight">
            {stage.title}
          </div>

          {/* Current indicator */}
          {isCurrent && (
            <motion.div
              className="absolute -top-2 -right-2 w-6 h-6 bg-white rounded-full border-2 border-blue-500"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              <span className="text-xs">📍</span>
            </motion.div>
          )}

          {/* Duration indicator */}
          {stage.duration && (
            <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs text-gray-600 whitespace-nowrap">
              {stage.duration.min === stage.duration.max
                ? `${stage.duration.min}mo`
                : `${stage.duration.min}-${stage.duration.max}mo`}
            </div>
          )}
        </motion.div>
      </motion.div>
    );
  };

  return (
    <div className="w-full h-full overflow-auto bg-gradient-to-br from-blue-50 to-purple-50 p-8">
      {/* Header */}
      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          Your Immigration Journey
        </h2>
        <p className="text-gray-600">
          Follow the path from {indiaPathway.stages[indiaPathway.startingPoint].title} to Green Card
        </p>
      </div>

      {/* Board game path - for MVP, showing a simplified linear view */}
      <div className="flex flex-wrap gap-12 items-start justify-center max-w-7xl mx-auto">
        {/* Row 1: Intent to F1 Studies */}
        <div className="flex gap-8 items-center">
          {renderStageNode('intent', 0)}
          {renderStageNode('f1_application', 1)}
          {renderStageNode('f1_studies', 2)}
          {renderStageNode('graduation_decision', 3)}
        </div>

        {/* Row 2: OPT branches */}
        <div className="flex flex-col gap-8 w-full max-w-4xl">
          <div className="flex gap-8 items-center justify-center">
            {renderStageNode('stem_opt', 4)}
            {renderStageNode('stem_to_h1b', 5)}
          </div>
          <div className="flex gap-8 items-center justify-center">
            {renderStageNode('opt_period', 6)}
            {renderStageNode('opt_to_h1b', 7)}
          </div>
        </div>

        {/* Row 3: H1B lottery and beyond */}
        <div className="flex gap-8 items-center flex-wrap justify-center">
          {renderStageNode('h1b_lottery', 8)}
          {renderStageNode('h1b_lottery_failed', 9)}
          {renderStageNode('h1b_approved', 10)}
          {renderStageNode('h1b_working', 11)}
        </div>

        {/* Row 4: Green card process */}
        <div className="flex gap-8 items-center flex-wrap justify-center">
          {renderStageNode('green_card_decision', 12)}
          {renderStageNode('perm_process', 13)}
          {renderStageNode('i140_filing', 14)}
        </div>

        {/* Row 5: Final stages */}
        <div className="flex gap-8 items-center flex-wrap justify-center">
          {renderStageNode('priority_date_wait', 15)}
          {renderStageNode('priority_date_current', 16)}
          {renderStageNode('i485_filing', 17)}
          {renderStageNode('green_card_approved', 18)}
        </div>

        {/* Alternative paths */}
        <div className="flex gap-8 items-center opacity-50">
          {renderStageNode('end_journey', 19)}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-12 flex gap-6 justify-center flex-wrap">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-blue-500"></div>
          <span className="text-sm text-gray-700">Decision</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-purple-500"></div>
          <span className="text-sm text-gray-700">Waiting Period</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-yellow-500"></div>
          <span className="text-sm text-gray-700">Lottery</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-green-400"></div>
          <span className="text-sm text-gray-700">Milestone</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-green-500"></div>
          <span className="text-sm text-gray-700">Goal</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-red-500"></div>
          <span className="text-sm text-gray-700">Journey End</span>
        </div>
      </div>
    </div>
  );
};

export default BoardGame;
