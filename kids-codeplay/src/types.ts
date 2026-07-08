export type SimulatorScreen = 'welcome' | 'dashboard' | 'game' | 'progress' | 'profile' | 'success';

export interface Command {
  id: string;
  type: 'forward' | 'right' | 'repeat';
  label: string;
  color: string;
}

export interface GameState {
  playerPosition: { x: number; y: number }; // 0-based grid positions
  playerDirection: 'up' | 'right' | 'down' | 'left';
  collectedNumbers: number[];
  grid: string[][]; // grid representing layout
  commands: Command[];
  isRunning: boolean;
  isWon: boolean;
  message: string;
  starsCount: number;
}

export interface UserProfile {
  name: string;
  title: string;
  stars: number;
  badgesCount: number;
  firstTry: number;
  helpsMade: number;
  hintsGiven: number;
  areasCompleted: number;
  completedStage: number;
  avatarUrl: string;
}

export interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactFormError {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}
