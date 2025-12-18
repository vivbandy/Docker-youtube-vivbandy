import React, { useState } from 'react';
import BoardGame from './components/BoardGame';
import Sidebar from './components/Sidebar';
import StageInteraction from './components/StageInteraction';
import useJourneyStore from './store/journeyStore';

/**
 * Main App Component
 * Layout: Board Game view (collapsible) | Stage Interaction | Sidebar
 */

function App() {
  const { journeyStatus, resetJourney, setUserProfile } = useJourneyStore();
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [showBoardGame, setShowBoardGame] = useState(true);
  const [formData, setFormData] = useState({
    age: 22,
    fieldOfStudy: 'STEM',
    degreeLevel: 'masters',
  });

  const handleStartJourney = () => {
    setUserProfile({
      nationality: 'india',
      ...formData,
    });
    setShowOnboarding(false);
  };

  const handleRestart = () => {
    resetJourney();
    setShowOnboarding(true);
  };

  if (showOnboarding) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center p-4">
        <div className="max-w-2xl w-full bg-white rounded-2xl shadow-2xl p-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-2">
              ImmiViz
            </h1>
            <p className="text-xl text-gray-600 mb-4">
              Interactive US Immigration Pathway Visualizer
            </p>
            <p className="text-gray-600">
              Experience the complexity of the US immigration journey. This interactive visualization
              shows the real challenges, timelines, and uncertainties faced by millions seeking
              permanent residency in the United States.
            </p>
          </div>

          <div className="bg-yellow-50 border-2 border-yellow-200 rounded-lg p-4 mb-6">
            <div className="flex items-start gap-3">
              <span className="text-2xl">⚠️</span>
              <div className="text-sm text-gray-700">
                <strong>Note:</strong> This is an educational tool based on real immigration processes and data.
                Timelines, costs, and probabilities are approximations. This is not legal advice.
              </div>
            </div>
          </div>

          <div className="space-y-6 mb-8">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Your Age
              </label>
              <input
                type="number"
                min="18"
                max="65"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) })}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Field of Study
              </label>
              <select
                value={formData.fieldOfStudy}
                onChange={(e) => setFormData({ ...formData, fieldOfStudy: e.target.value })}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
              >
                <option value="STEM">STEM (Science, Technology, Engineering, Math)</option>
                <option value="NON_STEM">Non-STEM</option>
              </select>
              <p className="text-xs text-gray-500 mt-1">
                STEM degrees qualify for extended OPT (24 months vs 12 months)
              </p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Degree Level
              </label>
              <select
                value={formData.degreeLevel}
                onChange={(e) => setFormData({ ...formData, degreeLevel: e.target.value })}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
              >
                <option value="masters">Master's Degree</option>
                <option value="bachelors">Bachelor's Degree</option>
              </select>
              <p className="text-xs text-gray-500 mt-1">
                Master's degree provides better H-1B lottery odds (~45% vs ~25%)
              </p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Country of Origin
              </label>
              <select
                disabled
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg bg-gray-100 cursor-not-allowed"
              >
                <option>India (MVP - more countries coming soon)</option>
              </select>
            </div>
          </div>

          <button
            onClick={handleStartJourney}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 px-6 rounded-lg font-bold text-lg hover:from-blue-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl"
          >
            Start Your Journey
          </button>

          <div className="mt-6 text-center text-sm text-gray-500">
            No personal data is collected. All information stays in your browser.
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold">ImmiViz</h1>
          <button
            onClick={() => setShowBoardGame(!showBoardGame)}
            className="px-4 py-2 bg-white bg-opacity-20 rounded-lg hover:bg-opacity-30 transition-all text-sm"
          >
            {showBoardGame ? 'Hide' : 'Show'} Board Game
          </button>
        </div>
        <button
          onClick={handleRestart}
          className="px-4 py-2 bg-white bg-opacity-20 rounded-lg hover:bg-opacity-30 transition-all"
        >
          Restart Journey
        </button>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Board Game View (collapsible) */}
        {showBoardGame && (
          <div className="w-1/3 border-r border-gray-200 overflow-hidden">
            <BoardGame />
          </div>
        )}

        {/* Stage Interaction */}
        <div className={`${showBoardGame ? 'flex-1' : 'flex-1'} overflow-auto bg-gray-50`}>
          <StageInteraction />
        </div>

        {/* Sidebar */}
        <Sidebar />
      </div>

      {/* Journey End Modal */}
      {journeyStatus !== 'in_progress' && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 max-w-lg mx-4 text-center">
            {journeyStatus === 'completed' ? (
              <>
                <div className="text-6xl mb-4">🎉</div>
                <h2 className="text-3xl font-bold text-green-600 mb-4">
                  Congratulations!
                </h2>
                <p className="text-gray-700 mb-6">
                  You successfully navigated the complex US immigration system and obtained
                  your Green Card. This journey would have taken many years of patience,
                  perseverance, and significant financial investment.
                </p>
              </>
            ) : (
              <>
                <div className="text-6xl mb-4">✈️</div>
                <h2 className="text-3xl font-bold text-gray-800 mb-4">
                  Journey Ended
                </h2>
                <p className="text-gray-700 mb-6">
                  Your immigration journey has ended. Many face similar challenges and
                  difficult decisions throughout this complex process.
                </p>
              </>
            )}
            <button
              onClick={handleRestart}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all"
            >
              Start New Journey
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
