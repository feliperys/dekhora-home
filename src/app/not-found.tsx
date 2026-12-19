import type { Metadata } from "next";
import NotFoundClient from "@/components/NotFoundClient";

export const metadata: Metadata = {
  title: "404 — Espacio no encontrado",
  description: "La página solicitada no se encuentra disponible en Dekhora Home.",
};

export default function NotFound() {
  return <NotFoundClient />;
}
