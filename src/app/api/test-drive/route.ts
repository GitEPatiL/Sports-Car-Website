import { NextResponse } from "next/server";
import { z } from "zod";

// Schema for input validation
const bookingSchema = z.object({
    name: z.string().min(2, "Name is required"),
    email: z.string().email("Invalid email address"),
    phone: z.string().min(10, "Phone number is required"),
    model: z.string(),
    date: z.string().refine((date) => new Date(date) > new Date(), {
        message: "Date must be in the future",
    }),
});

export async function POST(request: Request) {
    try {
        const body = await request.json();

        // Validate data using Zod
        const result = bookingSchema.safeParse(body);

        if (!result.success) {
            return NextResponse.json(
                { error: "Invalid data", details: result.error.format() },
                { status: 400 }
            );
        }

        const { name, model, date } = result.data;

        // Simulate database delay
        await new Promise((resolve) => setTimeout(resolve, 1000));

        // Here you would typically save to a database
        // await db.bookings.create({ ... });

        console.log(`[New Booking] ${name} booked a test drive for ${model} on ${date}`);

        return NextResponse.json(
            { message: "Booking confirmed successfully" },
            { status: 200 }
        );
    } catch (error) {
        console.error("Booking error:", error);
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}
