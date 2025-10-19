import { useReducer } from 'react';
import { AppState, AppAction } from '../types/launch';

const initialState: AppState = {
  launches: [],
  loading: false,
  error: null,
  selectedLaunch: null,
  modalOpen: false,
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload };

    case 'SET_LAUNCHES':
      return { ...state, launches: action.payload, error: null };

    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };

    case 'SELECT_LAUNCH':
      return { ...state, selectedLaunch: action.payload };

    case 'OPEN_MODAL':
      return { ...state, modalOpen: true };

    case 'CLOSE_MODAL':
      return { ...state, modalOpen: false, selectedLaunch: null };

    default:
      return state;
  }
}

export function useLaunchesReducer() {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return { state, dispatch };
}
