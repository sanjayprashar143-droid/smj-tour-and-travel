import mongoose, {
  Schema,
  models,
  model,
} from "mongoose";

const BookingSchema = new Schema(
  {
    // =====================================================
    // BOOKING ID
    // =====================================================

    bookingId: {
      type: String,
      unique: true,
    },

    // =====================================================
    // CUSTOMER DETAILS
    // =====================================================

    name: {
      type: String,
      required: true,
    },

    phone: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      default: "",
    },

    // =====================================================
    // JOURNEY DETAILS
    // =====================================================

    pickup: {
      type: String,
      required: true,
    },

    drop: {
      type: String,
      required: true,
    },

    date: {
      type: String,
      required: true,
    },

    time: {
      type: String,
      required: true,
    },

    vehicle: {
      type: String,
      required: true,
    },

    passengers: {
      type: Number,
      default: 1,
    },

    // =====================================================
    // PAYMENT / REVENUE
    // =====================================================

    totalAmount: {
      type: Number,
      default: 0,
    },

    advanceAmount: {
      type: Number,
      default: 0,
    },

    paymentMethod: {
      type: String,
      default: "",
    },

    // =====================================================
    // MESSAGE
    // =====================================================

    message: {
      type: String,
      default: "",
    },

    // =====================================================
    // BOOKING STATUS
    // =====================================================

    status: {
      type: String,
      enum: [
        "Pending",
        "Confirmed",
        "Driver Assigned",
        "Completed",
        "Cancelled",
      ],
      default: "Pending",
    },
  },

  // =====================================================
  // TIMESTAMPS
  // =====================================================

  {
    timestamps: true,
  }
);

export default models.Booking ||
  model("Booking", BookingSchema);