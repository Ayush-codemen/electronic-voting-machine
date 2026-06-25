import { TokenPayload } from './jwt';

export interface AuthContextType {
  token: string | null;
  user: TokenPayload | null;
  isLoading: boolean;
  error: string | null;
  login: (email: string, password: string, role: 'admin' | 'officer') => Promise<void>;
  voterLogin: (voterId: string, password: string) => Promise<void>;
  voterRegister: (data: Record<string, unknown>) => Promise<void>;
  logout: () => Promise<void>;
  refreshToken: () => Promise<void>;
}
