import { Ubuntu_Sans, Ubuntu_Sans_Mono } from "next/font/google";

const bodyFont = Ubuntu_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const monoFont = Ubuntu_Sans_Mono({
  subsets: ["latin"],
  variable: "--font-mono-face",
  display: "swap",
});

export const fontVariables = `${bodyFont.variable} ${monoFont.variable}`;
