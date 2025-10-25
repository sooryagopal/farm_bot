export interface User {
  email: string;
  role: string;
  name?: string;
  phone?: string;
  farmName?: string;
  created_at?: string;
  _id?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
}

export interface AuthContextType extends AuthState {
  login: (token: string, userData: User) => void;
  logout: () => void;
  isAuthenticated: () => boolean;
}