import { Booking } from "@/types/booking";

export const bookings: Booking[] = [
  {
    id: 1001,
    customerName: "Rahul Sharma",
    phone: "9876543210",
    pickup: "Delhi Airport",
    drop: "Manali",
    journeyDate: "2026-08-15",
    journeyTime: "09:30",
    vehicle: "Innova Crysta",
    driver: "Rajesh",
    totalAmount: 6500,
    advanceAmount: 2000,
    paymentMethod: "UPI",
    bookingStatus: "Confirmed",
    notes: "Customer requested AC."
  },

  {
    id: 1002,
    customerName: "Aman Verma",
    phone: "9876501234",
    pickup: "Chandigarh",
    drop: "Kasol",
    journeyDate: "2026-08-18",
    journeyTime: "08:00",
    vehicle: "Ertiga",
    driver: "Suresh",
    totalAmount: 4800,
    advanceAmount: 1000,
    paymentMethod: "Cash",
    bookingStatus: "Pending",
    notes: ""
  }
];