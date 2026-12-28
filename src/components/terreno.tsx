"use client";

import { useEffect, useRef } from "react";

const LINHAS = 44;
const COLUNAS = 96;

/** Relevo em linhas, desenhado em canvas, que reage ao ponteiro. */
export function Terreno({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const movimentoReduzido = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const ponteiro = { x: 0.68, forca: 0, alvoX: 0.68, alvoForca: 0 };
    let largura = 0;
    let altura = 0;
    let quadro = 0;
    let visivel = true;

    const desenhar = (ms: number) => {
      const t = ms / 1000;
      ponteiro.x += (ponteiro.alvoX - ponteiro.x) * 0.05;
      ponteiro.forca += (ponteiro.alvoForca - ponteiro.forca) * 0.04;

      ctx.clearRect(0, 0, largura, altura);
      ctx.lineWidth = 1;
      // Em telas estreitas o relevo começa mais abaixo, fora do texto.
      const topo = largura < 640 ? 0.66 : 0.42;

      // De trás para a frente: cada linha cobre as que estão atrás dela.
      for (let l = 0; l < LINHAS; l++) {
        const p = l / (LINHAS - 1);
        const base = altura * (topo + (1.1 - topo) * p * p);
        const escala = altura * (0.1 + 0.2 * p);
        const abertura = 1.1 + p * 0.9;

        const crista = new Path2D();
        for (let c = 0; c <= COLUNAS; c++) {
          const u = c / COLUNAS;
          const x = (0.5 + (u - 0.5) * abertura) * largura;
          const mx = (u - 0.5) * 9;
          const mz = p * 7 - t * 0.12;
          const onda =
            Math.sin(mx * 0.9 + mz) * 0.5 +
            Math.sin(mx * 1.9 - mz * 1.4 + 1.3) * 0.28 +
            Math.sin(mx * 4.1 + mz * 2.3) * 0.12;
          const d = x / largura - ponteiro.x;
          const pico = Math.exp(-d * d * 45) * ponteiro.forca * 0.8;
          const y = base - (onda * 0.5 + 0.5 + pico) * escala;
          if (c === 0) crista.moveTo(x, y);
          else crista.lineTo(x, y);
        }

        const traco = ctx.createLinearGradient(0, 0, largura, 0);
        const a = 0.12 + Math.sin(p * Math.PI) * 0.5;
        const foco = Math.min(0.95, Math.max(0.05, ponteiro.x));
        traco.addColorStop(0, `rgba(72, 130, 112, ${a * 0.15})`);
        traco.addColorStop(foco, `rgba(94, 242, 176, ${a})`);
        traco.addColorStop(1, `rgba(72, 130, 112, ${a * 0.35})`);

        const encosta = new Path2D(crista);
        encosta.lineTo(largura * 2, altura * 1.5);
        encosta.lineTo(-largura, altura * 1.5);
        encosta.closePath();
        ctx.fillStyle = "rgba(5, 10, 9, 0.82)";
        ctx.fill(encosta);
        ctx.strokeStyle = traco;
        ctx.stroke(crista);
      }
    };

    const ciclo = (ms: number) => {
      desenhar(ms);
      quadro = requestAnimationFrame(ciclo);
    };

    const atualizar = () => {
      cancelAnimationFrame(quadro);
      if (movimentoReduzido.matches) desenhar(0);
      else if (visivel) quadro = requestAnimationFrame(ciclo);
    };

    const redimensionar = new ResizeObserver(() => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      largura = canvas.clientWidth;
      altura = canvas.clientHeight;
      canvas.width = Math.round(largura * dpr);
      canvas.height = Math.round(altura * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      atualizar();
    });
    redimensionar.observe(canvas);

    // Fora da tela, a animação para e não consome processamento.
    const observador = new IntersectionObserver(([entrada]) => {
      visivel = entrada.isIntersecting;
      atualizar();
    });
    observador.observe(canvas);

    const mover = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      ponteiro.alvoX = (e.clientX - r.left) / r.width;
      ponteiro.alvoForca = 1;
    };
    const sair = () => {
      ponteiro.alvoForca = 0;
    };
    window.addEventListener("pointermove", mover, { passive: true });
    document.documentElement.addEventListener("pointerleave", sair);
    movimentoReduzido.addEventListener("change", atualizar);

    return () => {
      cancelAnimationFrame(quadro);
      redimensionar.disconnect();
      observador.disconnect();
      window.removeEventListener("pointermove", mover);
      document.documentElement.removeEventListener("pointerleave", sair);
      movimentoReduzido.removeEventListener("change", atualizar);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
