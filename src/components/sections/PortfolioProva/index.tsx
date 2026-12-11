"use client";
import { useRef } from "react";
import Image from "next/image";
import { X } from "lucide-react";
import styles from "./style.module.css";

interface Props {
  imagem: string;
  largura: number;
  altura: number;
  rotulo: string;
  /** "botao": miniatura + texto; "foto": a própria imagem grande e clicável. */
  estilo?: "botao" | "foto";
}

// Print/relatório que abre em tela cheia. Usa o <dialog> nativo: sem biblioteca e leve no celular.
export default function PortfolioProva({ imagem, largura, altura, rotulo, estilo = "botao" }: Props) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const abrir = () => dialogo.current?.showModal();
  const fechar = () => dialogo.current?.close();

  return (
    <>
      {estilo === "foto" ? (
        <button type="button" className={styles.foto} onClick={abrir} aria-label={rotulo}>
          <Image src={imagem} alt={rotulo} width={largura} height={altura} sizes="(max-width: 820px) 90vw, 380px" />
        </button>
      ) : (
        <button type="button" className={styles.botao} onClick={abrir}>
          <Image src={imagem} alt="" width={56} height={46} sizes="56px" className={styles.miniatura} />
          {rotulo}
        </button>
      )}

      <dialog
        ref={dialogo}
        className={styles.dialogo}
        aria-label={rotulo}
        onClick={(e) => {
          if (e.target === e.currentTarget) fechar();
        }}
      >
        <Image src={imagem} alt={rotulo} width={largura} height={altura} sizes="100vw" className={styles.imagemGrande} />
        <button type="button" className={styles.fechar} onClick={fechar} aria-label="Fechar">
          <X size={22} />
        </button>
      </dialog>
    </>
  );
}
