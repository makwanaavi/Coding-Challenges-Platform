import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowLeft, Clock, Trophy, Users, Heart, MessageCircle, Lightbulb } from 'lucide-react';
import { RootState } from '../store';
import { setCurrentPage } from '../store/slices/uiSlice';
import { triggerConfetti } from '../store/slices/gameSlice';
import CodeEditor from '../components/editor/CodeEditor';
import OutputConsole from '../components/editor/OutputConsole';

const ChallengePage: React.FC = () => {
  const dispatch = useDispatch();
  const { currentChallenge } = useSelector((state: RootState) => state.challenges);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { user } = useSelector((state: RootState) => state.auth);

  const handleBack = () => {
    dispatch(setCurrentPage('challenges'));
  };

  const handleSubmit = () => {
    // Simulate successful submission
    dispatch(triggerConfetti());
    setTimeout(() => {
      dispatch(setCurrentPage('challenges'));
    }, 2000);
  };

  if (!currentChallenge) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            No Challenge Selected
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Please select a challenge to start coding
          </p>
          <button
            onClick={() => dispatch(setCurrentPage('challenges'))}
            className="px-6 py-3 bg-purple-500 hover:bg-purple-600 text-white rounded-lg font-medium transition-colors"
          >
            Browse Challenges
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      {/* Challenge Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 p-6">
        <div className="flex items-center space-x-4 mb-4">
          <button
            onClick={handleBack}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                {currentChallenge.title}
              </h1>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                currentChallenge.difficulty === 'beginner' ? 'bg-green-100 text-green-700' :
                currentChallenge.difficulty === 'intermediate' ? 'bg-yellow-100 text-yellow-700' :
                'bg-red-100 text-red-700'
              }`}>
                {currentChallenge.difficulty}
              </span>
            </div>
            
            <div className="flex items-center space-x-6 text-sm text-gray-500 dark:text-gray-400">
              <div className="flex items-center space-x-1">
                <Trophy className="w-4 h-4" />
                <span>{currentChallenge.xpReward} XP</span>
              </div>
              
              {currentChallenge.timeLimit && (
                <div className="flex items-center space-x-1">
                  <Clock className="w-4 h-4" />
                  <span>{Math.floor(currentChallenge.timeLimit / 60)} minutes</span>
                </div>
              )}
              
              <div className="flex items-center space-x-1">
                <Users className="w-4 h-4" />
                <span>{currentChallenge.completions} solved</span>
              </div>
              
              <div className="flex items-center space-x-1">
                <Heart className="w-4 h-4" />
                <span>{currentChallenge.likes} likes</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {currentChallenge.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-full text-sm"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 grid lg:grid-cols-2 gap-6 p-6 min-h-0">
        {/* Problem Description */}
        <div className="flex flex-col space-y-4 overflow-hidden">
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 overflow-auto">
            <h2 className="font-bold text-lg mb-4">Problem Description</h2>
            <div className="prose dark:prose-invert max-w-none">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                {currentChallenge.description}
              </p>
              
              {/* Example Cases */}
              <h3 className="font-semibold mb-3">Example Test Cases:</h3>
              <div className="space-y-4">
                {currentChallenge.testCases.filter(tc => !tc.hidden).map((testCase, index) => (
                  <div key={testCase.id} className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
                    <div className="font-medium text-sm text-gray-600 dark:text-gray-400 mb-2">
                      Example {index + 1}:
                    </div>
                    <div className="grid gap-2 text-sm font-mono">
                      <div>
                        <span className="text-gray-500">Input: </span>
                        <span className="text-gray-900 dark:text-white">
                          {JSON.stringify(testCase.input)}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">Output: </span>
                        <span className="text-gray-900 dark:text-white">
                          {JSON.stringify(testCase.expectedOutput)}
                        </span>
                      </div>
                      {testCase.description && (
                        <div className="text-gray-600 dark:text-gray-400 italic">
                          {testCase.description}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Hints */}
              {currentChallenge.hints.length > 0 && (
                <details className="mt-6">
                  <summary className="font-semibold cursor-pointer flex items-center space-x-2 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                    <Lightbulb className="w-4 h-4" />
                    <span>Need a hint?</span>
                  </summary>
                  <div className="mt-3 space-y-2">
                    {currentChallenge.hints.map((hint, index) => (
                      <div key={index} className="bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-400 p-3">
                        <p className="text-sm text-yellow-800 dark:text-yellow-200">
                          <strong>Hint {index + 1}:</strong> {hint}
                        </p>
                      </div>
                    ))}
                  </div>
                </details>
              )}
            </div>
          </div>
        </div>

        {/* Code Editor */}
        <div className="flex flex-col space-y-4 min-h-0">
          <div className="flex-1 min-h-[400px]">
            <CodeEditor />
          </div>
          
          <div className="h-48">
            <OutputConsole />
          </div>
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
              <MessageCircle className="w-4 h-4" />
              <span>Discussions</span>
            </button>
            
            <button className="flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors">
              <Heart className="w-4 h-4" />
              <span>Like</span>
            </button>
          </div>

          <div className="flex items-center space-x-3">
            <button className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg font-medium transition-colors">
              Save Draft
            </button>
            
            <button
              onClick={handleSubmit}
              className="px-6 py-2 bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white rounded-lg font-medium transition-all"
            >
              Submit Solution
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChallengePage;