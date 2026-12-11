import { Archivo_Black, Montserrat } from "next/font/google";

// Fontes da identidade GV5, servidas pelo próprio site (sem chamar o Google no navegador).
// Títulos: Archivo Black. Texto: Montserrat (só os pesos usados, para pesar pouco no celular).
export const fonteTitulo = Archivo_Black({ weight: "400", subsets: ["latin"], variable: "--fonte-titulo", display: "swap" });
export const fonteTexto = Montserrat({ weight: ["500", "700", "800"], subsets: ["latin"], variable: "--fonte-texto", display: "swap" });
