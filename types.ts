
export enum PoolStatus {
  ACTIVE = 'Đang chạy',
  FINISHED = 'Đã xong',
  OVERDUE = 'Quá hạn'
}

export enum Frequency {
  DAILY = 'Ngày',
  WEEKLY = 'Tuần',
  TEN_DAYS = '10 Ngày',
  MONTHLY = 'Tháng'
}

export interface Member {
  id: string;
  name: string;
  phone: string;
  parts: number;
  hasWon: boolean;
  wonAtCycle?: number;
  avatarUrl?: string;
}

export interface Transaction {
  id: string;
  poolId: string;
  memberId: string;
  amount: number;
  type: 'CONTRIBUTION' | 'PAYOUT';
  date: string;
  note?: string;
}

export interface Pool {
  id: string;
  name: string;
  amountPerPart: number;
  frequency: Frequency;
  startDate: string;
  totalParts: number;
  currentCycle: number;
  status: PoolStatus;
  isOwner: boolean;
  members: Member[];
  nextDueDate: string;
  totalValue: number;
}

export interface Notification {
  id: string;
  title: string;
  content: string;
  type: 'REMINDER' | 'TRANSACTION' | 'SYSTEM';
  time: string;
  isRead: boolean;
  amount?: number;
  actionLabel?: string;
}
