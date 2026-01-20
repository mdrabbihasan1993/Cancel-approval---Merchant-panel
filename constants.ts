
import { ReturnRequest, Colors } from './types';

export const BRAND_COLORS: Colors = {
  darkBlue: '#1a3762',
  orange: '#ff751f',
  white: '#ffffff'
};

export const INITIAL_REQUESTS: ReturnRequest[] = [
  {
    id: 'TRK-882190',
    customerName: 'Rahim Uddin',
    phone: '01712-345678',
    address: 'House 12, Road 5, Dhanmondi, Dhaka',
    price: '1250 BDT',
    reason: 'Customer phone dhorche na 3 din dhore',
    agent: 'Delivery Man Karim',
    date: '2025-05-19',
    status: 'pending',
    note: '',
    actionBy: null
  },
  {
    id: 'TRK-993211',
    customerName: 'Sumi Akter',
    phone: '01987-654321',
    address: 'Flat 4B, Shantinagar, Dhaka',
    price: '2400 BDT',
    reason: 'Product damaged bole claim korche, nite chay na',
    agent: 'Delivery Man Hasan',
    date: '2025-05-20',
    status: 'pending',
    note: '',
    actionBy: null
  },
  {
    id: 'TRK-774455',
    customerName: 'Kamal Hossain',
    phone: '01611-223344',
    address: 'Sector 4, Uttara, Dhaka',
    price: '1850 BDT',
    reason: 'Customer requested to delivery tomorrow',
    agent: 'Delivery Man Liton',
    date: '2025-05-18',
    status: 'reattempt',
    note: 'Customer er sathe kotha hoyeche, kal nibe boleche.',
    actionBy: 'merchant',
    actionTime: '2025-05-18 05:15 PM'
  },
  {
    id: 'TRK-556123',
    customerName: 'Abul Bashar',
    phone: '01811-556677',
    address: 'Mirpur 10, Dhaka',
    price: '500 BDT',
    reason: 'Taka nai, pore nibe',
    agent: 'Delivery Man Saju',
    date: '2025-05-18',
    status: 'cancelled',
    note: 'Return approved manually',
    actionBy: 'merchant',
    actionTime: '2025-05-18 04:30 PM'
  },
  {
    id: 'TRK-112233',
    customerName: 'Kuddus Miah',
    phone: '01555-998877',
    address: 'Banani, Dhaka',
    price: '3200 BDT',
    reason: 'Wrong product sent',
    agent: 'Delivery Man Rafiq',
    date: '2025-05-17',
    status: 'cancelled',
    note: 'Auto returned: No action taken by merchant before 07:00 AM',
    actionBy: 'auto',
    actionTime: '2025-05-18 07:00 AM'
  }
];
