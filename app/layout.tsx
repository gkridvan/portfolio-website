import type { Metadata } from "next";
import "./globals.css";
import { TransitionProvider } from "./providers/TransitionProvider";
import HexagonTransitionOverlay from "./components/transitions/HexagonTransitionOverlay";

export const metadata: Metadata = {
  title: "Portfolio - Ridvan",
  description: "Full Stack Developer Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <TransitionProvider>
          <HexagonTransitionOverlay />
          {children}
        </TransitionProvider>
      </body>
    </html>
  );
}
