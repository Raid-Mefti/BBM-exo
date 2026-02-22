import { NextResponse } from "next/server";

interface SubmitRequestBody {
  name?: string;
  email?: string;
}

interface ApiResponse {
  message: string;
  data?: {
    name: string;
    email: string;
  };
}

export async function POST(request: Request) {
  try {
    const body: SubmitRequestBody = await request.json();
    const { name, email } = body;

    // Validation
    if (!name || !email) {
      return NextResponse.json<ApiResponse>(
        { message: "All fields are required." },
        { status: 400 }
      );
    }

    // Trim whitespace
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !trimmedEmail) {
      return NextResponse.json<ApiResponse>(
        { message: "Fields cannot be empty." },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      return NextResponse.json<ApiResponse>(
        { message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    // Simulate processing delay (e.g., saving to database)
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Here you would typically save to a database
    // For example: await saveToDatabase({ name: trimmedName, email: trimmedEmail });

    return NextResponse.json<ApiResponse>(
      {
        message: "Form submitted successfully!",
        data: { name: trimmedName, email: trimmedEmail },
      },
      { status: 200 }
    );
  } catch (error: unknown) {
    console.error("Form submission error:", error);
    return NextResponse.json<ApiResponse>(
      {
        message:
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again later.",
      },
      { status: 500 }
    );
  }
}