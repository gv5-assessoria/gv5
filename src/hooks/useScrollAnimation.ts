"use client";
import { useEffect, useRef } from "react";
import { animate, stagger, cubicBezier } from "animejs";

interface OpcoesAnimacao {
  distanciaY?: number;
  atrasoStagger?: number;
  duracao?: number;
  escalaInicial?: number;
  triggerRatio?: number;
}

export function useScrollAnimation<T extends HTMLElement>(opcoes: OpcoesAnimacao = {}) {
  const elementoRef = useRef<T>(null);
  const animacaoAtiva = useRef<boolean>(false);

  const {
    distanciaY = 30,
    atrasoStagger = 130,
    duracao = 950,
    escalaInicial = 0.98,
    triggerRatio = 0.40,
  } = opcoes;

  useEffect(() => {
    const el = elementoRef.current;
    if (!el) return;

    const curvaSuave = cubicBezier(0.16, 1, 0.3, 1);
    const alvos = el.children.length > 0 ? Array.from(el.children) : [el];

    const aplicarInicial = () => {
      alvos.forEach((alvo) => {
        const node = alvo as HTMLElement;
        node.style.opacity = "0";
        node.style.transform = "translateY(" + distanciaY + "px) scale(" + escalaInicial + ")";
        node.style.willChange = "opacity, transform";      });
    };
    aplicarInicial();

    const animar = () => {
      if (animacaoAtiva.current) return;
      animacaoAtiva.current = true;
      animate(alvos, {
        opacity: [0, 1],
        translateY: [distanciaY, 0],
        scale: [escalaInicial, 1],
        delay: stagger(atrasoStagger),
        duration: duracao,
        ease: curvaSuave,
        // Solta a camada da GPU quando termina: no celular fraco, camada sobrando pesa na memória.
        onComplete: () => alvos.forEach((alvo) => ((alvo as HTMLElement).style.willChange = "auto")),
      });
    };

    const resetar = () => {
      if (!animacaoAtiva.current) return;
      animacaoAtiva.current = false;
      aplicarInicial();
    };

    // IntersectionObserver em vez de ouvir a rolagem: o navegador avisa sozinho, sem custo a cada pixel rolado.
    // Entra quando o topo do bloco passa da linha de `triggerRatio` da tela; reseta quando sai inteiro da tela.
    const margemInferior = Math.round((1 - triggerRatio) * 100);
    const observadorEntrada = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) animar();
      },
      { rootMargin: `0px 0px -${margemInferior}% 0px` }
    );
    const observadorSaida = new IntersectionObserver(([entrada]) => {
      if (!entrada.isIntersecting) resetar();
    });
    observadorEntrada.observe(el);
    observadorSaida.observe(el);

    return () => {
      observadorEntrada.disconnect();
      observadorSaida.disconnect();
    };
  }, [distanciaY, atrasoStagger, duracao, escalaInicial, triggerRatio]);

  return elementoRef;
}
