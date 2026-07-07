export default function Reviews() {
  const reviews = [
    {
      name: "Rahul Sharma",
      location: "Delhi",
      review:
        "Excellent taxi service! Driver was very friendly and the journey was smooth. Highly recommended.",
    },
    {
      name: "Priya Verma",
      location: "Chandigarh",
      review:
        "Very professional service. Clean vehicle, on-time pickup, and reasonable price.",
    },
    {
      name: "Amit Kumar",
      location: "Jaipur",
      review:
        "We enjoyed our Kullu-Manali trip. Thank you SMJ Tour & Travels for making our vacation memorable.",
    },
  ];

  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-4">
          What Our Customers Say
        </h2>

        <p className="text-center text-gray-600 mb-10">
          Trusted by travelers from all over India.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition"
            >
              <div className="text-yellow-500 text-xl mb-3">
                ⭐⭐⭐⭐⭐
              </div>

              <p className="text-gray-700 italic">
                "{review.review}"
              </p>

              <div className="mt-5">
                <h3 className="font-bold text-lg">
                  {review.name}
                </h3>

                <p className="text-gray-500">
                  {review.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}