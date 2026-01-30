
export type Choice = 'A' | 'B' | 'C' | 'D';
export type Environment = 'MOUNTAINS' | 'ISLAND';

export interface ChoiceOption {
  text: string;
  feedback: string;
  info: string;
  floodImpact: number;
  groundwaterImpact: number;
}

export interface Scenario {
  id: number;
  title: string;
  context: string;
  situation: string;
  greenhouseContext: string;
  tip: string;
  bestChoice: Choice;
  options: Record<Choice, ChoiceOption>;
}

export type GameStatus = 'START' | 'SELECT' | 'PLAYING' | 'FEEDBACK' | 'GAMEOVER' | 'VICTORY';

export interface GameState {
  environment: Environment | null;
  floodLevel: number;
  groundwaterLevel: number;
  year: number;
  history: Choice[];
  currentScenarioIndex: number;
  status: GameStatus;
  lastFeedback: string;
  lastInfo: string;
  lastOutcomeType: 'success' | 'warning' | 'error';
}
