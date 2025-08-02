import axios from 'axios';
import { User, Match, Player, Shot, ApiResponse } from '@/types';

class ApiService {
  private api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001',
    headers: { 'Content-Type': 'application/json' },
    withCredentials: true, // Important for cookies
  });

  private aiService = axios.create({
    baseURL: process.env.NEXT_PUBLIC_AI_SERVICE_URL || 'http://localhost:5000',
    headers: { 'Content-Type': 'application/json' },
  });

  constructor() {
    this.setupInterceptors();
  }

  private setupInterceptors() {
    this.api.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          // Redirect to login if unauthorized
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  // Auth - Fixed paths to include /api prefix
  async login(email: string, password: string) {
    const response = await this.api.post('/api/auth/login', { email, password });
    return response.data;
  }

  async register(name: string, email: string, password: string) {
    const response = await this.api.post('/api/auth/register', { name, email, password });
    return response.data;
  }

  async logout() {
    const response = await this.api.post('/api/auth/logout');
    return response.data;
  }

  async getCurrentUser() {
    const response = await this.api.get('/api/auth/me');
    return response.data;
  }

  // Matches
  async getMatches() {
    const response = await this.api.get('/api/matches');
    return response.data;
  }

  async getMatch(id: string) {
    const response = await this.api.get(`/api/matches/${id}`);
    return response.data;
  }

  // AI Service
  async analyzeShot(data: any) {
    const response = await this.aiService.post('/analyze/shot', data);
    return response.data;
  }
}

export const apiService = new ApiService();

// Additional API functions for matches and players
export const matchAPI = {
  createMatch: async (matchData: { opponent: string; rules: string; playerName: string }) => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/api/match`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(matchData),
    });

    if (!response.ok) {
      throw new Error('Failed to create match');
    }

    return response.json();
  },

  getMatches: async () => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/api/matches`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch matches');
    }

    return response.json();
  },
};

export const playerAPI = {
  createPlayer: async (playerData: { name: string; email?: string; skills?: string[] }) => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001'}/api/player`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(playerData),
    });

    if (!response.ok) {
      throw new Error('Failed to create player');
    }

    return response.json();
  },
}; 