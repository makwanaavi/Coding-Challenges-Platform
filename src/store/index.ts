import { configureStore } from '@reduxjs/toolkit';
import authSlice from './slices/authSlice';
import challengesSlice from './slices/challengesSlice';
import editorSlice from './slices/editorSlice';
import gameSlice from './slices/gameSlice';
import uiSlice from './slices/uiSlice';

export const store = configureStore({
  reducer: {
    auth: authSlice,
    challenges: challengesSlice,
    editor: editorSlice,
    game: gameSlice,
    ui: uiSlice,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;