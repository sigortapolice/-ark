export interface WheelSegment {
  id: number;
  label: string;
  color: string;
}

export interface DrawResult {
  mainWinner: number;
  reserveWinner: number;
  aiMessage?: string;
}

export interface ExclusionState {
  excludedNumbers: Set<number>;
}