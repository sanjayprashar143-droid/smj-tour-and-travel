"use client";

import { useState } from "react";

import Sidebar from "@/components/admin/Sidebar";
import Topbar from "@/components/admin/Topbar";
import AddDriverModal from "@/components/admin/AddDriverModal";

import { useDrivers } from "@/context/DriverContext";
import { Driver } from "@/types/driver";

export default function DriversPage() {
  const { drivers, addDriver } = useDrivers();

  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Sidebar />

      <main className="flex-1 ml-64 p-6">
        <Topbar />

        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              👨 Driver Partners
            </h1>

            <p className="text-gray-500 mt-2">
              Manage all your driver partners.
            </p>
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-yellow-400 hover:bg-yellow-500 transition px-5 py-3 rounded-lg font-semibold"
          >
            + Add Driver
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="text-left p-4">Driver</th>
                <th className="text-left p-4">Phone</th>
                <th className="text-left p-4">Vehicle</th>
                <th className="text-left p-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {drivers.map((driver) => (
                <tr
                  key={driver.id}
                  className="border-t hover:bg-gray-50"
                >
                  <td className="p-4 font-medium">
                    {driver.name}
                  </td>

                  <td className="p-4">
                    {driver.phone}
                  </td>

                  <td className="p-4">
                    {driver.vehicleType}
                  </td>

                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        driver.status === "Available"
                          ? "bg-green-100 text-green-700"
                          : driver.status === "Busy"
                          ? "bg-red-100 text-red-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {driver.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <AddDriverModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSave={(driver: Driver) => addDriver(driver)}
        />
      </main>
    </div>
  );
}