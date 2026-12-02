import { NextRequest, NextResponse } from "next/server";

import {
  HONEYPOT_HEADERS,
  HONEYPOT_PATH,
  buildBotDecoy,
  classifyClient,
  isSensitivePath,
  sanitizeProbePath,
} from "@/lib/honeypot";

// Add your IP address here - you can find it by visiting https://whatismyipaddress.com/
const ALLOWED_IPS = [
  "127.0.0.1", // localhost
  "::1", // localhost IPv6
  "182.253.135.223",
  "103.19.110.25",
  // 'YOUR_IP_ADDRESS_HERE'
];

function applyHoneypotHeaders(response: NextResponse): NextResponse {
  for (const [key, value] of Object.entries(HONEYPOT_HEADERS)) {
    response.headers.set(key, value);
  }
  return response;
}

export function proxy(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith("/playground/vscode-clone")) {
    const clientIP = getClientIP(request);

    if (!ALLOWED_IPS.includes(clientIP)) {
      return new NextResponse("Access Denied: Unauthorized IP", {
        status: 403,
        headers: {
          "Content-Type": "text/plain",
        },
      });
    }
  }

  const pathname = request.nextUrl.pathname;

  if (pathname.toLowerCase().startsWith(HONEYPOT_PATH)) {
    return applyHoneypotHeaders(NextResponse.next());
  }

  if (isSensitivePath(pathname)) {
    if (classifyClient(request.headers) === "bot") {
      const decoy = buildBotDecoy(pathname);
      return new NextResponse(decoy.body, {
        status: decoy.status,
        headers: {
          "Content-Type": decoy.contentType,
          ...HONEYPOT_HEADERS,
        },
      });
    }

    const redirectUrl = new URL(HONEYPOT_PATH, request.url);
    redirectUrl.searchParams.set("probe", sanitizeProbePath(pathname));
    return applyHoneypotHeaders(NextResponse.redirect(redirectUrl));
  }

  return NextResponse.next();
}

function getClientIP(request: NextRequest): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const realIP = request.headers.get("x-real-ip");
  const clientIP = request.headers.get("x-client-ip");

  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }

  if (realIP) {
    return realIP;
  }

  if (clientIP) {
    return clientIP;
  }

  return "unknown";
}

export const config = {
  matcher: [
    "/playground/clock/:path*",
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};
