"use client";

import {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";

import { Driver } from "@/types/driver";
import { drivers as initialDrivers } from "@/data/drivers";

type DriverContextType = {
  drivers: Driver[];
  addDriver: (driver: Driver) => void;
  updateDriver: (driver: Driver) => void;
  deleteDriver: (id: number) => void;
};

const DriverContext = createContext<DriverContextType | undefined>(
  undefined
);

export function DriverProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [drivers, setDrivers] = useState<Driver[]>(initialDrivers);

  const addDriver = (driver: Driver) => {
    setDrivers((prev) => [...prev, driver]);
  };

  const updateDriver = (updatedDriver: Driver) => {
    setDrivers((prev) =>
      prev.map((driver) =>
        driver.id === updatedDriver.id ? updatedDriver : driver
      )
    );
  };

  const deleteDriver = (id: number) => {
    setDrivers((prev) =>
      prev.filter((driver) => driver.id !== id)
    );
  };

  return (
    <DriverContext.Provider
      value={{
        drivers,
        addDriver,
        updateDriver,
        deleteDriver,
      }}
    >
      {children}
    </DriverContext.Provider>
  );
}

export function useDrivers() {
  const context = useContext(DriverContext);

  if (!context) {
    throw new Error(
      "useDrivers must be used inside DriverProvider"
    );
  }

  return context;
}