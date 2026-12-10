import "./globals.css";
import { Montserrat } from "next/font/google";

// PENDIENTE: confirmar la fuente del Figma.
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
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
    <html lang="es" className={montserrat.variable}>
      <body>{children}</body>
    </html>
  );
}
