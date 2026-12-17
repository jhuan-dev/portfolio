export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 px-6 text-center text-white">
      <p className="text-sm uppercase tracking-widest text-emerald-400">
        Olá, eu sou
      </p>
      <h1 className="mt-4 text-5xl font-bold">Jhuan Graseli</h1>
      <p className="mt-4 max-w-xl text-lg text-zinc-400">
        Desenvolvedor em formação, estudante de Ciência da Computação na
        Unochapecó e Suporte de TI na Cooperalfa, em Chapecó/SC.
      </p>
      <div className="mt-8 flex gap-4">
        <a
          href="https://github.com/jhuan-dev"
          target="_blank"
          className="rounded-full bg-emerald-500 px-6 py-3 font-medium text-zinc-950"
        >
          GitHub
        </a>
        <a
          href="https://instagram.com/jhuann_777"
          target="_blank"
          className="rounded-full border border-zinc-700 px-6 py-3 font-medium"
        >
          Instagram
        </a>
      </div>
    </main>
  );
}