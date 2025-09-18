"use client";

import AuthGuard from "@/components/AuthGuard";
import { useAuth } from "@/context/auth";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const { user } = useAuth();
  const router = useRouter();

  console.log('user', user)

  return (
    <AuthGuard>
      <div className="min-h-screen p-6 max-w-3xl mx-auto space-y-6">
        <header className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Dashboard</h1>
        </header>

        <section className="space-y-2">
          <p>Bem-vindo, <strong>{user?.name ?? "Usuário"}</strong>!</p>
          <Button
            className="rounded-2xl shadow-md px-6 py-3 text-lg"
            onClick={() => router.push("/generated-workout")}
          >
            Gerar Treino
          </Button>
        </section>
      </div>
    </AuthGuard>
  );
}
