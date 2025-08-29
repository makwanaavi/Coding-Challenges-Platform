import React, { useRef, useEffect } from "react";
import * as monaco from "monaco-editor";
import { useDispatch, useSelector } from "react-redux";
import Editor from "@monaco-editor/react";
import {
  Play,
  Square,
  RotateCcw,
  Maximize,
  Minimize,
  Save,
} from "lucide-react";
import { RootState } from "../../store";
import {
  updateCode,
  setRunning,
  setOutput,
  toggleFullscreen,
  setCurrentLanguage,
} from "../../store/slices/editorSlice";
import { ProgrammingLanguage } from "../../types";

const CodeEditor: React.FC = () => {
  const dispatch = useDispatch();
  const {
    code,
    currentLanguage,
    theme,
    fontSize,
    isFullscreen,
    showMinimap,
    wordWrap,
    isRunning,
  } = useSelector((state: RootState) => state.editor);

  const { currentChallenge } = useSelector(
    (state: RootState) => state.challenges
  );
  const editorRef = useRef<monaco.editor.IStandaloneCodeEditor | null>(null);

  const languageMap = {
    javascript: "javascript",
    python: "python",
    cpp: "cpp",
    java: "java",
  };

  const handleEditorChange = (value: string | undefined) => {
    if (value !== undefined) {
      dispatch(
        updateCode({
          language: currentLanguage,
          code: value,
        })
      );
    }
  };

  const handleRunCode = async () => {
    dispatch(setRunning(true));

    try {
      // Simulate code execution
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const mockOutput = `Running ${currentLanguage} code...\n\nInput: [2, 7, 11, 15], target: 9\nOutput: [0, 1]\n\n✅ Test case 1 passed\n✅ Test case 2 passed\n⏱️ Execution time: 0.02ms`;

      dispatch(setOutput(mockOutput));
    } catch (error) {
      dispatch(setOutput("Error: " + error));
    }

    dispatch(setRunning(false));
  };

  const handleReset = () => {
    if (currentChallenge) {
      dispatch(
        updateCode({
          language: currentLanguage,
          code: currentChallenge.boilerplate[currentLanguage] || "",
        })
      );
    }
  };

  const handleSaveCode = () => {
    const blob = new Blob([code[currentLanguage]], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `solution.${
      currentLanguage === "cpp"
        ? "cpp"
        : currentLanguage === "java"
        ? "java"
        : currentLanguage === "python"
        ? "py"
        : "js"
    }`;
    a.click();
    URL.revokeObjectURL(url);
  };

  useEffect(() => {
    if (currentChallenge && currentChallenge.boilerplate[currentLanguage]) {
      dispatch(
        updateCode({
          language: currentLanguage,
          code: currentChallenge.boilerplate[currentLanguage],
        })
      );
    }
  }, [currentChallenge, currentLanguage, dispatch]);

  return (
    <div
      className={`flex flex-col h-full bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden ${
        isFullscreen ? "fixed inset-0 z-50" : ""
      }`}
    >
      {/* Editor Toolbar */}
      <div className="flex items-center justify-between px-4 py-2 bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1 bg-white dark:bg-gray-900 rounded-lg p-1">
            {(
              ["javascript", "python", "cpp", "java"] as ProgrammingLanguage[]
            ).map((lang) => (
              <button
                key={lang}
                onClick={() => dispatch(setCurrentLanguage(lang))}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-all ${
                  currentLanguage === lang
                    ? "bg-purple-500 text-white"
                    : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                }`}
              >
                {lang === "cpp"
                  ? "C++"
                  : lang === "javascript"
                  ? "JS"
                  : lang.charAt(0).toUpperCase() + lang.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleSaveCode}
            className="p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors"
            title="Save Code"
          >
            <Save className="w-4 h-4" />
          </button>

          <button
            onClick={handleReset}
            className="p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors"
            title="Reset to Boilerplate"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            onClick={() => dispatch(toggleFullscreen())}
            className="p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-lg transition-colors"
            title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
          >
            {isFullscreen ? (
              <Minimize className="w-4 h-4" />
            ) : (
              <Maximize className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Editor */}
      <div className="flex-1">
        <Editor
          height="100%"
          language={languageMap[currentLanguage]}
          theme={theme}
          value={code[currentLanguage]}
          onChange={handleEditorChange}
          onMount={(editor) => {
            editorRef.current = editor;
          }}
          options={{
            fontSize,
            minimap: { enabled: showMinimap },
            wordWrap: wordWrap ? "on" : "off",
            automaticLayout: true,
            scrollBeyondLastLine: false,
            renderWhitespace: "selection",
            lineNumbers: "on",
            glyphMargin: true,
            folding: true,
            lineDecorationsWidth: 10,
            lineNumbersMinChars: 3,
            padding: { top: 16, bottom: 16 },
          }}
        />
      </div>

      {/* Action Bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-2">
          <button
            onClick={handleRunCode}
            disabled={isRunning}
            className="flex items-center space-x-2 px-4 py-2 bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white rounded-lg transition-colors"
          >
            {isRunning ? (
              <Square className="w-4 h-4" />
            ) : (
              <Play className="w-4 h-4" />
            )}
            <span>{isRunning ? "Running..." : "Run Code"}</span>
          </button>

          <button className="flex items-center space-x-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors">
            <span>Submit</span>
          </button>
        </div>

        <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
          <span>Last saved: Just now</span>
          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
        </div>
      </div>
    </div>
  );
};

export default CodeEditor;
