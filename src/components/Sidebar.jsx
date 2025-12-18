import React from 'react';
import { motion } from 'framer-motion';
import useJourneyStore from '../store/journeyStore';

/**
 * Contextual sidebar showing current status, age, time, costs
 */

const Sidebar = () => {
  const {
    userProfile,
    currentAge,
    timeElapsed,
    totalCosts,
    journeyStatus,
    eventsEncountered,
    lotteryAttempts,
  } = useJourneyStore();

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatTime = (months) => {
    const years = Math.floor(months / 12);
    const remainingMonths = months % 12;
    if (years === 0) return `${remainingMonths} months`;
    if (remainingMonths === 0) return `${years} year${years > 1 ? 's' : ''}`;
    return `${years}y ${remainingMonths}m`;
  };

  return (
    <div className="w-80 bg-white border-l border-gray-200 flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6">
        <h2 className="text-2xl font-bold mb-2">Your Journey</h2>
        <p className="text-blue-100 text-sm">
          {userProfile.nationality.charAt(0).toUpperCase() + userProfile.nationality.slice(1)} National
        </p>
      </div>

      {/* Stats */}
      <div className="p-6 space-y-6 flex-1 overflow-y-auto">
        {/* Age and Time */}
        <div className="space-y-4">
          <div className="bg-blue-50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Current Age</span>
              <span className="text-2xl font-bold text-blue-600">{currentAge}</span>
            </div>
            <div className="text-xs text-gray-500">
              Started at age {userProfile.age}
            </div>
          </div>

          <div className="bg-purple-50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Time Elapsed</span>
              <span className="text-2xl font-bold text-purple-600">
                {formatTime(timeElapsed)}
              </span>
            </div>
            <div className="text-xs text-gray-500">
              {(timeElapsed / 12).toFixed(1)} years of your life
            </div>
          </div>

          <div className="bg-green-50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Total Costs</span>
              <span className="text-2xl font-bold text-green-600">
                {formatCurrency(totalCosts)}
              </span>
            </div>
            <div className="text-xs text-gray-500">
              Legal, filing, and other fees
            </div>
          </div>
        </div>

        {/* Profile Info */}
        <div className="border-t pt-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">Your Profile</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Field:</span>
              <span className="font-medium text-gray-900">{userProfile.fieldOfStudy}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Degree:</span>
              <span className="font-medium text-gray-900">
                {userProfile.degreeLevel === 'masters' ? "Master's" : "Bachelor's"}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Status:</span>
              <span className={`font-medium ${
                journeyStatus === 'completed' ? 'text-green-600' :
                journeyStatus === 'abandoned' ? 'text-red-600' :
                'text-blue-600'
              }`}>
                {journeyStatus === 'in_progress' ? 'In Progress' :
                 journeyStatus === 'completed' ? 'Completed!' :
                 'Ended'}
              </span>
            </div>
          </div>
        </div>

        {/* Lottery Attempts */}
        {lotteryAttempts.h1b > 0 && (
          <div className="border-t pt-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Lottery Attempts</h3>
            <div className="bg-yellow-50 rounded-lg p-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">H-1B Attempts:</span>
                <span className="font-bold text-yellow-700">
                  {lotteryAttempts.h1b} / {lotteryAttempts.maxAttempts}
                </span>
              </div>
              {lotteryAttempts.h1b >= lotteryAttempts.maxAttempts && (
                <div className="mt-2 text-xs text-red-600 font-medium">
                  No more attempts remaining
                </div>
              )}
            </div>
          </div>
        )}

        {/* Recent Events */}
        {eventsEncountered.length > 0 && (
          <div className="border-t pt-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Recent Events</h3>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {eventsEncountered.slice(-5).reverse().map((event, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`text-xs p-2 rounded ${
                    event.type === 'success' ? 'bg-green-50 text-green-800' :
                    event.type === 'failure' ? 'bg-red-50 text-red-800' :
                    event.type === 'warning' ? 'bg-yellow-50 text-yellow-800' :
                    'bg-gray-50 text-gray-800'
                  }`}
                >
                  <div className="font-medium">{event.message}</div>
                  <div className="text-gray-500 mt-1">
                    At {formatTime(event.timestamp)}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Footer - Progress indicator */}
      <div className="border-t p-4 bg-gray-50">
        <div className="text-xs text-gray-500 text-center mb-2">
          Journey Progress
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <motion.div
            className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${Math.min((timeElapsed / 240) * 100, 100)}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
        <div className="text-xs text-gray-500 text-center mt-2">
          Average journey: 10-20 years for India
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
