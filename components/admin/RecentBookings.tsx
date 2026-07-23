export default function RecentBookings() {
  return (
    <div className="mt-8 bg-white rounded-2xl shadow-lg p-6">

      <h2 className="text-2xl font-bold mb-6">
        Recent Bookings
      </h2>

      <div className="overflow-x-auto">
        <table className="w-full">

          <thead>
            <tr className="border-b text-left">
              <th className="py-3">Customer</th>
              <th>Pickup</th>
              <th>Drop</th>
              <th>Vehicle</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>

            <tr className="border-b hover:bg-gray-50">
              <td className="py-4 font-semibold">Rahul Sharma</td>
              <td>Delhi Airport</td>
              <td>Manali</td>
              <td>Innova Crysta</td>
              <td>
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full">
                  Confirmed
                </span>
              </td>
            </tr>

            <tr className="border-b hover:bg-gray-50">
              <td className="py-4 font-semibold">Aman Verma</td>
              <td>Chandigarh</td>
              <td>Kasol</td>
              <td>Ertiga</td>
              <td>
                <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full">
                  Pending
                </span>
              </td>
            </tr>

            <tr className="hover:bg-gray-50">
              <td className="py-4 font-semibold">Rohit Singh</td>
              <td>Bhuntar Airport</td>
              <td>Kaza</td>
              <td>Scorpio N</td>
              <td>
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                  Assigned
                </span>
              </td>
            </tr>

          </tbody>

        </table>
      </div>

    </div>
  );
}