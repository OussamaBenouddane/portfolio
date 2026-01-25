// src/app/fonts.ts
import localFont from "next/font/local";

export const smoochSans = localFont({
  src: [
    {
      path: "../../public/fonts/Smooch_Sans/SmoochSans-VariableFont_wght.ttf",
      style: "normal",
    },
  ],
  variable: "--font-smooch",
  display: "swap",
});

export const rubik = localFont({
  src: [
    {
      path: "../../public/fonts/Rubik/Rubik-VariableFont_wght.ttf",
      style: "normal",
    },
  ],
  variable: "--font-rubik",
});
