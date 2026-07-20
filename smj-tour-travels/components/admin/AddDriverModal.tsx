"use client";

import { useState } from "react";
import { Driver } from "@/types/driver";

type AddDriverModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSave: (driver: Driver) => void;
};

export default function AddDriverModal({
  isOpen,
  onClose,
  onSave,
}: AddDriverModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [village, setVillage] = useState("");
  const [vehicleType, setVehicleType] = useState("");
  const [vehicleNumber, setVehicleNumber] = useState("");
  const [seats, setSeats] = useState("");
  const [ratePerDay, setRatePerDay] = useState("");
  const [ratePerKm, setRatePerKm] = useState("");
  const [status, setStatus] = useState<"Available" | "Busy" | "Off Duty">(
    "Available"
  );
  const [rcExpiry, setRcExpiry] = useState("");
  const [insuranceExpiry, setInsuranceExpiry] = useState("");
  const [permitExpiry, setPermitExpiry] = useState("");
  const [notes, setNotes] = useState("");

  if (!isOpen) return null;

  const handleSave = () => {
    const driver: Driver = {
      id: Date.now(),
      name,
      phone,
      village,
      vehicleType,
      vehicleNumber,
      seats: Number(seats),
      ratePerDay: Number(ratePerDay),
      ratePerKm: Number(ratePerKm),
      status,
      rcExpiry,
      insuranceExpiry,
      permitExpiry,
      notes,
    };

    onSave(driver);

    setName("");
    setPhone("");
    setVillage("");
    setVehicleType("");
    setVehicleNumber("");
    setSeats("");
    setRatePerDay("");
    setRatePerKm("");
    setStatus("Available");
    setRcExpiry("");
    setInsuranceExpiry("");
    setPermitExpiry("");
    setNotes("");

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-8 shadow-xl">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-3xl font-bold">
            👨 Add Driver Partner
          </h2>

          <button
            onClick={onClose}
            className="text-3xl text-gray-500 hover:text-red-500"
          >
            ×
          </button>
        </div>

        <div className="grid grid-cols-2 gap-6">

          <input
            type="text"
            placeholder="Driver Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded-lg border p-3"
          />

          <input
            type="text"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="rounded-lg border p-3"
          />

          <input
            type="text"
            placeholder="Village"
            value={village}
            onChange={(e) => setVillage(e.target.value)}
            className="rounded-lg border p-3"
          />

          <input
            type="text"
            placeholder="Vehicle Type"
            value={vehicleType}
            onChange={(e) => setVehicleType(e.target.value)}
            className="rounded-lg border p-3"
          />

          <input
            type="text"
            placeholder="Vehicle Number"
            value={vehicleNumber}
            onChange={(e) => setVehicleNumber(e.target.value)}
            className="rounded-lg border p-3"
          />

          <input
            type="number"
            placeholder="Seats"
            value={seats}
            onChange={(e) => setSeats(e.target.value)}
            className="rounded-lg border p-3"
          />
                    <input
            type="number"
            placeholder="Rate Per Day"
            value={ratePerDay}
            onChange={(e) => setRatePerDay(e.target.value)}
            className="rounded-lg border p-3"
          />

          <input
            type="number"
            placeholder="Rate Per KM"
            value={ratePerKm}
            onChange={(e) => setRatePerKm(e.target.value)}
            className="rounded-lg border p-3"
          />

          <select
            value={status}
            onChange={(e) =>
              setStatus(e.target.value as "Available" | "Busy" | "Off Duty")
            }
            className="rounded-lg border p-3"
          >
            <option value="Available">Available</option>
            <option value="Busy">Busy</option>
            <option value="Off Duty">Off Duty</option>
          </select>

          <input
            type="date"
            value={rcExpiry}
            onChange={(e) => setRcExpiry(e.target.value)}
            className="rounded-lg border p-3"
          />

          <input
            type="date"
            value={insuranceExpiry}
            onChange={(e) => setInsuranceExpiry(e.target.value)}
            className="rounded-lg border p-3"
          />

          <input
            type="date"
            value={permitExpiry}
            onChange={(e) => setPermitExpiry(e.target.value)}
            className="rounded-lg border p-3"
          />

          <textarea
            placeholder="Notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="col-span-2 rounded-lg border p-3"
            rows={4}
          />
        </div>

        <div className="mt-8 flex justify-end gap-4">
          <button
            onClick={onClose}
            className="rounded-lg border border-gray-300 px-6 py-3 hover:bg-gray-100"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="rounded-lg bg-yellow-400 px-6 py-3 font-semibold hover:bg-yellow-500"
          >
            Save Driver
          </button>
        </div>
      </div>
    </div>
  );
}