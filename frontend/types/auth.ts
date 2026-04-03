export interface AuthUser {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  full_name: string;
  phone_number: string;
  role: "customer" | "staff" | "admin";
  address_line_1: string;
  address_line_2: string;
  city: string;
  state: string;
  postal_code: string;
  country: string;
  is_email_verified: boolean;
  avatar?: string | null;
}

export interface AuthTokens {
  access: string;
  refresh: string;
  user: AuthUser;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  email: string;
  first_name: string;
  last_name: string;
  phone_number: string;
  password: string;
}

export interface ResetPasswordPayload {
  uid: string;
  token: string;
  new_password: string;
}

export interface ProfilePayload {
  first_name?: string;
  last_name?: string;
  phone_number?: string;
  address_line_1?: string;
  address_line_2?: string;
  city?: string;
  state?: string;
  postal_code?: string;
  country?: string;
}
