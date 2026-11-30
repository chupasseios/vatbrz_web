import { Ubuntu, Ubuntu_Sans, Ubuntu_Sans_Mono } from "next/font/google";

export const bodyFont = Ubuntu_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const displayFont = Ubuntu({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-display",
  display: "swap",
});

export const monoFont = Ubuntu_Sans_Mono({
  subsets: ["latin"],
  variable: "--font-mono-face",
  display: "swap",
});

export const fontVariables = `${bodyFont.variable} ${displayFont.variable} ${monoFont.variable}`;
