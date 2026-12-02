import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "IP Checker",
  description:
    "Inspect your current public IPv4 address for firewall allowlists and network debugging.",
  alternates: {
    canonical: "/playground/ip-checker",
  },
};

export default function IpCheckerLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
