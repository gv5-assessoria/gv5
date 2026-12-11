"use client";
import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import styles from "./style.module.css";

export interface VideoVitrine {
  arquivo: string;
  capa: string;
  cliente: string;
}

// Celular fraco (pouca memória/núcleos), economia de dados ou menos movimento: nada toca sozinho.
function tocarSozinho() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (nav.connection?.saveData) return false;
  if (nav.deviceMemory !== undefined && nav.deviceMemory <= 2) return false;
  if (navigator.hardwareConcurrency !== undefined && navigator.hardwareConcurrency <= 4) return false;
  return true;
}

function Reel({ video, automatico }: { video: VideoVitrine; automatico: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [tocando, setTocando] = useState(false);

  // Só baixa e toca o vídeo que está na tela; saiu da tela, pausa.
  useEffect(() => {
    const el = ref.current;
    if (!el || !automatico) return;
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.6 }
    );
    observador.observe(el);
    return () => observador.disconnect();
  }, [automatico]);

  const tocar = () => {
    ref.current?.play().catch(() => {});
  };

  return (
    <figure className={styles.reel}>
      <div className={styles.moldura}>
        <video
          ref={ref}
          className={styles.video}
          src={video.arquivo}
          poster={video.capa}
          muted
          loop
          playsInline
          preload="none"
          controls={tocando}
          onPlay={() => setTocando(true)}
          aria-label={`Vídeo produzido pela GV5 para ${video.cliente}`}
        />
        {!tocando && (
          <button type="button" className={styles.play} onClick={tocar} aria-label={`Tocar vídeo de ${video.cliente}`}>
            <Play size={26} fill="currentColor" />
          </button>
        )}
      </div>
      <figcaption className={styles.legenda}>{video.cliente}</figcaption>
    </figure>
  );
}

export default function PortfolioVitrine({ videos }: { videos: VideoVitrine[] }) {
  const [automatico, setAutomatico] = useState(false);
  useEffect(() => setAutomatico(tocarSozinho()), []);

  return (
    <div className={styles.grade}>
      {videos.map((v) => (
        <Reel key={v.arquivo} video={v} automatico={automatico} />
      ))}
    </div>
  );
}
