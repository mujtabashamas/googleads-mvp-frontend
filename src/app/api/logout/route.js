import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    // Create response object
    const response = NextResponse.json(
      { success: true, message: "Logged out successfully" },
      { status: 200 }
    );

    // Delete cookie with matching parameters
    response.cookies.delete("auth_token", {
      domain:
        process.env.NEXT_PUBLIC_ENVIROMENT === "dev"
          ? "localhost"
          : "example.com",
      path: "/",
      secure: true,
      sameSite: "lax",
    });

    response.cookies.set("auth_token", "", {
      domain:
        process.env.NEXT_PUBLIC_ENVIROMENT === "dev"
          ? "localhost"
          : "example.com",
      path: "/",
      secure: true,
      sameSite: "lax",
    });

    return response;
  } catch (error) {
    console.error("Logout error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to logout" },
      { status: 500 }
    );
  }
}