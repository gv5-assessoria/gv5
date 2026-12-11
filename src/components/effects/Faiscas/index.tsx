"use client";
import { useEffect, useRef } from "react";
import styles from "./style.module.css";

interface Particula {
  x: number;
  y: number;
  tamanho: number;
  velocidadeY: number;
  velocidadeX: number;
  opacidade: number;
  vida: number;
  vidaMaxima: number;
  corIndice: number;
  frequenciaOscilacao: number;
}

// Celular fraco (pouca memória ou poucos núcleos) ou quem pediu menos movimento: sem faíscas.
function aparelhoFraco() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
  const nav = navigator as Navigator & { deviceMemory?: number };
  if (nav.deviceMemory !== undefined && nav.deviceMemory <= 2) return true;
  if (navigator.hardwareConcurrency !== undefined && navigator.hardwareConcurrency <= 4) return true;
  return false;
}

export default function Faiscas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (aparelhoFraco()) {
      canvas.style.display = "none";
      return;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animacaoId = 0;
    let largura = (canvas.width = window.innerWidth);
    let altura = (canvas.height = window.innerHeight);

    const redimensionar = () => {
      largura = canvas.width = window.innerWidth;
      altura = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", redimensionar);

    const celular = window.innerWidth < 768;
    const totalParticulas = celular ? 18 : 48;
    // No celular desenha a 30 quadros por segundo; no computador, a 60.
    const intervalo = celular ? 1000 / 30 : 0;
    const passo = celular ? 2 : 1;
    const particulas: Particula[] = [];

    // Cores incandescentes de alta emissão (ouro, fogo e carmim)
    const paletaCores = [
      "rgba(255, 100, 20, ",
      "rgba(255, 180, 50, ",
      "rgba(255, 230, 130, ",
      "rgba(255, 45, 15, ",
      "rgba(225, 25, 25, ",
    ];

    // Um carimbo por cor, desenhado uma vez só (halo suave + núcleo).
    const sprites = paletaCores.map((cor) => {
      const c = document.createElement("canvas");
      c.width = c.height = 32;
      const g = c.getContext("2d")!;
      const grad = g.createRadialGradient(16, 16, 0, 16, 16, 16);
      grad.addColorStop(0, cor + "1)");
      grad.addColorStop(0.3, cor + "0.9)");
      grad.addColorStop(0.36, "rgba(255, 110, 30, 0.3)");
      grad.addColorStop(1, "rgba(255, 110, 30, 0)");
      g.fillStyle = grad;
      g.fillRect(0, 0, 32, 32);
      return c;
    });

    const criarParticula = (iniciarEmbaixo: boolean = true): Particula => ({
      x: Math.random() * largura,
      y: iniciarEmbaixo ? altura + Math.random() * 40 : Math.random() * altura,
      tamanho: Math.random() * 2.2 + 1.0,
      velocidadeY: Math.random() * 2.0 + 1.1,
      velocidadeX: (Math.random() - 0.5) * 0.9,
      opacidade: Math.random() * 0.4 + 0.6,
      vida: 0,
      vidaMaxima: Math.random() * 240 + 160,
      corIndice: Math.floor(Math.random() * paletaCores.length),
      frequenciaOscilacao: Math.random() * 0.035 + 0.015,
    });

    for (let i = 0; i < totalParticulas; i++) {
      particulas.push(criarParticula(false));
    }

    let ultimo = 0;
    const animar = (agora: number) => {
      animacaoId = requestAnimationFrame(animar);
      if (intervalo && agora - ultimo < intervalo) return;
      ultimo = agora;

      ctx.clearRect(0, 0, largura, altura);
      ctx.globalCompositeOperation = "lighter";

      for (let i = 0; i < particulas.length; i++) {
        const p = particulas[i];

        p.y -= p.velocidadeY * passo;
        p.x += (p.velocidadeX + Math.sin(p.vida * p.frequenciaOscilacao) * 0.35) * passo;
        p.vida += passo;

        const progressoVida = p.vida / p.vidaMaxima;
        const fatorAlfa = Math.max(0, 1 - Math.pow(progressoVida, 1.4));
        const alfa = p.opacidade * fatorAlfa;

        // Faísca pré-desenhada (halo + núcleo) só é carimbada: um drawImage por partícula, sem montar caminho.
        ctx.globalAlpha = alfa;
        const r = p.tamanho * 3;
        ctx.drawImage(sprites[p.corIndice], p.x - r, p.y - r, r * 2, r * 2);

        if (p.vida >= p.vidaMaxima || p.y < -30) {
          particulas[i] = criarParticula(true);
        }
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    };

    const iniciar = () => {
      if (!animacaoId) animacaoId = requestAnimationFrame(animar);
    };
    const parar = () => {
      cancelAnimationFrame(animacaoId);
      animacaoId = 0;
    };
    // Aba escondida: para de desenhar.
    const aoMudarVisibilidade = () => (document.hidden ? parar() : iniciar());
    document.addEventListener("visibilitychange", aoMudarVisibilidade);

    iniciar();

    return () => {
      parar();
      window.removeEventListener("resize", redimensionar);
      document.removeEventListener("visibilitychange", aoMudarVisibilidade);
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.canvasFaiscas} />;
}
