
import { LoanType, LoanInfo } from './types';
import { HomeIcon, CarIcon, UserCircleIcon } from './components/Icons';

export const LOAN_TYPES: LoanInfo[] = [
  {
    id: LoanType.HOME,
    name: 'Home Loan',
    icon: HomeIcon,
  },
  {
    id: LoanType.CAR,
    name: 'Car Loan',
    icon: CarIcon,
  },
  {
    id: LoanType.PERSONAL,
    name: 'Personal Loan',
    icon: UserCircleIcon,
  },
];
