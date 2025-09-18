import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/context/auth";
import ClientLayout from "@/components/ClientLayout";

export const metadata: Metadata = {
  title: "Gym AI",
  description: "Seu treinador inteligente para academia",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-br">
      <body>
        <AuthProvider>
          <ClientLayout>
            {children}
          </ClientLayout>
        </AuthProvider>
      </body>
    </html>
  );
}
