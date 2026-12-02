import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Secret Generator",
  description:
    "Generate cryptographically strong API keys, JWT secrets, OAuth tokens, hex, and base64 strings locally via the Web Crypto API.",
  alternates: {
    canonical: "/playground/secret-generator",
  },
};

export default function SecretGeneratorLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
