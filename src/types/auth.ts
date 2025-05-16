export type UserRole = 'admin' | 'agency_user';

export interface Agency {
  id: string;
  name: string;
  hubId: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  agency: Agency;
  sales2appToken?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface Sales2AppAuthResponse {
  token: string;
  expiresIn: number;
} 