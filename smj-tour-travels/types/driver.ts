export type Driver = {
  id: number;

  name: string;
  phone: string;

  village: string;

  vehicleType: string;
  vehicleNumber: string;

  seats: number;

  ratePerDay: number;
  ratePerKm: number;

  status: "Available" | "Busy" | "Off Duty";

  rcExpiry: string;
  insuranceExpiry: string;
  permitExpiry: string;

  notes: string;
};