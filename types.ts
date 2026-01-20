
export type RequestStatus = 'pending' | 'cancelled' | 'reattempt';
export type ActionSource = 'merchant' | 'auto' | null;

export interface ReturnRequest {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  price: string;
  reason: string;
  agent: string;
  date: string;
  status: RequestStatus;
  note: string;
  actionBy: ActionSource;
  actionTime?: string;
}

export interface Colors {
  darkBlue: string;
  orange: string;
  white: string;
}
