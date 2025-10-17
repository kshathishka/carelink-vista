import apiClient from './axios';

export interface TriageRequest {
  symptoms: string;
  age?: number;
  gender?: string;
}

export interface TriageResponse {
  risk_score: number;
  urgency: string;
  reasoning: string;
  recommended_action: string;
}

export interface ServiceLocation {
  id: string;
  name: string;
  type: string;
  lat: number;
  lng: number;
  distance: number;
  address?: string;
}

export interface AIAnalysisRequest {
  text: string;
  task: 'summarize' | 'translate' | 'risk_score';
}

export interface HealthStatus {
  status: string;
  version: string;
  timestamp: string;
}

export const healthAPI = {
  getStatus: () => apiClient.get<HealthStatus>('/health'),
};

export const triageAPI = {
  analyze: (data: TriageRequest) => apiClient.post<TriageResponse>('/triage', data),
};

export const servicesAPI = {
  getNearby: (lat: number, lng: number, radius: number = 5) =>
    apiClient.get<ServiceLocation[]>('/services', {
      params: { lat, lng, radius },
    }),
};

export const aiAPI = {
  analyze: (data: AIAnalysisRequest) => apiClient.post('/ai/analyze', data),
};

export const authAPI = {
  login: (email: string, password: string) =>
    apiClient.post('/auth/login', { email, password }),
  register: (email: string, password: string) =>
    apiClient.post('/auth/register', { email, password }),
};
