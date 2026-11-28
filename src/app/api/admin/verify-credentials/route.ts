import { compare } from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";

/**
 * Production credential verification endpoint
 * Uses bcrypt for secure password hashing
 */
export async function POST(request: NextRequest) {
  try {
    const credentials: unknown = await request.json().catch(() => null);
    if (
      !credentials ||
      typeof credentials !== "object" ||
      !("username" in credentials) ||
      typeof credentials.username !== "string" ||
      !credentials.username ||
      !("password" in credentials) ||
      typeof credentials.password !== "string" ||
      !credentials.password
    ) {
      return NextResponse.json(
        { valid: false, error: "Missing credentials" },
        { status: 400 }
      );
    }

    const { username, password } = credentials;
    const ADMIN_USERNAME = process.env.ADMIN_USERNAME;
    const ADMIN_PASSWORD_HASH = process.env.ADMIN_PASSWORD_HASH;

    if (!ADMIN_USERNAME || !ADMIN_PASSWORD_HASH) {
      console.error(
        "Missing environment variables: ADMIN_USERNAME or ADMIN_PASSWORD_HASH"
      );
      return NextResponse.json(
        { valid: false, error: "Server configuration error" },
        { status: 500 }
      );
    }

    // Check username first
    if (username !== ADMIN_USERNAME) {
      return NextResponse.json({ valid: false });
    }

    try {
      const isValid = await compare(password, ADMIN_PASSWORD_HASH);
      return NextResponse.json({ valid: isValid });
    } catch (error) {
      console.error("Password verification error:", error);
      return NextResponse.json(
        { valid: false, error: "Verification failed" },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error("Credential verification error:", error);
    return NextResponse.json(
      { valid: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}
