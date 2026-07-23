"use client";

import { Driver } from "@/types/driver";

type DriverStatsProps = {
  drivers: Driver[];
};

export default function DriverStats({
  drivers,
}: DriverStatsProps) {
  const totalDrivers = drivers.length;

  const availableDrivers = drivers.filter(
    (driver) => driver.status === "Available"
  ).length;

  const busyDrivers = drivers.filter(
    (driver) => driver.status === "Busy"
  ).length;

  const offDutyDrivers = drivers.filter(
    (driver) => driver.status === "Off Duty"
  ).length;

  const cards = [
    {
      title: "Total Drivers",
      value: totalDrivers,
      emoji: "👨",
      bg: "bg-blue-100",
      text: "text-blue-700",
    },
    {
      title: "Available",
      value: availableDrivers,
      emoji: "✅",
      bg: "bg-green-100",
      text: "text-green-700",
    },
    {
      title: "Busy",
      value: busyDrivers,
      emoji: "🚕",
      bg: "bg-red-100",
      text: "text-red-700",
    },
    {
      title: "Off Duty",
      value: offDutyDrivers,
      emoji: "🌙",
      bg: "bg-yellow-100",
      text: "text-yellow-700",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 mb-8 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <div
          key={card.title}
          className={`${card.bg} rounded-2xl p-6 shadow-md`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-sm font-medium ${card.text}`}>
                {card.title}
              </p>

              <h2 className="mt-2 text-4xl font-bold text-gray-800">
                {card.value}
              </h2>
            </div>

            <div className="text-5xl">
              {card.emoji}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}