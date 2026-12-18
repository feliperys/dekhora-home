import type { Metadata } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://dekhorahome.co"),
  title: {
    default: "dekhora home | Arquitectura interior, cocinas a medida y espacios",
    template: "%s | dekhora home",
  },
  description:
    "Dekhora Home crea arquitectura interior, cocinas a medida y carpintería arquitectónica en Barbosa, Güepsa, Tunja, Bogotá y Villa de Leyva.",
  openGraph: {
    title: "dekhora home | Arquitectura interior, cocinas a medida y espacios",
    description:
      "Dekhora Home crea arquitectura interior, cocinas a medida y carpintería arquitectónica con foco en funcionalidad, materialidad y estética atemporal.",
    type: "website",
    locale: "es_CO",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>
        <div id="app">{children}</div>
      </body>
    </html>
  );
}

