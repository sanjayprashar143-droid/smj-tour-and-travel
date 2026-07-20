export type Booking = {
  id: number;
  customerName: string;
  phone: string;
  pickup: string;
  drop: string;
  journeyDate: string;
  journeyTime: string;
  vehicle: string;
  driver: string;
  totalAmount: number;
  advanceAmount: number;
  paymentMethod: string;
  bookingStatus: string;
  notes: string;
};