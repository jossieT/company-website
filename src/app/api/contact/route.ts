import { NextResponse } from "next/server";
// Import Resend for future activation
import { Resend } from "resend";

// Initialize Resend with key if present in env (e.g. process.env.RESEND_API_KEY)
const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, company, budget, description } = body;

    // Server-side validation
    if (!name || !email || !description) {
      return NextResponse.json(
        { error: "Name, Email, and Description are required parameters." },
        { status: 400 }
      );
    }

    // Log the lead data to the server terminal for debugging/monitoring
    console.log("=== NEW SYSTEM DISCOVERY LEAD ===");
    console.log(`Name: ${name}`);
    console.log(`Email: ${email}`);
    console.log(`Phone: ${phone || "N/A"}`);
    console.log(`Company: ${company || "N/A"}`);
    console.log(`Budget Range: ${budget}`);
    console.log(`Brief: ${description}`);
    console.log("=================================");

    // Simulate database / API network latency (500ms)
    await new Promise((resolve) => setTimeout(resolve, 500));

    // Production Resend Integration
    if (resend) {
      try {
        await resend.emails.send({
          from: "Systems Discovery <leads@yourdomain.com>",
          to: "hello@yourdomain.com",
          subject: `New Systems Discovery Lead: ${company || name}`,
          text: `
            Name: ${name}
            Email: ${email}
            Phone: ${phone || "N/A"}
            Company: ${company || "N/A"}
            Budget Range: ${budget}
            Brief: ${description}
          `
        });
        console.log("Resend email dispatched successfully!");
      } catch (emailErr) {
        console.error("Resend failed to dispatch:", emailErr);
        // We still return 200 to the client since we captured the data in server logs
      }
    } else {
      console.log("RESEND_API_KEY is not defined. Simulating email dispatch success locally!");
    }

    return NextResponse.json({ success: true, message: "Lead captured successfully." }, { status: 200 });
  } catch (error) {
    console.error("Error in contact API route:", error);
    return NextResponse.json({ error: "An internal server error occurred." }, { status: 500 });
  }
}
