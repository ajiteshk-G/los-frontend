
export enum LoanType {
  HOME = 'HOME',
  CAR = 'CAR',
  PERSONAL = 'PERSONAL',
}

export interface FormData {
  firstName: string;
  lastName: string;
  aadhar: string;
  pan: string;
  email: string;
  phone: string;
  city: string;
  amount: string;
  documents: File[];
}

export type FormErrors = {
  [K in keyof FormData]?: string;
};

export type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

export interface LoanInfo {
  id: LoanType;
  name: string;
  icon: React.ElementType;
}