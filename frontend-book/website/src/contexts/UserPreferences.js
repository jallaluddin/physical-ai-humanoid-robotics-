// ./src/contexts/UserPreferences.js - User preference context for theme and settings

import React, { createContext, useContext, useReducer, useEffect } from 'react';

// Define the initial state
const initialState = {
  theme: 'system', // 'light', 'dark', or 'system'
  fontSize: 'medium', // 'small', 'medium', 'large'
  navigationStyle: 'default', // 'default', 'compact', 'extended'
  completedModules: [],
  recentlyViewed: [],
  accessibilitySettings: {
    highContrast: false,
    reduceMotion: false,
    largeText: false,
  },
};

// Define action types
const actionTypes = {
  SET_THEME: 'SET_THEME',
  SET_FONT_SIZE: 'SET_FONT_SIZE',
  SET_NAVIGATION_STYLE: 'SET_NAVIGATION_STYLE',
  ADD_COMPLETED_MODULE: 'ADD_COMPLETED_MODULE',
  REMOVE_COMPLETED_MODULE: 'REMOVE_COMPLETED_MODULE',
  ADD_RECENTLY_VIEWED: 'ADD_RECENTLY_VIEWED',
  CLEAR_RECENTLY_VIEWED: 'CLEAR_RECENTLY_VIEWED',
  TOGGLE_ACCESSIBILITY_SETTING: 'TOGGLE_ACCESSIBILITY_SETTING',
  RESET_PREFERENCES: 'RESET_PREFERENCES',
};

// Reducer function
function preferencesReducer(state, action) {
  switch (action.type) {
    case actionTypes.SET_THEME:
      return {
        ...state,
        theme: action.payload,
      };

    case actionTypes.SET_FONT_SIZE:
      return {
        ...state,
        fontSize: action.payload,
      };

    case actionTypes.SET_NAVIGATION_STYLE:
      return {
        ...state,
        navigationStyle: action.payload,
      };

    case actionTypes.ADD_COMPLETED_MODULE:
      if (!state.completedModules.includes(action.payload)) {
        return {
          ...state,
          completedModules: [...state.completedModules, action.payload],
        };
      }
      return state;

    case actionTypes.REMOVE_COMPLETED_MODULE:
      return {
        ...state,
        completedModules: state.completedModules.filter(id => id !== action.payload),
      };

    case actionTypes.ADD_RECENTLY_VIEWED:
      // Remove the item if it already exists to avoid duplicates
      const filteredRecentlyViewed = state.recentlyViewed.filter(item => item.id !== action.payload.id);
      // Add the new item to the beginning and keep only the last 10
      const updatedRecentlyViewed = [
        action.payload,
        ...filteredRecentlyViewed,
      ].slice(0, 10);

      return {
        ...state,
        recentlyViewed: updatedRecentlyViewed,
      };

    case actionTypes.CLEAR_RECENTLY_VIEWED:
      return {
        ...state,
        recentlyViewed: [],
      };

    case actionTypes.TOGGLE_ACCESSIBILITY_SETTING:
      return {
        ...state,
        accessibilitySettings: {
          ...state.accessibilitySettings,
          [action.payload]: !state.accessibilitySettings[action.payload],
        },
      };

    case actionTypes.RESET_PREFERENCES:
      return initialState;

    default:
      return state;
  }
}

// Create the context
const UserPreferencesContext = createContext();

// Provider component
export function UserPreferencesProvider({ children }) {
  const [state, dispatch] = useReducer(preferencesReducer, initialState);

  // Load preferences from localStorage on mount
  useEffect(() => {
    const savedPreferences = localStorage.getItem('userPreferences');
    if (savedPreferences) {
      try {
        const parsedPreferences = JSON.parse(savedPreferences);
        // Update state with saved preferences, but merge with any new defaults
        dispatch({ type: actionTypes.RESET_PREFERENCES });
        Object.keys(parsedPreferences).forEach(key => {
          if (key === 'accessibilitySettings') {
            Object.keys(parsedPreferences[key]).forEach(subKey => {
              if (typeof parsedPreferences[key][subKey] === 'boolean') {
                dispatch({
                  type: actionTypes.TOGGLE_ACCESSIBILITY_SETTING,
                  payload: subKey
                });
              }
            });
          } else if (['theme', 'fontSize', 'navigationStyle'].includes(key)) {
            dispatch({
              type: `SET_${key.toUpperCase()}`,
              payload: parsedPreferences[key]
            });
          } else if (key === 'completedModules') {
            parsedPreferences[key].forEach(moduleId => {
              dispatch({
                type: actionTypes.ADD_COMPLETED_MODULE,
                payload: moduleId
              });
            });
          } else if (key === 'recentlyViewed') {
            parsedPreferences[key].forEach(item => {
              dispatch({
                type: actionTypes.ADD_RECENTLY_VIEWED,
                payload: item
              });
            });
          }
        });
      } catch (error) {
        console.error('Failed to load preferences from localStorage:', error);
      }
    }
  }, []);

  // Save preferences to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('userPreferences', JSON.stringify(state));
  }, [state]);

  // Expose the context value
  const value = {
    preferences: state,
    actions: {
      setTheme: (theme) => dispatch({ type: actionTypes.SET_THEME, payload: theme }),
      setFontSize: (fontSize) => dispatch({ type: actionTypes.SET_FONT_SIZE, payload: fontSize }),
      setNavigationStyle: (style) => dispatch({ type: actionTypes.SET_NAVIGATION_STYLE, payload: style }),
      addCompletedModule: (moduleId) => dispatch({ type: actionTypes.ADD_COMPLETED_MODULE, payload: moduleId }),
      removeCompletedModule: (moduleId) => dispatch({ type: actionTypes.REMOVE_COMPLETED_MODULE, payload: moduleId }),
      addRecentlyViewed: (item) => dispatch({ type: actionTypes.ADD_RECENTLY_VIEWED, payload: item }),
      clearRecentlyViewed: () => dispatch({ type: actionTypes.CLEAR_RECENTLY_VIEWED }),
      toggleAccessibilitySetting: (setting) => dispatch({ type: actionTypes.TOGGLE_ACCESSIBILITY_SETTING, payload: setting }),
      resetPreferences: () => dispatch({ type: actionTypes.RESET_PREFERENCES }),
    },
  };

  return (
    <UserPreferencesContext.Provider value={value}>
      {children}
    </UserPreferencesContext.Provider>
  );
}

// Hook to use the context
export function useUserPreferences() {
  const context = useContext(UserPreferencesContext);
  if (!context) {
    throw new Error('useUserPreferences must be used within a UserPreferencesProvider');
  }
  return context;
}

// Export action creators for direct use if needed
export const preferenceActions = actionTypes;