import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongoose";
import Booking from "@/models/Booking";

// =====================================================
// GET BOOKINGS
// =====================================================

export async function GET() {
  try {
    await connectDB();

    const bookings = await Booking.find().sort({
      createdAt: -1,
    });

    return NextResponse.json({
      success: true,
      bookings,
    });
  } catch (error: any) {
    console.error("GET BOOKINGS ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message:
          error?.message || "Failed to fetch bookings",
      },
      {
        status: 500,
      }
    );
  }
}

// =====================================================
// POST - CREATE NEW BOOKING
// =====================================================

export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const data = await req.json();

    const bookingId = "BK" + Date.now();

    const booking = await Booking.create({
      bookingId,

      name: data.name,

      phone: data.phone,

      email: data.email || "",

      pickup: data.pickup,

      drop: data.drop,

      date: data.date,

      time: data.time,

      vehicle: data.vehicle,

      passengers: Number(data.passengers) || 1,

      // PAYMENT DETAILS
      totalAmount: Number(data.totalAmount) || 0,

      advanceAmount:
        Number(data.advanceAmount) || 0,

      paymentMethod:
        data.paymentMethod || "",

      message: data.message || "",

      status:
        data.status || "Pending",
    });

    return NextResponse.json(
      {
        success: true,
        message:
          "Booking submitted successfully.",
        booking,
      },
      {
        status: 201,
      }
    );
  } catch (error: any) {
    console.error(
      "========== BOOKING ERROR =========="
    );
    console.error(error);
    console.error(
      "Message:",
      error?.message
    );
    console.error(
      "==================================="
    );

    return NextResponse.json(
      {
        success: false,
        message:
          error?.message ||
          "Failed to submit booking.",
      },
      {
        status: 500,
      }
    );
  }
}

// =====================================================
// PUT - UPDATE BOOKING
// =====================================================

export async function PUT(req: NextRequest) {
  try {
    await connectDB();

    const data = await req.json();

    const updatedBooking =
      await Booking.findByIdAndUpdate(
        data.id,
        {
          name: data.name,

          phone: data.phone,

          pickup: data.pickup,

          drop: data.drop,

          date: data.date,

          time: data.time,

          vehicle: data.vehicle,

          totalAmount:
            Number(data.totalAmount) || 0,

          advanceAmount:
            Number(data.advanceAmount) || 0,

          paymentMethod:
            data.paymentMethod || "",

          status:
            data.status || "Pending",

          message:
            data.message || "",
        },
        {
          new: true,
          runValidators: true,
        }
      );

    if (!updatedBooking) {
      return NextResponse.json(
        {
          success: false,
          message: "Booking not found.",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json({
      success: true,
      message:
        "Booking updated successfully.",
      booking: updatedBooking,
    });
  } catch (error: any) {
    console.error(
      "UPDATE BOOKING ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          error?.message ||
          "Failed to update booking.",
      },
      {
        status: 500,
      }
    );
  }
}

// =====================================================
// DELETE - DELETE BOOKING
// =====================================================

export async function DELETE(
  req: NextRequest
) {
  try {
    await connectDB();

    const { id } = await req.json();

    if (!id) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Booking ID is required.",
        },
        {
          status: 400,
        }
      );
    }

    const deletedBooking =
      await Booking.findByIdAndDelete(id);

    if (!deletedBooking) {
      return NextResponse.json(
        {
          success: false,
          message: "Booking not found.",
        },
        {
          status: 404,
        }
      );
    }

    return NextResponse.json({
      success: true,
      message:
        "Booking deleted successfully.",
    });
  } catch (error: any) {
    console.error(
      "DELETE BOOKING ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message:
          error?.message ||
          "Failed to delete booking.",
      },
      {
        status: 500,
      }
    );
  }
}