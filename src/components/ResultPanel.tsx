import { useState } from "react";
import type { PromptInput } from "../lib/prompt";
import { cn } from "../utils/cn";
import { colorToCss } from "../utils/color";
import type { GarmentReference } from "./steps";
import {
  CheckIcon,
  ChevronDownIcon,
  CopyIcon,
  DownloadIcon,
  ExternalIcon,
  GeminiMark,
  ImageIcon,
  LockIcon,
  SparkleIcon,
} from "./icons";

export type CopyKind = "master" | "negative";

export function ResultPanel({
  input,
  master,
  negative,
  reference,
  copied,
  onCopy,
  onDownload,
}: {
  input: PromptInput;
  master: string;
  negative: string;
  reference: GarmentReference | null;
  copied: CopyKind | null;
  onCopy: (kind: CopyKind) => void;
  onDownload: () => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const [negativeOpen, setNegativeOpen] = useState(true);
  const swatch = colorToCss(input.color);
  const words = master.trim().split(/\s+/).length;

  const summary = [
    { label: "Modelo", value: input.model.name },
    { label: "Encuadre", value: input.garment.framing },
    { label: "Prenda", value: input.garment.name },
    { label: "Pose", value: input.pose.title },
    { label: "Estilo", value: input.style.name },
    { label: "Formato", value: "Vertical 3:4" },
  ];

  return (
    <div
      id="resultado"
      className="scroll-mt-24 overflow-hidden rounded-[26px] border border-stone-300/70 bg-[#fcfaf6] shadow-[0_1px_2px_rgba(26,25,22,0.05),0_24px_50px_-38px_rgba(26,25,22,0.55)]"
    >
      <div className="flex items-center justify-between gap-3 border-b border-stone-200/80 bg-[#f7f3ea] px-4 py-4 sm:px-5">
        <div>
          <p className="flex items-center gap-1.5 text-[9px] font-medium uppercase tracking-[0.2em] text-stone-500">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#6f7d5a] opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#6f7d5a]" />
            </span>
            Prompt en vivo
          </p>
          <h2 className="mt-1 font-display text-[25px] leading-none text-ink">Tu sesión</h2>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-300/80 bg-white/80 px-2.5 py-1 font-mono text-[9px] tracking-[0.12em] text-stone-500">
          ES <span className="text-stone-300">→</span> EN
        </span>
      </div>

      <div className="px-4 pt-4 sm:px-5">
        <div className="rounded-xl border border-[#e4dccd] bg-[#f4efe4] p-3">
          <div className="flex items-center justify-between">
            <p className="text-[8.5px] font-semibold uppercase tracking-[0.18em] text-[#8a7b65]">
              Resumen de dirección
            </p>
            <SparkleIcon className="h-3 w-3 text-[#a4937b]" />
          </div>
          <dl className="mt-2.5 grid grid-cols-2 gap-x-3 gap-y-2.5">
            {summary.map((item) => (
              <div key={item.label} className="min-w-0">
                <dt className="text-[8px] uppercase tracking-[0.14em] text-[#9b8e7c]">
                  {item.label}
                </dt>
                <dd className="mt-0.5 flex items-center gap-1.5 truncate text-[10.5px] font-medium leading-tight text-[#3f382d]">
                  {item.label === "Prenda" && swatch && (
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 shrink-0 rounded-full border border-black/15"
                      style={{ backgroundColor: swatch }}
                    />
                  )}
                  <span className="truncate">{item.value}</span>
                </dd>
              </div>
            ))}
          </dl>
          {(input.color.trim() || input.design.trim() || reference) && (
            <div className="mt-2.5 flex flex-wrap gap-1 border-t border-[#e3dbcb] pt-2">
              {input.color.trim() && (
                <span className="rounded-full bg-white/70 px-2 py-0.5 text-[9px] text-[#6b5f4d]">
                  Color · {input.color.trim()}
                </span>
              )}
              {input.design.trim() && (
                <span className="max-w-full truncate rounded-full bg-white/70 px-2 py-0.5 text-[9px] text-[#6b5f4d]">
                  Diseño · {input.design.trim()}
                </span>
              )}
              {reference && (
                <span className="inline-flex items-center gap-1 rounded-full bg-white/70 px-2 py-0.5 text-[9px] text-[#576344]">
                  <ImageIcon className="h-2.5 w-2.5" /> Referencia adjunta
                </span>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="px-4 pt-4 sm:px-5">
        <div className="flex items-end justify-between gap-2">
          <div>
            <p className="text-[9px] font-medium uppercase tracking-[0.18em] text-stone-500">
              Prompt maestro
            </p>
            <p className="mt-0.5 font-mono text-[8.5px] text-stone-400">{words} palabras · EN</p>
          </div>
          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            aria-expanded={expanded}
            className="inline-flex items-center gap-1 text-[9.5px] font-medium text-stone-500 transition hover:text-ink"
          >
            {expanded ? "Contraer" : "Ver completo"}
            <ChevronDownIcon
              className={cn("h-3 w-3 transition-transform", expanded && "rotate-180")}
            />
          </button>
        </div>

        <div className="relative mt-2 overflow-hidden rounded-xl border border-[#2e2b24] bg-[#1a1814]">
          <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#6b6355]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#6b6355]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#b6a98f]" />
            <span className="ml-auto font-mono text-[8px] uppercase tracking-[0.16em] text-[#8c8374]">
              LEM · {input.model.id === "pareja" ? "DUO" : input.model.id === "sergio" ? "SRG" : "NTL"}
            </span>
          </div>
          <pre
            className={cn(
              "scroll-slim overflow-y-auto whitespace-pre-wrap break-words px-3 py-3 font-mono text-[10px] leading-[1.7] text-[#e7e0d2] sm:text-[10.5px]",
              expanded ? "max-h-[58vh]" : "max-h-[196px]",
            )}
          >
            {master}
          </pre>
          {!expanded && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#1a1814] to-transparent" />
          )}
        </div>

        <button
          type="button"
          onClick={() => onCopy("master")}
          className={cn(
            "mt-2.5 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-[10.5px] font-semibold uppercase tracking-[0.15em] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2",
            copied === "master"
              ? "bg-[#5a6749] text-white"
              : "bg-ink text-[#f7f2e8] hover:bg-[#33302a] active:scale-[0.995]",
          )}
        >
          {copied === "master" ? (
            <CheckIcon className="h-3.5 w-3.5" strokeWidth={2.4} />
          ) : (
            <CopyIcon className="h-3.5 w-3.5" />
          )}
          {copied === "master" ? "Prompt copiado" : "Copiar prompt maestro"}
        </button>

        <div className="mt-2 grid grid-cols-2 gap-2">
          <a
            href="https://gemini.google.com/app"
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-stone-300 bg-white px-2 py-2 text-[9.5px] font-medium text-stone-600 transition hover:border-ink hover:text-ink"
          >
            <GeminiMark className="h-3 w-3" />
            Abrir Gemini
            <ExternalIcon className="h-2.5 w-2.5" />
          </a>
          <button
            type="button"
            onClick={onDownload}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-stone-300 bg-white px-2 py-2 text-[9.5px] font-medium text-stone-600 transition hover:border-ink hover:text-ink"
          >
            <DownloadIcon className="h-3 w-3" />
            Descargar .txt
          </button>
        </div>
      </div>

      <div className="px-4 pt-4 sm:px-5">
        <div className="overflow-hidden rounded-xl border border-stone-200 bg-white">
          <div className="flex items-center justify-between gap-2 border-b border-stone-100 px-3 py-2.5">
            <button
              type="button"
              onClick={() => setNegativeOpen((value) => !value)}
              aria-expanded={negativeOpen}
              className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-stone-600 transition hover:text-ink"
            >
              Prompt negativo
              <ChevronDownIcon
                className={cn("h-3 w-3 text-stone-400 transition-transform", negativeOpen && "rotate-180")}
              />
            </button>
            <button
              type="button"
              onClick={() => onCopy("negative")}
              className={cn(
                "inline-flex items-center gap-1 rounded-full border px-2 py-1 text-[9px] font-medium transition",
                copied === "negative"
                  ? "border-[#b9c4aa] bg-[#eef1e8] text-[#4c5b3f]"
                  : "border-stone-200 text-stone-500 hover:border-ink hover:text-ink",
              )}
            >
              {copied === "negative" ? (
                <CheckIcon className="h-2.5 w-2.5" strokeWidth={2.4} />
              ) : (
                <CopyIcon className="h-2.5 w-2.5" />
              )}
              {copied === "negative" ? "Copiado" : "Copiar"}
            </button>
          </div>
          {negativeOpen && (
            <p className="scroll-slim max-h-[92px] overflow-y-auto px-3 py-2.5 font-mono text-[9px] leading-[1.6] text-stone-500">
              {negative}
            </p>
          )}
        </div>
      </div>

      <div className="px-4 pb-4 pt-4 sm:px-5 sm:pb-5">
        <div className="rounded-xl bg-[#f1ece1] px-3.5 py-3">
          <p className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#766955]">
            <SparkleIcon className="h-3 w-3" />
            Cómo obtener el mejor resultado
          </p>
          <ol className="mt-2 space-y-1.5">
            {[
              "Copia el prompt maestro y pégalo en Gemini / Nano Banana.",
              reference
                ? "Adjunta la foto de la prenda. Referencia manda sobre el texto."
                : "Adjunta tu foto de la prenda y las caras de referencia si las tienes.",
              "Genera en vertical 3:4. Revisa rostro, manos y prenda antes de descargar.",
            ].map((step, index) => (
              <li key={step} className="flex items-start gap-2 text-[10px] leading-snug text-[#655a4b]">
                <span className="mt-px grid h-3.5 w-3.5 shrink-0 place-items-center rounded-full bg-[#ded4c3] font-mono text-[7.5px] text-[#5f5342]">
                  {index + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </div>
        {reference && (
          <div className="mt-2 flex items-center gap-2 rounded-lg border border-[#dcd4c4] bg-white px-2.5 py-2">
            <img
              src={reference.dataUrl}
              alt=""
              className="h-8 w-7 rounded object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[10px] font-medium text-stone-700">{reference.name}</p>
              <p className="text-[8.5px] text-stone-400">Prenda de referencia · adjuntar al generar</p>
            </div>
            <CheckIcon className="h-3 w-3 shrink-0 text-[#6d7c58]" strokeWidth={2.2} />
          </div>
        )}
        <p className="mt-3 flex items-center justify-center gap-1.5 text-[8.5px] uppercase tracking-[0.12em] text-stone-400">
          <LockIcon className="h-2.5 w-2.5" />
          Privado · Vive solo en este navegador
        </p>
      </div>
    </div>
  );
}
