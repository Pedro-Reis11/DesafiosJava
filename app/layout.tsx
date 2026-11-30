import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Java em prática | Pedro", description: "Sua trilha de 15 minutos do Java 21 ao Spring Boot." };
export default function RootLayout({children}: {children: React.ReactNode}) { return <html lang="pt-BR"><body>{children}</body></html>; }
