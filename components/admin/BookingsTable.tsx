import { Booking } from "@/types/booking";

type BookingsTableProps = {
  bookings: Booking[];
  onEdit: (booking: Booking) => void;
  onDelete: (id: number) => void;
  searchTerm: string;
  setSearchTerm: (value: string) => void;
};

export default function BookingsTable({
  bookings,
  onEdit,
  onDelete,
  searchTerm,
  setSearchTerm,
}: BookingsTableProps) {
  return (
    <div className="bg-white rounded-2xl shadow-md mt-6 overflow-hidden">

      {/* ================================================= */}
      {/* HEADER */}
      {/* ================================================= */}

      <div className="flex justify-between items-center p-6 border-b">

        <h2 className="text-2xl font-bold">
          Recent Bookings
        </h2>

        <input
          type="text"
          placeholder="Search Customer..."
          value={searchTerm}
          onChange={(e) =>
            setSearchTerm(e.target.value)
          }
          className="
            border
            rounded-lg
            px-4
            py-2
            w-64
            outline-none
            focus:ring-2
            focus:ring-yellow-400
          "
        />

      </div>

      {/* ================================================= */}
      {/* TABLE */}
      {/* ================================================= */}

      <div className="overflow-x-auto">

        <table className="w-full min-w-[1300px]">

          <thead className="bg-gray-100">

            <tr>

              <th className="p-4 text-left">
                ID
              </th>

              <th className="p-4 text-left">
                Customer
              </th>

              <th className="p-4 text-left">
                Phone
              </th>

              <th className="p-4 text-left">
                Pickup
              </th>

              <th className="p-4 text-left">
                Drop
              </th>

              {/* NEW TIME COLUMN */}

              <th className="p-4 text-left">
                Pickup Time
              </th>

              <th className="p-4 text-left">
                Vehicle
              </th>

              <th className="p-4 text-left">
                Amount
              </th>

              <th className="p-4 text-left">
                Status
              </th>

              <th className="p-4 text-center">
                Action
              </th>

            </tr>

          </thead>

          <tbody>

            {bookings.length > 0 ? (

              bookings.map((booking) => (

                <tr
                  key={booking.id}
                  className="border-t hover:bg-gray-50"
                >

                  {/* ID */}

                  <td className="p-4">
                    #{booking.id}
                  </td>

                  {/* CUSTOMER */}

                  <td className="p-4 font-medium">
                    {booking.customerName}
                  </td>

                  {/* PHONE */}

                  <td className="p-4">
                    {booking.phone}
                  </td>

                  {/* PICKUP */}

                  <td className="p-4">
                    {booking.pickup}
                  </td>

                  {/* DROP */}

                  <td className="p-4">
                    {booking.drop}
                  </td>

                  {/* ================================================= */}
                  {/* PICKUP TIME */}
                  {/* ================================================= */}

                  <td className="p-4 font-semibold text-blue-700 whitespace-nowrap">

                    🕐{" "}

                    {booking.journeyTime
                      ? booking.journeyTime
                      : "—"}

                  </td>

                  {/* VEHICLE */}

                  <td className="p-4">
                    {booking.vehicle}
                  </td>

                  {/* AMOUNT */}

                  <td className="p-4 font-semibold">
                    ₹{booking.totalAmount}
                  </td>

                  {/* STATUS */}

                  <td className="p-4">

                    <span
                      className={`
                        px-3
                        py-1
                        rounded-full
                        text-sm
                        ${
                          booking.bookingStatus ===
                          "Confirmed"
                            ? "bg-green-100 text-green-700"
                            : booking.bookingStatus ===
                              "Completed"
                            ? "bg-blue-100 text-blue-700"
                            : booking.bookingStatus ===
                              "Cancelled"
                            ? "bg-red-100 text-red-700"
                            : "bg-yellow-100 text-yellow-700"
                        }
                      `}
                    >
                      {booking.bookingStatus}
                    </span>

                  </td>

                  {/* ACTION */}

                  <td className="p-4">

                    <div className="flex justify-center gap-2">

                      <button
                        onClick={() =>
                          onEdit(booking)
                        }
                        className="
                          bg-blue-500
                          hover:bg-blue-600
                          text-white
                          px-4
                          py-2
                          rounded-lg
                        "
                      >
                        Edit
                      </button>

                      <button
                        onClick={() =>
                          onDelete(booking.id)
                        }
                        className="
                          bg-red-500
                          hover:bg-red-600
                          text-white
                          px-4
                          py-2
                          rounded-lg
                        "
                      >
                        Delete
                      </button>

                    </div>

                  </td>

                </tr>

              ))

            ) : (

              <tr>

                <td
                  colSpan={10}
                  className="
                    text-center
                    py-8
                    text-gray-500
                  "
                >
                  No bookings found.
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}