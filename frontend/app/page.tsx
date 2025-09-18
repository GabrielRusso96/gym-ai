export default function Home() {
  return (
    <main className="min-h-screen grid place-items-center p-6">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold">Gym AI</h1>
        <p>Seu treinador inteligente para academia.</p>
        <a className="underline" href="/login">Entrar</a> &middot; <a className="underline" href="/register">Cadastrar</a>
      </div>
    </main>
  );
}
