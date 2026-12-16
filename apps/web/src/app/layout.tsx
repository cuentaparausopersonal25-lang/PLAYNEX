import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "PLAYNEX — Your Gaming Universe", description: "Tu centro de operaciones gamer." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="es"><body>{children}</body></html>; }
