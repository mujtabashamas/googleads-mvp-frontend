import { NextResponse } from "next/server";

export async function POST(req) {
  // Parse request body if needed
  const body = await req.json();
  const { token } = body;
  // console.log(token);
  if (!token) {
    return NextResponse.json(
      {
        data: false,
        message: "Token is required",
        error: true,
      },
      { status: 400 }
    );
  }

  // Set the cookie with the token
  const response = NextResponse.json({
    data: true,
    message: "Cookie set successfully",
    error: false,
  });

  response.cookies.set("auth_token", token, {
    // domain:
    //   process.env.NEXT_PUBLIC_ENVIROMENT === "dev"
    //     ? "localhost"
    //     : "example.com",
    domain: "localhost",
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  return response;
}