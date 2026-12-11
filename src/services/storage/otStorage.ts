import type { AppState } from '../../types/tracker';

export const STORAGE_KEY = 'otv1';

export function loadTrackerState(): Partial<AppState> | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Partial<AppState>) : null;
  } catch {
    return null;
  }
}

export function saveTrackerState(state: AppState): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}
