import { NextResponse } from "next/server";

const FORMSPREE_ENDPOINT = process.env.FORMSPREE_ENDPOINT;

export async function POST(request: Request) {
  const { name, email, message } = await request.json().catch(() => ({
    name: "",
    email: "",
    message: "",
  }));

  if (!name || !email || !message) {
    return NextResponse.json(
      { error: "Please provide a name, email, and message." },
      { status: 422 },
    );
  }

  if (!FORMSPREE_ENDPOINT) {
    return NextResponse.json(
      { error: "Contact form service is not configured." },
      { status: 503 },
    );
  }

  try {
    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ name, email, message }),
      cache: "no-store",
    });

    if (!response.ok) {
      const data = await response.json().catch(() => ({}));
      throw new Error((data as { error?: string }).error ?? "Failed to submit the form.");
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unexpected error submitting the form." },
      { status: 502 },
    );
  }
}
