export interface LaunchLinks {
  mission_patch?: string;
  mission_patch_small?: string;
}

export interface Rocket {
  rocket_name?: string;
}

export interface Launch {
  flight_number: number;
  mission_name: string;
  launch_year: string;
  rocket?: Rocket;
  links?: LaunchLinks;
  details?: string;
}

export interface AppState {
  launches: Launch[];
  loading: boolean;
  error: string | null;
  selectedLaunch: Launch | null;
  modalOpen: boolean;
}

export type AppAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_LAUNCHES'; payload: Launch[] }
  | { type: 'SET_ERROR'; payload: string }
  | { type: 'SELECT_LAUNCH'; payload: Launch }
  | { type: 'OPEN_MODAL' }
  | { type: 'CLOSE_MODAL' };
