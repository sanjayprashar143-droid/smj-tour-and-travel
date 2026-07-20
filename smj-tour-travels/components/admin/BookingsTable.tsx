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
      {/* Header */}
      <div className="flex justify-between items-center p-6 border-b">
        <h2 className="text-2xl font-bold">
          Recent Bookings
        </h2>

        <input
          type="text"
          placeholder="Search Customer..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="border rounded-lg px-4 py-2 w-64 outline-none focus:ring-2 focus:ring-yellow-400"
        />
      </div>

      {/* Table */}
      <table className="w-full">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-4 text-left">ID</th>
            <th className="p-4 text-left">Customer</th>
            <th className="p-4 text-left">Phone</th>
            <th className="p-4 text-left">Pickup</th>
            <th className="p-4 text-left">Drop</th>
            <th className="p-4 text-left">Vehicle</th>
            <th className="p-4 text-left">Amount</th>
            <th className="p-4 text-left">Status</th>
            <th className="p-4 text-center">Action</th>
          </tr>
        </thead>

        <tbody>
          {bookings.length > 0 ? (
            bookings.map((booking) => (
              <tr
                key={booking.id}
                className="border-t hover:bg-gray-50"
              >
                <td className="p-4">#{booking.id}</td>

                <td className="p-4">{booking.customerName}</td>

                <td className="p-4">{booking.phone}</td>

                <td className="p-4">{booking.pickup}</td>

                <td className="p-4">{booking.drop}</td>

                <td className="p-4">{booking.vehicle}</td>

                <td className="p-4 font-semibold">
                  ₹{booking.totalAmount}
                </td>

                <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      booking.bookingStatus === "Confirmed"
                        ? "bg-green-100 text-green-700"
                        : booking.bookingStatus === "Completed"
                        ? "bg-blue-100 text-blue-700"
                        : booking.bookingStatus === "Cancelled"
                        ? "bg-red-100 text-red-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {booking.bookingStatus}
                  </span>
                </td>

                <td className="p-4">
                  <div className="flex justify-center gap-2">
                    <button
                      onClick={() => onEdit(booking)}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => onDelete(booking.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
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
                colSpan={9}
                className="text-center py-8 text-gray-500"
              >
                No bookings found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}