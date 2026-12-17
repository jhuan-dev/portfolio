const projetos = [
  {
    nome: "Controle de Viagens e Veículos",
    descricao:
      "Sistema full stack de gestão de frota: viagens, veículos, motoristas, abastecimentos e manutenções. No ar, com API e testes automatizados.",
    tecnologias: ["Node.js", "Express", "Sequelize", "PostgreSQL", "React", "Vite"],
    link: "https://controle-viagens-web.onrender.com",
  },
  {
    nome: "Braun Barber",
    descricao:
      "Aplicação web para barbearia, com planos e área do cliente, em desenvolvimento.",
    tecnologias: ["Next.js", "React", "TypeScript", "Tailwind", "Supabase"],
    link: null,
  },
  {
    nome: "Finance App",
    descricao:
      "Aplicação de controle financeiro pessoal, com gráficos e banco de dados relacional.",
    tecnologias: ["Next.js", "TypeScript", "Prisma", "Recharts", "Tailwind"],
    link: null,
  },
];

export default function Home() {
  return (
    <main className="bg-zinc-950 text-white">
      <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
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
      </section>

      <section className="mx-auto max-w-5xl px-6 py-24">
        <h2 className="text-3xl font-bold">Projetos</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {projetos.map((projeto) => (
            <article
              key={projeto.nome}
              className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6"
            >
              <h3 className="text-xl font-semibold">{projeto.nome}</h3>
              <p className="mt-3 text-sm text-zinc-400">{projeto.descricao}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {projeto.tecnologias.map((tecnologia) => (
                  <li
                    key={tecnologia}
                    className="rounded-full bg-zinc-800 px-3 py-1 text-xs text-zinc-300"
                  >
                    {tecnologia}
                  </li>
                ))}
              </ul>
              {projeto.link && (
                <a
                  href={projeto.link}
                  target="_blank"
                  className="mt-5 inline-block text-sm font-medium text-emerald-400"
                >
                  Ver projeto no ar →
                </a>
              )}
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}