import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Cabecalho from "@/components/layout/Cabecalho";
import Rodape from "@/components/layout/Rodape";
import PortfolioProva from "@/components/sections/PortfolioProva";
import PortfolioVitrine, { type VideoVitrine } from "@/components/sections/PortfolioVitrine";
import { linkWhatsApp, ogPagina } from "@/lib/site";
import styles from "./style.module.css";

const TITULO = "Portfólio | GV5 Assessoria";
const DESCRICAO =
  "Cases de tráfego pago para restaurantes com investimento e vendas reais, atendimento por IA no WhatsApp e vídeos de comida produzidos pela GV5.";

export const metadata: Metadata = {
  title: TITULO,
  description: DESCRICAO,
  alternates: { canonical: "/portfolio" },
  openGraph: ogPagina(TITULO, DESCRICAO, "/portfolio"),
};


interface Case {
  cliente: string;
  quando: string;
  investido: string;
  vendido: string;
  retorno: string;
  extras: { valor: string; rotulo: string }[];
  lojas?: { nome: string; retorno: string }[];
  provas?: { imagem: string; largura: number; altura: number; rotulo: string }[];
}

const CASES: Case[] = [
  {
    cliente: "Lig-Lig · 2 lojas",
    quando: "Setembro de 2026 · anúncios dentro do iFood",
    investido: "R$ 3.900",
    vendido: "R$ 50.180",
    retorno: "12,9x",
    extras: [
      { valor: "593", rotulo: "pedidos" },
      { valor: "213", rotulo: "clientes novos" },
    ],
    lojas: [
      { nome: "Campo Belo", retorno: "19,2x" },
      { nome: "Interlagos", retorno: "10,8x" },
    ],
    provas: [
      { imagem: "/portfolio/liglig-cb-1.jpg", largura: 745, altura: 1053, rotulo: "Relatório Campo Belo" },
      { imagem: "/portfolio/liglig-it-1.jpg", largura: 745, altura: 1053, rotulo: "Relatório Interlagos" },
    ],
  },
  {
    cliente: "Pizzaria San Félix",
    quando: "12 de setembro a 10 de dezembro de 2026 · vendas no cardápio próprio",
    investido: "R$ 897",
    vendido: "R$ 21.023",
    retorno: "23,4x",
    extras: [
      { valor: "263", rotulo: "pedidos" },
      { valor: "R$ 3,41", rotulo: "de anúncio por pedido" },
    ],
    provas: [{ imagem: "/portfolio/sanfelix-print.jpg", largura: 1200, altura: 543, rotulo: "Ver print do gerenciador" }],
  },
  {
    cliente: "Pierry Costela",
    quando: "Novembro de 2026 · vendas no cardápio próprio",
    investido: "R$ 445",
    vendido: "R$ 3.626",
    retorno: "8,2x",
    extras: [
      { valor: "46", rotulo: "pedidos" },
      { valor: "R$ 9,66", rotulo: "de anúncio por pedido" },
    ],
  },
];

const VIDEOS: VideoVitrine[] = [
  { arquivo: "/portfolio/dominos.mp4", capa: "/portfolio/dominos.jpg", cliente: "Domino's Pizza" },
  { arquivo: "/portfolio/liglig-1.mp4", capa: "/portfolio/liglig-1.jpg", cliente: "Lig-Lig" },
  { arquivo: "/portfolio/vigus-1.mp4", capa: "/portfolio/vigus-1.jpg", cliente: "Vigus Pizza" },
  { arquivo: "/portfolio/central.mp4", capa: "/portfolio/central.jpg", cliente: "Cachaçaria Central" },
  { arquivo: "/portfolio/liglig-2.mp4", capa: "/portfolio/liglig-2.jpg", cliente: "Lig-Lig" },
  { arquivo: "/portfolio/vigus-2.mp4", capa: "/portfolio/vigus-2.jpg", cliente: "Vigus Pizza" },
  { arquivo: "/portfolio/emporio.mp4", capa: "/portfolio/emporio.jpg", cliente: "Empório Coisas de Minas" },
];

// O "5" da marca GV5, em vetor.
function Cinco({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="118.25 161.25 172 231.75" aria-hidden="true">
      <path fill="#ED3340" d="M 118.507812 275.46875 L 118.507812 202.75 L 160.058594 161.199219 L 280.71875 161.199219 L 242.363281 199.554688 L 163.253906 199.554688 L 163.253906 230.71875 Z" />
      <path fill="#ED3340" d="M 201.609375 230.71875 L 250.355469 230.71875 L 290.308594 270.671875 L 290.308594 352.976562 L 250.355469 392.933594 L 160.058594 392.933594 L 120.105469 352.976562 L 120.105469 317.816406 L 144.078125 294.246094 L 211.199219 294.246094 L 176.4375 329.003906 L 160.855469 329.003906 L 160.855469 353.378906 L 235.570312 353.378906 L 245.160156 343.789062 L 245.160156 279.0625 L 235.570312 269.472656 L 163.253906 269.472656 Z" />
    </svg>
  );
}

function Seta() {
  return (
    <svg className={styles.seta} viewBox="0 0 80 40" aria-hidden="true">
      <path d="M0 20h66M52 6l16 14-16 14" fill="none" stroke="#ED3340" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function PortfolioPage() {
  return (
    <>
      <Cabecalho />
      <main className={styles.pagina}>
        {/* Abertura */}
        <section className={`${styles.faixa} ${styles.hero}`}>
          <Cinco className={styles.cincoGigante} />
          <div className={styles.miolo}>
            <p className={styles.etiqueta}>Portfólio GV5</p>
            <h1 className={styles.tituloHero}>Restaurante cheio se prova na tela.</h1>
            <p className={styles.sub}>Estratégia e execução. No mesmo time.</p>
            <a className={styles.botao} href="#resultados">
              Ver resultados <ArrowRight size={18} />
            </a>
            <div className={styles.numerosHero}>
              <div className={styles.numeroHero}>
                <b>+R$ 2,3 mi</b>
                <span>geridos em tráfego pago</span>
              </div>
              <div className={styles.numeroHero}>
                <b>Food</b>
                <span>nossa especialidade</span>
              </div>
              <div className={styles.numeroHero}>
                <b>+20 pessoas</b>
                <span>no time</span>
              </div>
            </div>
          </div>
        </section>

        {/* Cases de tráfego */}
        <section className={`${styles.faixa} ${styles.resultados}`} id="resultados">
          <div className={styles.miolo}>
            <p className={styles.etiqueta}>Resultados de tráfego pago</p>
            <h2 className={styles.tituloSecao}>Anúncio que volta em pedido no caixa.</h2>
            <div className={styles.cases}>
              {CASES.map((c) => (
                <article key={c.cliente} className={styles.case}>
                  <h3 className={styles.cliente}>{c.cliente}</h3>
                  <p className={styles.quando}>{c.quando}</p>
                  <div className={styles.fluxo}>
                    <div className={styles.numero}>
                      <small>Investido</small>
                      <b>{c.investido}</b>
                    </div>
                    <Seta />
                    <div className={`${styles.numero} ${styles.quente}`}>
                      <small>Vendido</small>
                      <b>{c.vendido}</b>
                    </div>
                  </div>
                  <div className={styles.chips}>
                    <div className={`${styles.chip} ${styles.chipVermelho}`}>
                      <b>{c.retorno}</b>
                      <span>o investido, de volta</span>
                    </div>
                    {c.extras.map((e) => (
                      <div key={e.rotulo} className={styles.chip}>
                        <b>{e.valor}</b>
                        <span>{e.rotulo}</span>
                      </div>
                    ))}
                  </div>
                  {c.lojas && (
                    <div className={styles.lojas}>
                      {c.lojas.map((l) => (
                        <span key={l.nome}>
                          {l.nome} <b>{l.retorno}</b>
                        </span>
                      ))}
                    </div>
                  )}
                  {c.provas && (
                    <div className={styles.provas}>
                      {c.provas.map((p) => (
                        <PortfolioProva key={p.imagem} {...p} />
                      ))}
                    </div>
                  )}
                </article>
              ))}
            </div>
            <p className={styles.fonte}>
              Números tirados do gerenciador de anúncios da Meta e do painel de anúncios do iFood de cada cliente.
            </p>
          </div>
        </section>

        {/* IA no WhatsApp */}
        <section className={`${styles.faixa} ${styles.ia}`}>
          <div className={`${styles.miolo} ${styles.gradeIa}`}>
            <div>
              <p className={styles.etiqueta}>Atendimento por IA no WhatsApp · Dejoni Pizzaria</p>
              <h2 className={styles.tituloSecao}>664 pedidos no mês, 100% fechados pela IA.</h2>
              <p className={styles.quandoEscuro}>Novembro de 2026 · sem ninguém digitar um pedido</p>
              <div className={styles.valorGigante}>R$ 49.801</div>
              <small className={styles.quandoEscuro}>faturados pelo WhatsApp</small>
              <div className={`${styles.chips} ${styles.chipsIa}`}>
                <div className={`${styles.chip} ${styles.chipVermelho}`}>
                  <b>664</b>
                  <span>pedidos</span>
                </div>
                <div className={styles.chip}>
                  <b>500+</b>
                  <span>clientes atendidos</span>
                </div>
                <div className={styles.chip}>
                  <b>R$ 4.675</b>
                  <span>na melhor noite (52 pedidos)</span>
                </div>
              </div>
            </div>
            <PortfolioProva
              estilo="foto"
              imagem="/portfolio/dejoni-ia.jpg"
              largura={960}
              altura={1600}
              rotulo="Relatório de novembro da Dejoni Pizzaria"
            />
          </div>
        </section>

        {/* Vídeos */}
        <section className={`${styles.faixa} ${styles.vitrine}`}>
          <div className={styles.miolo}>
            <p className={styles.etiqueta}>Produção de conteúdo</p>
            <h2 className={styles.tituloSecao}>Captação e edição que dão fome.</h2>
            <p className={styles.lead}>Vídeo feito para parar o dedo no feed e virar pedido.</p>
            <PortfolioVitrine videos={VIDEOS} />
          </div>
        </section>

        {/* Fechamento */}
        <section className={`${styles.faixa} ${styles.fechamento}`}>
          <div className={styles.miolo}>
            <h2 className={styles.tituloSecao}>Seu restaurante é o próximo case?</h2>
            <div className={styles.acoes}>
              <a className={styles.botao} href="/#inicio">
                Quero meu diagnóstico <ArrowRight size={18} />
              </a>
              <a
                className={styles.botaoContorno}
                href={linkWhatsApp("Olá! Vi o portfólio da GV5 e quero conversar sobre o meu restaurante.")}
                target="_blank"
                rel="noopener noreferrer"
              >
                Falar no WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>
      <Rodape />
    </>
  );
}
