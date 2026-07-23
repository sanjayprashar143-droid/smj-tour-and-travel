"use client";

import { useMemo, useState } from "react";

import Sidebar from "@/components/admin/Sidebar";
import Topbar from "@/components/admin/Topbar";
import DriverStats from "@/components/admin/DriverStats";
import AddDriverModal from "@/components/admin/AddDriverModal";


import {
  useDrivers,
} from "@/context/DriverContext";

import { Driver } from "@/types/driver";

export default function DriversPage() {
  const {
    drivers,
    addDriver,
    updateDriver,
    deleteDriver,
  } = useDrivers();

  /* ==========================
      STATES
  ========================== */

  const [search, setSearch] = useState("");

  const [statusFilter, setStatusFilter] =
    useState<
      "All" |
      "Available" |
      "Busy" |
      "Off Duty"
    >("All");

  const [rowsPerPage, setRowsPerPage] =
    useState(10);

  const [currentPage, setCurrentPage] =
    useState(1);

  const [sortField, setSortField] =
    useState<
      "name" |
      "vehicleType" |
      "status"
    >("name");

  const [sortDirection, setSortDirection] =
    useState<
      "asc" |
      "desc"
    >("asc");

  const [isModalOpen, setIsModalOpen] =
    useState(false);

  const [editingDriver, setEditingDriver] =
    useState<Driver | null>(null);

  /* ==========================
      FILTER + SEARCH
  ========================== */

  const filteredDrivers = useMemo(() => {

    const keyword = search.toLowerCase();

    const filtered = drivers.filter((driver) => {

      const matchesSearch =

        driver.name
          .toLowerCase()
          .includes(keyword)

        ||

        driver.phone
          .includes(search)

        ||

        driver.vehicleType
          .toLowerCase()
          .includes(keyword)

        ||

        driver.vehicleNumber
          .toLowerCase()
          .includes(keyword)

        ||

        driver.village
          .toLowerCase()
          .includes(keyword);

      const matchesStatus =

        statusFilter === "All"

        ||

        driver.status === statusFilter;

      return (
        matchesSearch &&
        matchesStatus
      );

    });

    filtered.sort((a, b) => {

      const first =
        a[sortField];

      const second =
        b[sortField];

      if (
        typeof first === "string"
      ) {

        return sortDirection === "asc"

          ? first.localeCompare(
              second as string
            )

          : (
              second as string
            ).localeCompare(first);

      }

      return 0;

    });

    return filtered;

  }, [

    drivers,

    search,

    statusFilter,

    sortField,

    sortDirection,

  ]);
    /* ==========================
      PAGINATION
  ========================== */

  const totalPages = Math.ceil(
    filteredDrivers.length / rowsPerPage
  );

  const indexOfLastDriver =
    currentPage * rowsPerPage;

  const indexOfFirstDriver =
    indexOfLastDriver - rowsPerPage;

  const paginatedDrivers =
    filteredDrivers.slice(
      indexOfFirstDriver,
      indexOfLastDriver
    );

  /* ==========================
      SORTING
  ========================== */

  const handleSort = (
    field:
      | "name"
      | "vehicleType"
      | "status"
  ) => {

    if (sortField === field) {

      setSortDirection((prev) =>
        prev === "asc"
          ? "desc"
          : "asc"
      );

    } else {

      setSortField(field);

      setSortDirection("asc");

    }

    setCurrentPage(1);

  };

  /* ==========================
      ADD / UPDATE DRIVER
  ========================== */

  const handleSaveDriver = (
    driver: Driver
  ) => {

    if (editingDriver) {

      updateDriver(driver);

    } else {

      addDriver(driver);

    }

    setEditingDriver(null);

    setIsModalOpen(false);

  };

  /* ==========================
      EDIT DRIVER
  ========================== */

  const handleEditDriver = (
    driver: Driver
  ) => {

    setEditingDriver(driver);

    setIsModalOpen(true);

  };

  /* ==========================
      DELETE DRIVER
  ========================== */

  const handleDeleteDriver = (
    driver: Driver
  ) => {

    const confirmDelete = window.confirm(
      `Delete ${driver.name}?`
    );

    if (!confirmDelete) return;

    deleteDriver(driver.id);

  };

  /* ==========================
      EXPORT CSV
  ========================== */

  const exportCSV = () => {

    const headers = [
      "Driver",
      "Phone",
      "Village",
      "Vehicle",
      "Vehicle No",
      "Seats",
      "Rate/Day",
      "Rate/KM",
      "Status",
    ];

    const rows = filteredDrivers.map(
      (driver) => [

        driver.name,

        driver.phone,

        driver.village,

        driver.vehicleType,

        driver.vehicleNumber,

        driver.seats,

        driver.ratePerDay,

        driver.ratePerKm,

        driver.status,

      ]
    );

    const csvContent = [

      headers,

      ...rows,

    ]
      .map((e) => e.join(","))

      .join("\n");

    const blob = new Blob(
      [csvContent],
      {
        type: "text/csv;charset=utf-8;",
      }
    );

    const url =
      URL.createObjectURL(blob);

    const link =
      document.createElement("a");

    link.href = url;

    link.download =
      "drivers.csv";

    link.click();

    URL.revokeObjectURL(url);

  };

  /* ==========================
      PRINT
  ========================== */

  const printDrivers = () => {

    window.print();

  };

  return (

    <div className="flex min-h-screen bg-gray-100">

      <Sidebar />

      <main className="ml-64 flex-1 overflow-x-auto">

        <Topbar />

        <div className="p-6 max-w-full">
                    {/* ==========================
              HEADER
          ========================== */}

          <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

            <div>

              <h1 className="text-3xl font-bold text-gray-800">
                Drivers Management
              </h1>

              <p className="mt-1 text-gray-500">
                Total Drivers :{" "}
                <span className="font-semibold">
                  {drivers.length}
                </span>
              </p>

            </div>

            <div className="flex flex-wrap gap-3">

              <button
                onClick={exportCSV}
                className="rounded-xl bg-green-600 px-5 py-3 font-medium text-white transition hover:bg-green-700"
              >
                Export CSV
              </button>

              <button
                onClick={printDrivers}
                className="rounded-xl bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-700"
              >
                Print
              </button>

              <button
                onClick={() => {
                  setEditingDriver(null);
                  setIsModalOpen(true);
                }}
                className="rounded-xl bg-yellow-400 px-6 py-3 font-semibold text-black transition hover:bg-yellow-500"
              >
                + Add Driver
              </button>

            </div>

          </div>

          {/* ==========================
              DRIVER STATS
          ========================== */}

          <DriverStats drivers={drivers} />

          {/* ==========================
              SEARCH & FILTERS
          ========================== */}

          <div className="my-6 grid gap-4 lg:grid-cols-4">

            {/* Search */}

            <input
              type="text"
              placeholder="Search driver..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCurrentPage(1);
              }}
              className="rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none transition focus:border-yellow-400"
            />

            {/* Status */}

            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(
                  e.target.value as
                    | "All"
                    | "Available"
                    | "Busy"
                    | "Off Duty"
                );

                setCurrentPage(1);
              }}
              className="rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-yellow-400"
            >
              <option value="All">
                All Drivers
              </option>

              <option value="Available">
                Available
              </option>

              <option value="Busy">
                Busy
              </option>

              <option value="Off Duty">
                Off Duty
              </option>

            </select>

            {/* Rows */}

            <select
              value={rowsPerPage}
              onChange={(e) => {
                setRowsPerPage(
                  Number(e.target.value)
                );

                setCurrentPage(1);
              }}
              className="rounded-xl border border-gray-300 bg-white px-4 py-3 outline-none focus:border-yellow-400"
            >
              <option value={10}>
                10 Rows
              </option>

              <option value={25}>
                25 Rows
              </option>

              <option value={50}>
                50 Rows
              </option>

              <option value={100}>
                100 Rows
              </option>

            </select>

            <div className="flex items-center justify-end text-sm text-gray-500">

              Showing{" "}
              <span className="mx-1 font-semibold">
                {filteredDrivers.length}
              </span>

              Driver(s)

            </div>

          </div>

          {/* ==========================
              TABLE
          ========================== */}

          <div className="overflow-x-auto rounded-2xl bg-white shadow-lg">

            <table className="w-full table-auto">

              <thead className="bg-yellow-400 text-black">

                <tr>

                  <th className="p-4 text-center">
                    SR.
                  </th>

                  <th
                    onClick={() =>
                      handleSort("name")
                    }
                    className="cursor-pointer p-4 text-left select-none"
                  >
                    Driver Name{" "}

                    {sortField === "name" &&
                      (sortDirection === "asc"
                        ? " ▲"
                        : " ▼")}
                  </th>

                  <th className="p-4 text-left">
                    Phone
                  </th>

                  <th
                    onClick={() =>
                      handleSort("vehicleType")
                    }
                    className="cursor-pointer p-4 text-left select-none"
                  >
                    Vehicle{" "}

                    {sortField ===
                      "vehicleType" &&
                      (sortDirection === "asc"
                        ? " ▲"
                        : " ▼")}
                  </th>

                  <th className="p-4 text-left">
                    Vehicle No.
                  </th>

                  <th className="p-4 text-left">
                    Village
                  </th>

                  <th
                    onClick={() =>
                      handleSort("status")
                    }
                    className="cursor-pointer p-4 text-center select-none"
                  >
                    Status{" "}

                    {sortField === "status" &&
                      (sortDirection === "asc"
                        ? " ▲"
                        : " ▼")}
                  </th>

                  <th className="p-4 text-center">
                    Actions
                  </th>

                </tr>

              </thead>

              <tbody>
                                {paginatedDrivers.length > 0 ? (

                  paginatedDrivers.map(
                    (driver, index) => (

                      <tr
                        key={driver.id}
                        className="border-b transition hover:bg-gray-50"
                      >

                        <td className="p-4 text-center">

                          {indexOfFirstDriver + index + 1}

                        </td>

                        <td className="p-4">

                          <div className="font-semibold text-gray-800">

                            {driver.name}

                          </div>

                        </td>

                        <td className="p-4">

                          {driver.phone}

                        </td>

                        <td className="p-4">

                          {driver.vehicleType}

                        </td>

                        <td className="p-4">

                          {driver.vehicleNumber}

                        </td>

                        <td className="p-4">

                          {driver.village}

                        </td>

                        <td className="p-4 text-center">

                          <span
                            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold text-white ${
                              driver.status === "Available"
                                ? "bg-green-600"
                                : driver.status === "Busy"
                                ? "bg-orange-500"
                                : "bg-gray-500"
                            }`}
                          >
                            {driver.status}
                          </span>

                        </td>

                        <td className="p-4">

                          <div className="flex items-center justify-center gap-2">

                            <button
                              onClick={() =>
                                handleEditDriver(driver)
                              }
                              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
                            >
                              Edit
                            </button>

                            <button
                              onClick={() =>
                                handleDeleteDriver(driver)
                              }
                              className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700"
                            >
                              Delete
                            </button>

                          </div>

                        </td>

                      </tr>

                    )
                  )

                ) : (

                  <tr>

                    <td
                      colSpan={8}
                      className="py-12 text-center text-gray-500"
                    >

                      <div className="flex flex-col items-center gap-2">

                        <div className="text-lg font-semibold">

                          No Drivers Found

                        </div>

                        <div className="text-sm">

                          Try changing the search keyword or filters.

                        </div>

                      </div>

                    </td>

                  </tr>

                )}

              </tbody>

            </table>

          </div>
                    {/* ==========================
              PAGINATION
          ========================== */}

          <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

            <p className="text-sm text-gray-600">
              Page{" "}
              <span className="font-semibold">
                {currentPage}
              </span>{" "}
              of{" "}
              <span className="font-semibold">
                {totalPages || 1}
              </span>
            </p>

            <div className="flex items-center gap-2">

              <button
                onClick={() =>
                  setCurrentPage((prev) =>
                    Math.max(prev - 1, 1)
                  )
                }
                disabled={currentPage === 1}
                className="rounded-lg border px-4 py-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Previous
              </button>

              {Array.from(
                { length: totalPages || 1 },
                (_, i) => i + 1
              ).map((page) => (

                <button
                  key={page}
                  onClick={() =>
                    setCurrentPage(page)
                  }
                  className={`rounded-lg px-4 py-2 transition ${
                    currentPage === page
                      ? "bg-yellow-400 font-semibold text-black"
                      : "border bg-white hover:bg-gray-100"
                  }`}
                >
                  {page}
                </button>

              ))}

              <button
                onClick={() =>
                  setCurrentPage((prev) =>
                    Math.min(prev + 1, totalPages)
                  )
                }
                disabled={
                  currentPage === totalPages ||
                  totalPages === 0
                }
                className="rounded-lg border px-4 py-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Next
              </button>

            </div>

          </div>

          {/* ==========================
              ADD / EDIT MODAL
          ========================== */}

          <AddDriverModal
            isOpen={isModalOpen}
            onClose={() => {
              setIsModalOpen(false);
              setEditingDriver(null);
            }}
            onSave={handleSaveDriver}
            editingDriver={editingDriver}
          />

        </div>

      </main>

    </div>

  );

}
