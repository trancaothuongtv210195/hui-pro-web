
import { Pool, PoolStatus, Frequency, Notification } from './types';

export const MOCK_POOLS: Pool[] = [
  {
    id: '1',
    name: 'Dây 5 Triệu - Hàng Tuần',
    amountPerPart: 5000000,
    frequency: Frequency.WEEKLY,
    startDate: '2023-09-20',
    totalParts: 12,
    currentCycle: 5,
    status: PoolStatus.ACTIVE,
    isOwner: true,
    members: [],
    nextDueDate: '2023-10-24',
    totalValue: 60000000
  },
  {
    id: '2',
    name: 'Dây 10 Triệu - 15 Ngày',
    amountPerPart: 10000000,
    frequency: Frequency.TEN_DAYS,
    startDate: '2023-10-01',
    totalParts: 10,
    currentCycle: 2,
    status: PoolStatus.ACTIVE,
    isOwner: false,
    members: [],
    nextDueDate: '2023-11-01',
    totalValue: 100000000
  },
  {
    id: '3',
    name: 'Dây 3 Triệu - Hàng Ngày',
    amountPerPart: 3000000,
    frequency: Frequency.DAILY,
    startDate: '2023-09-01',
    totalParts: 30,
    currentCycle: 28,
    status: PoolStatus.OVERDUE,
    isOwner: false,
    members: [],
    nextDueDate: '2023-10-20',
    totalValue: 90000000
  },
  {
    id: '4',
    name: 'Dây 2 Triệu - Hàng Tháng',
    amountPerPart: 2000000,
    frequency: Frequency.MONTHLY,
    startDate: '2023-01-01',
    totalParts: 12,
    currentCycle: 12,
    status: PoolStatus.FINISHED,
    isOwner: false,
    members: [],
    nextDueDate: '2023-05-12',
    totalValue: 24000000
  }
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: 'n1',
    title: 'Đóng hụi dây A - Kỳ 12',
    content: 'Hạn chót: Hôm nay, 17:00',
    type: 'REMINDER',
    time: '2 giờ trước',
    isRead: false,
    amount: 5000000,
    actionLabel: 'Đóng ngay'
  },
  {
    id: 'n2',
    title: 'Đã nhận tiền từ Nguyễn Văn A',
    content: 'Giao dịch thành công',
    type: 'TRANSACTION',
    time: '5 giờ trước',
    isRead: false,
    amount: 2000000
  },
  {
    id: 'n3',
    title: 'Dây hụi B đã kết thúc',
    content: 'Chu kỳ hụi đã hoàn tất. Vui lòng kiểm tra lại tổng kết tài sản.',
    type: 'SYSTEM',
    time: '1 ngày trước',
    isRead: true
  }
];
