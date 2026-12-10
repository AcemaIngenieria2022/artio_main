import "./globals.css";
import { Noto_Serif } from "next/font/google";

// PENDIENTE: confirmar la fuente exacta del Figma (por ahora Noto Serif, la más parecida).
const serif = Noto_Serif({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata = {
  title: "Artio - Ebanistería",
  description: "Proyectos en madera y muebles a medida. Taller de ebanistería en Colombia con envíos nacionales.",
  icons: {
    icon: "/favicon.ico",
    apple: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={serif.variable}>
      <body>{children}</body>
    </html>
  );
}
