import React from 'react';
import { useSelector } from 'react-redux';
import { Terminal, CheckCircle, XCircle, Clock } from 'lucide-react';
import { RootState } from '../../store';

const OutputConsole: React.FC = () => {
  const { output, isRunning, testResults } = useSelector((state: RootState) => state.editor);

  return (
    <div className="flex flex-col h-full bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
      {/* Console Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-2">
          <Terminal className="w-4 h-4 text-purple-500" />
          <span className="font-semibold text-sm">Output Console</span>
        </div>
        
        {isRunning && (
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span>Running...</span>
          </div>
        )}
      </div>

      {/* Test Results */}
      {testResults.length > 0 && (
        <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-700">
          <h3 className="font-semibold text-sm mb-2">Test Results</h3>
          <div className="space-y-2">
            {testResults.map((result, index) => (
              <div
                key={result.id}
                className={`flex items-center space-x-2 p-2 rounded-lg ${
                  result.passed 
                    ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400'
                    : 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400'
                }`}
              >
                {result.passed ? (
                  <CheckCircle className="w-4 h-4" />
                ) : (
                  <XCircle className="w-4 h-4" />
                )}
                <span className="text-sm font-medium">Test Case {index + 1}</span>
                <div className="flex items-center space-x-1 text-xs">
                  <Clock className="w-3 h-3" />
                  <span>{result.executionTime}ms</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Output */}
      <div className="flex-1 p-4 overflow-auto">
        {output ? (
          <pre className="text-sm font-mono text-gray-800 dark:text-gray-200 whitespace-pre-wrap">
            {output}
          </pre>
        ) : (
          <div className="flex items-center justify-center h-full text-gray-400 dark:text-gray-500">
            <div className="text-center">
              <Terminal className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p className="text-sm">Output will appear here when you run your code</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OutputConsole;