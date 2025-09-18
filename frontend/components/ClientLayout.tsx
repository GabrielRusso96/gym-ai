"use client"; 

import Navbar from "@/components/Navbar";
import { useAuth } from "@/context/auth";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const { token } = useAuth();

  return (
    <>
      {token && <Navbar />}
      <main className="p-6">{children}</main>
    </>
  );
}
