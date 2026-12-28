import { Barbearia, Financas, Rotas } from "@/components/ilustracoes";
import { Terreno } from "@/components/terreno";

const GITHUB = "https://github.com/jhuan-dev";
const LINKEDIN = "https://www.linkedin.com/in/jhuangraseli/";
const EMAIL = "jhuangraseli@gmail.com";
const INSTAGRAM = "https://instagram.com/jhuann_777";

const projetos = [
  {
    nome: "Controle de Viagens e Veículos",
    descricao:
      "Sistema full stack de gestão de frota: viagens, veículos, motoristas, abastecimentos e manutenções. No ar, com API e testes automatizados.",
    tecnologias: ["Node.js", "Express", "Sequelize", "PostgreSQL", "React", "Vite"],
    link: "https://controle-viagens-web.onrender.com",
    Ilustracao: Rotas,
  },
  {
    nome: "Braun Barber",
    descricao:
      "Aplicação web para barbearia, com planos e área do cliente, em desenvolvimento.",
    tecnologias: ["Next.js", "React", "TypeScript", "Tailwind", "Supabase"],
    link: null,
    Ilustracao: Barbearia,
  },
  {
    nome: "Finance App",
    descricao:
      "Aplicação de controle financeiro pessoal, com gráficos e banco de dados relacional.",
    tecnologias: ["Next.js", "TypeScript", "Prisma", "Recharts", "Tailwind"],
    link: null,
    Ilustracao: Financas,
  },
];

const tecnologias = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Tailwind CSS",
  "PostgreSQL",
  "Prisma",
  "Supabase",
  "Java",
  "Git e GitHub",
];

const redes = [
  { nome: "LinkedIn", href: LINKEDIN },
  { nome: "GitHub", href: GITHUB },
  { nome: "Instagram", href: INSTAGRAM },
];

const secoes = [
  { nome: "Projetos", href: "#projetos" },
  { nome: "Sobre", href: "#sobre" },
  { nome: "Contato", href: "#contato" },
];

export default function Home() {
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-10 border-b border-linha bg-fundo/80 backdrop-blur-md">
        <nav
          aria-label="Principal"
          className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"
        >
          <a href="#inicio" aria-label="Início" className="py-2 font-display text-sm">
            JG
          </a>
          <ul className="flex gap-5 text-sm text-suave sm:gap-8">
            {secoes.map((secao) => (
              <li key={secao.href}>
                <a
                  href={secao.href}
                  className="inline-block py-3 transition-colors hover:text-verde"
                >
                  {secao.nome}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main>
        <section id="inicio" className="relative min-h-svh overflow-hidden">
          <Terreno className="absolute inset-0 h-full w-full" />
          <div className="relative mx-auto max-w-6xl px-5 pt-32 pb-72 sm:px-8 sm:pt-40">
            <h1 className="entrada font-display text-[clamp(2.75rem,7.6vw,5.75rem)] leading-[1.12] tracking-tight">
              Jhuan
              <br />
              Graseli
            </h1>
            <p className="entrada mt-7 max-w-lg text-lg leading-relaxed text-suave [animation-delay:120ms]">
              Desenvolvedor em formação, estudante de Ciência da Computação na
              Unochapecó e Suporte de TI na Cooperalfa, em Chapecó/SC.
            </p>
            <div className="entrada mt-9 flex flex-wrap gap-3 [animation-delay:220ms]">
              <a href="#projetos" className="botao bg-verde text-fundo hover:bg-texto">
                Ver projetos
              </a>
              <a
                href={GITHUB}
                target="_blank"
                className="botao bg-linha text-texto hover:bg-linha-forte"
              >
                GitHub
              </a>
            </div>
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-fundo to-transparent" />
        </section>

        <section id="projetos" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
          <h2 className="font-display text-2xl sm:text-4xl">Projetos</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {projetos.map(({ Ilustracao, ...projeto }, i) => (
              <article
                key={projeto.nome}
                className={`revelar painel flex flex-col ${
                  i === 0 ? "md:col-span-2 md:grid md:grid-cols-2" : ""
                }`}
              >
                <div
                  className={`m-px h-52 overflow-hidden ${
                    i === 0 ? "md:order-last md:h-auto" : ""
                  }`}
                >
                  <Ilustracao />
                </div>
                <div className={`flex flex-col p-6 sm:p-8 ${i === 0 ? "md:py-14" : ""}`}>
                  <h3
                    className={`text-balance font-semibold tracking-tight ${
                      i === 0 ? "text-2xl sm:text-3xl" : "text-2xl"
                    }`}
                  >
                    {projeto.nome}
                  </h3>
                  <p className="mt-4 leading-relaxed text-suave">{projeto.descricao}</p>
                  <ul className="mt-6 flex flex-wrap gap-x-4 gap-y-1 text-sm text-texto">
                    {projeto.tecnologias.map((tecnologia) => (
                      <li key={tecnologia}>{tecnologia}</li>
                    ))}
                  </ul>
                  {projeto.link && (
                    <a
                      href={projeto.link}
                      target="_blank"
                      className="botao mt-8 self-start bg-verde text-fundo hover:bg-texto"
                    >
                      Ver projeto no ar
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="sobre" className="border-y border-linha bg-superficie">
          <div className="mx-auto grid max-w-6xl gap-14 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-[3fr_2fr] lg:gap-20">
            <div className="revelar">
              <h2 className="font-display text-2xl sm:text-4xl">Sobre mim</h2>
              <p className="mt-8 text-xl leading-relaxed text-pretty sm:text-2xl sm:leading-relaxed">
                No dia a dia, resolvo problemas de tecnologia para pessoas reais
                — e é essa vivência que levo para o desenvolvimento: construir
                sistemas que funcionam de verdade, para quem vai usar.
              </p>
              <p className="mt-6 max-w-xl leading-relaxed text-suave">
                Trabalho com Suporte de TI na Cooperalfa e curso Ciência da
                Computação na Unochapecó. Atualmente estudo Java orientado a
                objetos e construo projetos web com React e Node.js.
              </p>
            </div>
            <div className="revelar">
              <h3 className="text-lg font-semibold">Tecnologias</h3>
              <ul className="mt-5 grid grid-cols-2 gap-x-6">
                {tecnologias.map((tecnologia) => (
                  <li key={tecnologia} className="border-t border-linha-forte py-3 text-suave">
                    {tecnologia}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer id="contato" className="mx-auto max-w-6xl px-5 pt-24 pb-10 sm:px-8 sm:pt-32">
        <h2 className="revelar font-display text-2xl leading-snug sm:text-4xl sm:leading-snug">
          Vamos conversar
        </h2>
        <a
          href={`mailto:${EMAIL}`}
          className="mt-8 inline-block py-2 text-xl text-verde underline decoration-verde/40 underline-offset-8 transition-colors hover:decoration-verde sm:text-3xl"
        >
          {EMAIL}
        </a>
        <ul className="mt-8 flex flex-wrap gap-3">
          {redes.map((rede) => (
            <li key={rede.nome}>
              <a
                href={rede.href}
                target="_blank"
                className="botao bg-linha text-texto hover:bg-linha-forte"
              >
                {rede.nome}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-24 border-t border-linha pt-6 text-sm text-suave">
          Jhuan Graseli · Chapecó/SC
        </p>
      </footer>
    </>
  );
}
