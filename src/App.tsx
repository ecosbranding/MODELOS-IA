import { useEffect, useMemo, useRef, useState } from "react";
import { Footer, Header, Hero, Stepper, StudioGuide } from "./components/Chrome";
import { ResultPanel, type CopyKind } from "./components/ResultPanel";
import {
  DirectionStep,
  GarmentStep,
  ModelStep,
  PoseStep,
  StyleStep,
  type GarmentReference,
} from "./components/steps";
import { CheckIcon, CopyIcon, LockIcon, ResetIcon, XIcon } from "./components/icons";
import {
  POSES,
  STEP_META,
  getGarment,
  getModel,
  getStyle,
  type GarmentId,
  type ModelId,
  type PoseInfo,
  type StyleId,
} from "./data/studio";
import { buildMasterPrompt, buildNegativePrompt, buildPromptFile, type PromptInput } from "./lib/prompt";
import { cn } from "./utils/cn";

const DEFAULT_STATE = {
  modelId: "sergio" as ModelId,
  garmentId: "camiseta" as GarmentId,
  poseGroup: "sergio" as ModelId,
  poseId: POSES.sergio[0].id,
  styleId: "lifestyle" as StyleId,
  color: "",
  design: "",
  freeText: "",
};

const MAX_FILE_SIZE = 8 * 1024 * 1024;

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

async function copyToClipboard(text: string): Promise<boolean> {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      /* Fall through to the legacy path. */
    }
  }

  try {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "0";
    area.style.left = "-9999px";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const copied = document.execCommand("copy");
    document.body.removeChild(area);
    return copied;
  } catch {
    return false;
  }
}

export default function App() {
  const [modelId, setModelId] = useState<ModelId>(DEFAULT_STATE.modelId);
  const [garmentId, setGarmentId] = useState<GarmentId>(DEFAULT_STATE.garmentId);
  const [poseGroup, setPoseGroup] = useState<ModelId>(DEFAULT_STATE.poseGroup);
  const [poseId, setPoseId] = useState<string>(DEFAULT_STATE.poseId);
  const [styleId, setStyleId] = useState<StyleId>(DEFAULT_STATE.styleId);
  const [color, setColor] = useState(DEFAULT_STATE.color);
  const [design, setDesign] = useState(DEFAULT_STATE.design);
  const [reference, setReference] = useState<GarmentReference | null>(null);
  const [freeText, setFreeText] = useState(DEFAULT_STATE.freeText);
  const [copied, setCopied] = useState<CopyKind | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [resetOpen, setResetOpen] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  const toastTimer = useRef<number | null>(null);
  const copyTimer = useRef<number | null>(null);

  const model = getModel(modelId);
  const garment = getGarment(garmentId);
  const style = getStyle(styleId);
  const pose = POSES[poseGroup].find((item) => item.id === poseId) ?? POSES[poseGroup][0];

  const promptInput = useMemo<PromptInput>(
    () => ({
      model,
      pose,
      garment,
      style,
      color,
      design,
      hasReference: Boolean(reference),
      referenceName: reference?.name,
      freeText,
    }),
    [model, pose, garment, style, color, design, reference, freeText],
  );

  const masterPrompt = useMemo(() => buildMasterPrompt(promptInput), [promptInput]);
  const negativePrompt = useMemo(() => buildNegativePrompt(promptInput), [promptInput]);

  useEffect(() => {
    const sections = STEP_META.map((step) => document.getElementById(step.id)).filter(
      (element): element is HTMLElement => Boolean(element),
    );

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const index = STEP_META.findIndex((step) => step.id === visible.target.id);
        if (index >= 0) setActiveStep(index);
      },
      { rootMargin: "-22% 0px -58% 0px", threshold: [0, 0.2, 0.5, 0.8] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!resetOpen) return;

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setResetOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKey);
    };
  }, [resetOpen]);

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
    };
  }, []);

  function showToast(message: string) {
    setToast(message);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2800);
  }

  function handleModelChange(id: ModelId) {
    setModelId(id);
    setPoseGroup(id);
    setPoseId(POSES[id][0].id);
  }

  function handleGroupChange(group: ModelId) {
    setPoseGroup(group);
    setPoseId(POSES[group][0].id);
    setModelId(group);
  }

  function handlePoseChange(nextPose: PoseInfo) {
    setPoseId(nextPose.id);
    setPoseGroup(nextPose.group);
    setModelId(nextPose.group);
  }

  function handleShuffle() {
    const pool = POSES[poseGroup].filter((item) => item.id !== pose.id);
    if (!pool.length) return;
    handlePoseChange(pool[Math.floor(Math.random() * pool.length)]);
    showToast("Nueva pose natural seleccionada");
  }

  function handleReferenceFile(file: File) {
    if (!file.type.startsWith("image/")) {
      showToast("Formato no válido. Usa JPG, PNG o WEBP.");
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      showToast("La imagen supera los 8 MB. Intenta con una más ligera.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setReference({ name: file.name, dataUrl: String(reader.result) });
      showToast("Foto de prenda cargada como referencia");
    };
    reader.onerror = () => showToast("No pudimos leer la imagen. Intenta de nuevo.");
    reader.readAsDataURL(file);
  }

  async function handleCopy(kind: CopyKind) {
    const text = kind === "master" ? masterPrompt : negativePrompt;
    const success = await copyToClipboard(text);

    if (!success) {
      showToast("No se pudo copiar automáticamente. Selecciona el texto.");
      return;
    }

    setCopied(kind);
    if (copyTimer.current) window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopied(null), 2400);
    showToast(kind === "master" ? "Prompt maestro copiado al portapapeles" : "Prompt negativo copiado");
  }

  function handleDownload() {
    const content = buildPromptFile(promptInput, {
      poseTitle: pose.title,
      color,
      design,
    });
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `LEM-MODA_${modelId}_${garmentId}_prompt.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
    showToast("Prompt descargado como archivo .txt");
  }

  function handleReset() {
    setModelId(DEFAULT_STATE.modelId);
    setGarmentId(DEFAULT_STATE.garmentId);
    setPoseGroup(DEFAULT_STATE.poseGroup);
    setPoseId(DEFAULT_STATE.poseId);
    setStyleId(DEFAULT_STATE.styleId);
    setColor(DEFAULT_STATE.color);
    setDesign(DEFAULT_STATE.design);
    setFreeText(DEFAULT_STATE.freeText);
    setReference(null);
    setCopied(null);
    setResetOpen(false);
    setActiveStep(0);
    showToast("Nueva sesión lista para dirigir");
  }

  return (
    <div id="top" className="min-h-screen bg-[#f4f0e8] font-sans text-ink antialiased">
      <a
        href="#paso-modelo"
        className="sr-only z-[70] rounded-full bg-ink px-4 py-2 text-sm text-[#f4efe4] focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Ir al generador de prompts
      </a>

      <Header onReset={() => setResetOpen(true)} />

      <main>
        <Hero onStart={() => scrollToId("paso-modelo")} onSeePrompt={() => scrollToId("resultado")} />

        <div id="estudio" className="mx-auto max-w-[1440px] scroll-mt-20 px-4 pb-2 sm:px-6 lg:px-8">
          <Stepper activeStep={activeStep} onStepClick={(index) => scrollToId(STEP_META[index].id)} />

          <div className="mt-5 grid items-start gap-5 pb-16 lg:grid-cols-12 lg:gap-6 lg:pb-20">
            <div className="space-y-4 lg:col-span-8">
              <ModelStep value={modelId} onChange={handleModelChange} />

              <GarmentStep
                value={garmentId}
                onChange={setGarmentId}
                color={color}
                onColorChange={setColor}
                design={design}
                onDesignChange={setDesign}
                reference={reference}
                onFile={handleReferenceFile}
                onRemoveReference={() => setReference(null)}
              />

              <PoseStep
                group={poseGroup}
                pose={pose}
                onGroupChange={handleGroupChange}
                onPoseChange={handlePoseChange}
                onShuffle={handleShuffle}
              />

              <DirectionStep value={freeText} onChange={setFreeText} />

              <StyleStep value={styleId} onChange={setStyleId} />

              <StudioGuide />
            </div>

            <aside
              aria-label="Panel de resultado del prompt"
              className="scroll-slim lg:sticky lg:top-[80px] lg:col-span-4 lg:-mr-1 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto lg:pb-2 lg:pr-1"
            >
              <ResultPanel
                input={promptInput}
                master={masterPrompt}
                negative={negativePrompt}
                reference={reference}
                copied={copied}
                onCopy={handleCopy}
                onDownload={handleDownload}
              />
            </aside>
          </div>
        </div>
      </main>

      <Footer />

      <div className="fixed inset-x-3 bottom-3 z-30 lg:hidden">
        <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-[#1b1915]/97 p-2 pl-3 text-[#f2ecdf] shadow-[0_18px_44px_-16px_rgba(20,18,14,0.8)] backdrop-blur">
          <div className="min-w-0 flex-1">
            <p className="flex items-center gap-1.5 text-[8px] uppercase tracking-[0.16em] text-[#b6a98f]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#8fa276]" />
              Prompt en vivo
            </p>
            <p className="mt-0.5 truncate text-[10.5px] text-[#e9e1d3]">
              {model.name} · {pose.title}
            </p>
          </div>
          <button
            type="button"
            onClick={() => scrollToId("resultado")}
            aria-label="Ver el prompt completo"
            className="shrink-0 rounded-xl border border-white/15 px-2.5 py-2 text-[9.5px] font-medium uppercase tracking-[0.1em] text-[#e9e1d3] transition hover:border-white/35 hover:bg-white/10"
          >
            Ver
          </button>
          <button
            type="button"
            onClick={() => void handleCopy("master")}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#f2ecdf] px-3 py-2 text-[9.5px] font-semibold uppercase tracking-[0.08em] text-ink transition hover:bg-white"
          >
            <CopyIcon className="h-3 w-3" />
            Copiar
          </button>
        </div>
      </div>

      <div
        role="status"
        aria-live="polite"
        className={cn(
          "pointer-events-none fixed left-1/2 z-[60] -translate-x-1/2 transition-all duration-300",
          toast ? "bottom-[92px] opacity-100 lg:bottom-7" : "-bottom-24 opacity-0",
        )}
      >
        {toast && (
          <div className="flex items-center gap-2 whitespace-nowrap rounded-full bg-ink px-4 py-2.5 text-[10px] font-medium tracking-wide text-[#f5f0e5] shadow-[0_16px_40px_-18px_rgba(26,25,22,0.9)]">
            <CheckIcon className="h-3.5 w-3.5 text-[#b6c5a3]" strokeWidth={2.4} />
            {toast}
          </div>
        )}
      </div>

      {resetOpen && (
        <div className="fixed inset-0 z-50 grid place-items-center p-4">
          <button
            type="button"
            aria-label="Cerrar y conservar la sesión"
            onClick={() => setResetOpen(false)}
            className="absolute inset-0 bg-[#14120e]/55 backdrop-blur-[3px]"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="reset-title"
            aria-describedby="reset-description"
            className="relative w-full max-w-[400px] overflow-hidden rounded-[24px] border border-stone-300/60 bg-[#fbf8f2] shadow-[0_40px_80px_-30px_rgba(20,18,14,0.7)]"
          >
            <div className="h-1 w-full bg-[linear-gradient(90deg,#8f7f68,#d7cbb8)]" />
            <div className="p-6">
              <div className="flex items-start justify-between gap-4">
                <span className="grid h-10 w-10 place-items-center rounded-full border border-stone-300 bg-[#f2ece1] text-[#7d6f5b]">
                  <ResetIcon className="h-4 w-4" />
                </span>
                <button
                  type="button"
                  onClick={() => setResetOpen(false)}
                  aria-label="Cerrar"
                  className="grid h-7 w-7 place-items-center rounded-full text-stone-400 transition hover:bg-stone-200/70 hover:text-ink"
                >
                  <XIcon className="h-3.5 w-3.5" />
                </button>
              </div>
              <h2 id="reset-title" className="mt-4 font-display text-[30px] leading-none text-ink">
                Nueva sesión
              </h2>
              <p
                id="reset-description"
                className="mt-2 text-[11.5px] leading-relaxed text-stone-600"
              >
                Se limpiarán la prenda, la foto de referencia, la pose y las instrucciones actuales.
                Las identidades de Sergio y Natalia seguirán siempre fijas.
              </p>
              <div className="mt-5 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setResetOpen(false)}
                  className="flex-1 rounded-full border border-stone-300 bg-white px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-stone-600 transition hover:border-ink hover:text-ink"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  autoFocus
                  className="flex-1 rounded-full bg-ink px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#f5f0e5] transition hover:bg-[#37322a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
                >
                  Empezar de cero
                </button>
              </div>
              <p className="mt-3 flex items-center justify-center gap-1.5 text-[8.5px] uppercase tracking-[0.12em] text-stone-400">
                <LockIcon className="h-2.5 w-2.5" /> Tus imágenes no salen del navegador
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
