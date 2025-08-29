/* eslint-disable @typescript-eslint/no-explicit-any */
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ProgrammingLanguage } from '../../types';

interface EditorState {
  code: Record<ProgrammingLanguage, string>;
  currentLanguage: ProgrammingLanguage;
  theme: 'vs-dark' | 'vs-light' | 'hc-black';
  fontSize: number;
  isFullscreen: boolean;
  showMinimap: boolean;
  wordWrap: boolean;
  autoSave: boolean;
  lastSaved: string | null;
  output: string;
  isRunning: boolean;
  testResults: TestResult[];
}

interface TestResult {
  id: string;
  passed: boolean;
  input: any;
  expectedOutput: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  actualOutput: any;
  executionTime: number;
}

const initialState: EditorState = {
  code: {
    javascript: '',
    python: '',
    cpp: '',
    java: '',
  },
  currentLanguage: 'javascript',
  theme: 'vs-dark',
  fontSize: 14,
  isFullscreen: false,
  showMinimap: true,
  wordWrap: true,
  autoSave: true,
  lastSaved: null,
  output: '',
  isRunning: false,
  testResults: [],
};

const editorSlice = createSlice({
  name: 'editor',
  initialState,
  reducers: {
    updateCode: (state, action: PayloadAction<{ language: ProgrammingLanguage; code: string }>) => {
      state.code[action.payload.language] = action.payload.code;
      if (state.autoSave) {
        state.lastSaved = new Date().toISOString();
      }
    },
    setCurrentLanguage: (state, action: PayloadAction<ProgrammingLanguage>) => {
      state.currentLanguage = action.payload;
    },
    setTheme: (state, action: PayloadAction<EditorState['theme']>) => {
      state.theme = action.payload;
    },
    updateEditorSettings: (state, action: PayloadAction<Partial<Omit<EditorState, 'code' | 'output' | 'testResults'>>>) => {
      Object.assign(state, action.payload);
    },
    setOutput: (state, action: PayloadAction<string>) => {
      state.output = action.payload;
    },
    setRunning: (state, action: PayloadAction<boolean>) => {
      state.isRunning = action.payload;
    },
    setTestResults: (state, action: PayloadAction<TestResult[]>) => {
      state.testResults = action.payload;
    },
    resetEditor: (state) => {
      state.code = initialState.code;
      state.output = '';
      state.testResults = [];
      state.lastSaved = null;
    },
    toggleFullscreen: (state) => {
      state.isFullscreen = !state.isFullscreen;
    },
  },
});

export const {
  updateCode,
  setCurrentLanguage,
  setTheme,
  updateEditorSettings,
  setOutput,
  setRunning,
  setTestResults,
  resetEditor,
  toggleFullscreen,
} = editorSlice.actions;

export default editorSlice.reducer;