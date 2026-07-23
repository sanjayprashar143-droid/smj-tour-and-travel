"use client";

import { useEffect, useState } from "react";
import { Driver } from "@/types/driver";

type AddDriverModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSave: (driver: Driver) => void;
  editingDriver: Driver | null;
};

export default function AddDriverModal({
  isOpen,
  onClose,
  onSave,
  editingDriver,
}: AddDriverModalProps) {
  // ==========================
  // Form States
  // ==========================

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [village, setVillage] = useState("");
  const [vehicleType, setVehicleType] = useState("");
  const [vehicleNumber, setVehicleNumber] = useState("");
  const [seats, setSeats] = useState("");
  const [ratePerDay, setRatePerDay] = useState("");
  const [ratePerKm, setRatePerKm] = useState("");

  const [status, setStatus] = useState<
    "Available" | "Busy" | "Off Duty"
  >("Available");

  const [rcExpiry, setRcExpiry] = useState("");
  const [insuranceExpiry, setInsuranceExpiry] = useState("");
  const [permitExpiry, setPermitExpiry] = useState("");
  const [notes, setNotes] = useState("");

  // ==========================
  // Validation Errors
  // ==========================

  const [errors, setErrors] = useState({
    name: "",
    phone: "",
    village: "",
    vehicleType: "",
    vehicleNumber: "",
    seats: "",
    ratePerDay: "",
    ratePerKm: "",
  });

  // ==========================
  // Edit Driver
  // ==========================

  useEffect(() => {
    if (editingDriver) {
      setName(editingDriver.name);
      setPhone(editingDriver.phone);
      setVillage(editingDriver.village);
      setVehicleType(editingDriver.vehicleType);
      setVehicleNumber(editingDriver.vehicleNumber);
      setSeats(editingDriver.seats.toString());
      setRatePerDay(editingDriver.ratePerDay.toString());
      setRatePerKm(editingDriver.ratePerKm.toString());

      setStatus(editingDriver.status);

      setRcExpiry(editingDriver.rcExpiry);
      setInsuranceExpiry(editingDriver.insuranceExpiry);
      setPermitExpiry(editingDriver.permitExpiry);

      setNotes(editingDriver.notes);

      setErrors({
        name: "",
        phone: "",
        village: "",
        vehicleType: "",
        vehicleNumber: "",
        seats: "",
        ratePerDay: "",
        ratePerKm: "",
      });
          } else {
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

      setErrors({
        name: "",
        phone: "",
        village: "",
        vehicleType: "",
        vehicleNumber: "",
        seats: "",
        ratePerDay: "",
        ratePerKm: "",
      });
    }
  }, [editingDriver, isOpen]);

  if (!isOpen) return null;

  // ==========================
  // Save Driver
  // ==========================

  const handleSave = () => {
    const newErrors = {
      name: "",
      phone: "",
      village: "",
      vehicleType: "",
      vehicleNumber: "",
      seats: "",
      ratePerDay: "",
      ratePerKm: "",
    };

    // Driver Name
    if (!name.trim()) {
      newErrors.name = "Driver Name is required";
    } else if (name.trim().length < 3) {
      newErrors.name = "Minimum 3 characters required";
    }

    // Phone
    if (!phone.trim()) {
      newErrors.phone = "Phone Number is required";
    } else if (!/^[0-9]{10}$/.test(phone)) {
      newErrors.phone = "Phone Number must be 10 digits";
    }

    // Village
    if (!village.trim()) {
      newErrors.village = "Village is required";
    }

    // Vehicle Type
    if (!vehicleType.trim()) {
      newErrors.vehicleType = "Vehicle Type is required";
    }

    // Vehicle Number
    if (!vehicleNumber.trim()) {
      newErrors.vehicleNumber = "Vehicle Number is required";
    }

    // Seats
    if (!seats) {
      newErrors.seats = "Seats are required";
    } else if (Number(seats) <= 0) {
      newErrors.seats = "Seats must be greater than 0";
    }

    // Rate Per Day
    if (!ratePerDay) {
      newErrors.ratePerDay = "Rate Per Day is required";
    } else if (Number(ratePerDay) <= 0) {
      newErrors.ratePerDay =
        "Rate Per Day must be greater than 0";
    }

    // Rate Per KM
    if (!ratePerKm) {
      newErrors.ratePerKm = "Rate Per KM is required";
    } else if (Number(ratePerKm) <= 0) {
      newErrors.ratePerKm =
        "Rate Per KM must be greater than 0";
    }

    setErrors(newErrors);

    if (
      Object.values(newErrors).some(
        (error) => error !== ""
      )
    ) {
      return;
    }

    const driver: Driver = {
      id: editingDriver
        ? editingDriver.id
        : Date.now(),

      name: name.trim(),
      phone: phone.trim(),
      village: village.trim(),
      vehicleType: vehicleType.trim(),
      vehicleNumber: vehicleNumber.trim(),

      seats: Number(seats),
      ratePerDay: Number(ratePerDay),
      ratePerKm: Number(ratePerKm),

      status,

      rcExpiry,
      insuranceExpiry,
      permitExpiry,

      notes: notes.trim(),
    };

    onSave(driver);

    onClose();
  };
    return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-2xl">

        {/* Header */}

        <div className="flex items-center justify-between border-b px-8 py-5">
          <h2 className="text-2xl font-bold text-gray-800">
            {editingDriver
              ? "✏️ Edit Driver Partner"
              : "👨 Add Driver Partner"}
          </h2>

          <button
            onClick={onClose}
            className="text-3xl font-bold text-gray-500 hover:text-red-600"
          >
            ×
          </button>
        </div>

        {/* Body */}

        <div className="grid grid-cols-1 gap-5 p-8 md:grid-cols-2">

          {/* Driver Name */}

          <div>
            <label className="mb-2 block font-medium">
              Driver Name *
            </label>

            <input
              type="text"
              placeholder="Enter Driver Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={`w-full rounded-lg border px-4 py-3 outline-none transition

              ${
                errors.name
                  ? "border-red-500"
                  : "border-gray-300"
              }

              focus:border-yellow-500`}
            />

            {errors.name && (
              <p className="mt-1 text-sm text-red-500">
                {errors.name}
              </p>
            )}
          </div>

          {/* Phone */}

          <div>
            <label className="mb-2 block font-medium">
              Phone Number *
            </label>

            <input
              type="text"
              placeholder="9876543210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className={`w-full rounded-lg border px-4 py-3 outline-none transition

              ${
                errors.phone
                  ? "border-red-500"
                  : "border-gray-300"
              }

              focus:border-yellow-500`}
            />

            {errors.phone && (
              <p className="mt-1 text-sm text-red-500">
                {errors.phone}
              </p>
            )}
          </div>

          {/* Village */}

          <div>
            <label className="mb-2 block font-medium">
              Village *
            </label>

            <input
              type="text"
              placeholder="Village Name"
              value={village}
              onChange={(e) =>
                setVillage(e.target.value)
              }
              className={`w-full rounded-lg border px-4 py-3 outline-none transition

              ${
                errors.village
                  ? "border-red-500"
                  : "border-gray-300"
              }

              focus:border-yellow-500`}
            />

            {errors.village && (
              <p className="mt-1 text-sm text-red-500">
                {errors.village}
              </p>
            )}
          </div>

          {/* Vehicle Type */}

          <div>
            <label className="mb-2 block font-medium">
              Vehicle Type *
            </label>

            <input
              type="text"
              placeholder="Scorpio / Innova / Ertiga"
              value={vehicleType}
              onChange={(e) =>
                setVehicleType(e.target.value)
              }
              className={`w-full rounded-lg border px-4 py-3 outline-none transition

              ${
                errors.vehicleType
                  ? "border-red-500"
                  : "border-gray-300"
              }

              focus:border-yellow-500`}
            />

            {errors.vehicleType && (
              <p className="mt-1 text-sm text-red-500">
                {errors.vehicleType}
              </p>
            )}
          </div>
                    {/* Vehicle Number */}

          <div>
            <label className="mb-2 block font-medium">
              Vehicle Number *
            </label>

            <input
              type="text"
              placeholder="HP34A1234"
              value={vehicleNumber}
              onChange={(e) =>
                setVehicleNumber(e.target.value.toUpperCase())
              }
              className={`w-full rounded-lg border px-4 py-3 outline-none transition
              ${
                errors.vehicleNumber
                  ? "border-red-500"
                  : "border-gray-300"
              }
              focus:border-yellow-500`}
            />

            {errors.vehicleNumber && (
              <p className="mt-1 text-sm text-red-500">
                {errors.vehicleNumber}
              </p>
            )}
          </div>

          {/* Seats */}

          <div>
            <label className="mb-2 block font-medium">
              Seats *
            </label>

            <input
              type="number"
              placeholder="7"
              value={seats}
              onChange={(e) => setSeats(e.target.value)}
              className={`w-full rounded-lg border px-4 py-3 outline-none transition
              ${
                errors.seats
                  ? "border-red-500"
                  : "border-gray-300"
              }
              focus:border-yellow-500`}
            />

            {errors.seats && (
              <p className="mt-1 text-sm text-red-500">
                {errors.seats}
              </p>
            )}
          </div>

          {/* Rate Per Day */}

          <div>
            <label className="mb-2 block font-medium">
              Rate Per Day *
            </label>

            <input
              type="number"
              placeholder="3500"
              value={ratePerDay}
              onChange={(e) => setRatePerDay(e.target.value)}
              className={`w-full rounded-lg border px-4 py-3 outline-none transition
              ${
                errors.ratePerDay
                  ? "border-red-500"
                  : "border-gray-300"
              }
              focus:border-yellow-500`}
            />

            {errors.ratePerDay && (
              <p className="mt-1 text-sm text-red-500">
                {errors.ratePerDay}
              </p>
            )}
          </div>

          {/* Rate Per KM */}

          <div>
            <label className="mb-2 block font-medium">
              Rate Per KM *
            </label>

            <input
              type="number"
              placeholder="18"
              value={ratePerKm}
              onChange={(e) => setRatePerKm(e.target.value)}
              className={`w-full rounded-lg border px-4 py-3 outline-none transition
              ${
                errors.ratePerKm
                  ? "border-red-500"
                  : "border-gray-300"
              }
              focus:border-yellow-500`}
            />

            {errors.ratePerKm && (
              <p className="mt-1 text-sm text-red-500">
                {errors.ratePerKm}
              </p>
            )}
          </div>

          {/* Status */}

          <div>
            <label className="mb-2 block font-medium">
              Status
            </label>

            <select
              value={status}
              onChange={(e) =>
                setStatus(
                  e.target.value as
                    | "Available"
                    | "Busy"
                    | "Off Duty"
                )
              }
              className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-yellow-500 outline-none"
            >
              <option value="Available">Available</option>
              <option value="Busy">Busy</option>
              <option value="Off Duty">Off Duty</option>
            </select>
          </div>

          {/* RC Expiry */}

          <div>
            <label className="mb-2 block font-medium">
              RC Expiry
            </label>

            <input
              type="date"
              value={rcExpiry}
              onChange={(e) => setRcExpiry(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-yellow-500 outline-none"
            />
          </div>

          {/* Insurance Expiry */}

          <div>
            <label className="mb-2 block font-medium">
              Insurance Expiry
            </label>

            <input
              type="date"
              value={insuranceExpiry}
              onChange={(e) =>
                setInsuranceExpiry(e.target.value)
              }
              className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-yellow-500 outline-none"
            />
          </div>

          {/* Permit Expiry */}

          <div>
            <label className="mb-2 block font-medium">
              Permit Expiry
            </label>

            <input
              type="date"
              value={permitExpiry}
              onChange={(e) =>
                setPermitExpiry(e.target.value)
              }
              className="w-full rounded-lg border border-gray-300 px-4 py-3 focus:border-yellow-500 outline-none"
            />
          </div>
                    {/* Notes */}

          <div className="md:col-span-2">
            <label className="mb-2 block font-medium">
              Notes
            </label>

            <textarea
              placeholder="Additional Notes..."
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-yellow-500"
            />
          </div>

        </div>

        {/* Footer */}

        <div className="flex flex-col-reverse gap-3 border-t px-8 py-6 sm:flex-row sm:justify-end">

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-gray-300 px-6 py-3 font-medium transition hover:bg-gray-100"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleSave}
            className="rounded-lg bg-yellow-400 px-6 py-3 font-semibold text-black transition hover:bg-yellow-500"
          >
            {editingDriver
              ? "Update Driver"
              : "Save Driver"}
          </button>

        </div>

      </div>
    </div>
      );
}