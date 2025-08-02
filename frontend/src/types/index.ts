// User types
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: 'user' | 'admin' | 'coach';
  createdAt: Date;
  updatedAt: Date;
}

export interface PlayerStats {
  totalMatches: number;
  wins: number;
  losses: number;
  winRate: number;
  averageBreak: number;
  highestBreak: number;
  pottingAccuracy: number;
}

// Match and Shot types
export interface Match {
  id: string;
  title: string;
  player1: Player;
  player2: Player;
  date: Date;
  status: 'scheduled' | 'live' | 'completed';
  frames: Frame[];
  winner?: Player;
}

export interface Player {
  id: string;
  name: string;
  country: string;
  ranking: number;
  stats: PlayerStats;
}

export interface Frame {
  id: string;
  frameNumber: number;
  winner?: Player;
  shots: Shot[];
  score: { player1: number; player2: number };
}

export interface Shot {
  id: string;
  player: Player;
  timestamp: Date;
  ballHit: Ball;
  ballPotted?: Ball;
  shotType: ShotType;
  success: boolean;
  analysis: ShotAnalysis;
}

export type Ball = 'red' | 'pink' | 'black' | 'blue' | 'brown' | 'green' | 'yellow' | 'white';
export type ShotType = 'pot' | 'safety' | 'break-building' | 'tactical';

export interface ShotAnalysis {
  confidence: number;
  technique: string;
  suggestions: string[];
  riskLevel: 'low' | 'medium' | 'high';
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

// AI Service types
export interface ShotRecognitionRequest {
  videoUrl: string;
  timestamp: number;
  playerId: string;
}

export interface ShotRecognitionResponse {
  shotType: ShotType;
  ballHit: Ball;
  confidence: number;
  analysis: ShotAnalysis;
} 