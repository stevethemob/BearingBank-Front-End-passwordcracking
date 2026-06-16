export interface LoginRequest {
  Id: number;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  error?: string;
}