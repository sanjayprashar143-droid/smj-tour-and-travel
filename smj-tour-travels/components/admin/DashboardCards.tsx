type DashboardCardsProps = {
  totalBookings: number;
  pendingBookings: number;
  completedBookings: number;
  totalRevenue: number;
};

export default function DashboardCards({
  totalBookings,
  pendingBookings,
  completedBookings,
  totalRevenue,
}: DashboardCardsProps) {
  const cards = [
    {
      title: "Total Bookings",
      value: totalBookings,
      color: "bg-blue-500",
      icon: "📋",
    },
    {
      title: "Pending",
      value: pendingBookings,
      color: "bg-yellow-500",
      icon: "⏳",
    },
    {
      title: "Completed",
      value: completedBookings,
      color: "bg-green-500",
      icon: "✅",
    },
    {
      title: "Revenue",
      value: `₹${totalRevenue.toLocaleString()}`,
      color: "bg-purple-500",
      icon: "💰",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-6">
      {cards.map((card) => (
        <div
          key={card.title}
          className="bg-white rounded-2xl shadow-md p-6 flex justify-between items-center"
        >
          <div>
            <p className="text-gray-500 text-sm">
              {card.title}
            </p>

            <h2 className="text-3xl font-bold mt-2">
              {card.value}
            </h2>
          </div>

          <div
            className={`${card.color} w-16 h-16 rounded-2xl flex items-center justify-center text-3xl`}
          >
            {card.icon}
          </div>
        </div>
      ))}
    </div>
  );
}