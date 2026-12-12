import { useRef, useState, type ReactNode } from "react";
import {
  GARMENTS,
  MAX_FREE_TEXT,
  MODELS,
  POSES,
  QUICK_DIRECTIONS,
  STYLES,
  type GarmentId,
  type ModelId,
  type PoseInfo,
  type StyleId,
} from "../data/studio";
import { cn } from "../utils/cn";
import { colorToCss } from "../utils/color";
import {
  CameraIcon,
  CheckIcon,
  GarmentGlyph,
  ImageIcon,
  InfoIcon,
  LockIcon,
  PoseGlyph,
  ShuffleIcon,
  SparkleIcon,
  UploadIcon,
  XIcon,
} from "./icons";

export interface GarmentReference {
  name: string;
  dataUrl: string;
}

/* ---------------------------------- shell --------------------------------- */

export function StepShell({
  id,
  number,
  title,
  description,
  status,
  children,
}: {
  id: string;
  number: string;
  title: string;
  description: string;
  status: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <div className="overflow-hidden rounded-[26px] border border-stone-200/80 bg-[#fcfaf6] shadow-[0_1px_2px_rgba(26,25,22,0.04),0_18px_40px_-32px_rgba(26,25,22,0.35)]">
        <header className="border-b border-stone-200/60 px-4 py-4 sm:px-7 sm:py-6">
          <div className="flex items-start gap-3 sm:gap-4">
            <span
              aria-hidden="true"
              className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-stone-300/80 font-mono text-[10px] text-stone-500 sm:h-10 sm:w-10 sm:text-[11px]"
            >
              {number}
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[9px] font-medium uppercase tracking-[0.2em] text-stone-500 sm:text-[10px] sm:tracking-[0.22em]">
                  Paso {number} de 05
                </p>
                <div className="shrink-0 sm:hidden">{status}</div>
              </div>
              <h2 className="mt-1 font-display text-[25px] leading-[1.08] tracking-[-0.01em] text-ink sm:text-[30px]">
                {title}
              </h2>
              <p className="mt-1.5 max-w-xl text-[12px] leading-relaxed text-stone-600 sm:text-[13px]">
                {description}
              </p>
            </div>
            <div className="hidden shrink-0 pt-1 sm:block">{status}</div>
          </div>
        </header>
        <div className="p-3.5 sm:p-7">{children}</div>
      </div>
    </section>
  );
}

export function StatusPill({ done, label }: { done?: boolean; label: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[9.5px] font-medium uppercase tracking-[0.14em] sm:text-[10px]",
        done
          ? "border-[#c9d2be] bg-[#eef1e8] text-[#4c5b3f]"
          : "border-stone-200 bg-white/70 text-stone-500",
      )}
    >
      {done && <CheckIcon className="h-3 w-3" strokeWidth={2.2} />}
      {label}
    </span>
  );
}

/* ---------------------------------- model --------------------------------- */

export function ModelStep({
  value,
  onChange,
}: {
  value: ModelId;
  onChange: (id: ModelId) => void;
}) {
  return (
    <StepShell
      id="paso-modelo"
      number="01"
      title="Selecciona la identidad"
      description="Sergio y Natalia son parte fija del estudio. Su rostro y sus proporciones se bloquean en cada prompt."
      status={<StatusPill done label="Identidad fija" />}
    >
      <div className="grid grid-cols-3 gap-1.5 sm:gap-4" role="radiogroup" aria-label="Modelo base">
        {MODELS.map((model) => {
          const selected = model.id === value;
          return (
            <button
              key={model.id}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(model.id)}
              className={cn(
                "group relative flex h-full flex-col overflow-hidden rounded-xl border bg-white text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 sm:rounded-2xl",
                selected
                  ? "border-ink shadow-[0_10px_30px_-18px_rgba(26,25,22,0.65)] ring-1 ring-ink"
                  : "border-stone-200 hover:-translate-y-0.5 hover:border-stone-400 hover:shadow-[0_10px_25px_-22px_rgba(26,25,22,0.5)]",
              )}
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#e7e0d4]">
                <img
                  src={model.image}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-[900ms] ease-out group-hover:scale-[1.035]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#171511]/45 via-transparent to-transparent" />
                <span className="absolute left-2 top-2 rounded-full bg-[#f7f3eb]/90 px-2 py-0.5 font-mono text-[9px] tracking-[0.12em] text-[#37332b] backdrop-blur">
                  {model.index}
                </span>
                {selected && (
                  <span className="absolute right-2 top-2 grid h-6 w-6 place-items-center rounded-full bg-ink text-[#f4efe6] shadow-sm">
                    <CheckIcon className="h-3.5 w-3.5" strokeWidth={2.2} />
                  </span>
                )}
                <span className="absolute bottom-1.5 left-1.5 inline-flex items-center gap-1 rounded-full bg-[#171511]/55 px-1.5 py-0.5 text-[7px] uppercase tracking-[0.1em] text-[#f6f1e7] backdrop-blur-sm sm:bottom-2 sm:left-2 sm:px-2 sm:py-1 sm:text-[9.5px]">
                  <LockIcon className="h-2 w-2 sm:h-2.5 sm:w-2.5" />
                  {model.id === "pareja" ? "Pack pareja" : "Fijo"}
                </span>
              </div>
              <div className="flex w-full flex-1 flex-col px-1.5 py-2 sm:px-3.5 sm:py-3">
                <p className="text-[10.5px] font-medium leading-[1.15] text-ink sm:text-[14px] sm:leading-tight">
                  {model.name}
                </p>
                <p className="mt-0.5 text-[7.5px] uppercase leading-tight tracking-[0.1em] text-stone-500 sm:text-[9.5px] sm:tracking-[0.13em]">
                  {model.role}
                </p>
                <p className="mt-1.5 hidden text-[11px] text-stone-500 sm:block">{model.meta}</p>
              </div>
            </button>
          );
        })}
      </div>
      <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#e3dbcb] bg-[#f3ede2] px-3.5 py-3">
        <LockIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7c6c53]" />
        <p className="text-[11.5px] leading-relaxed text-[#6b5f4d] sm:text-[12px]">
          <span className="font-medium text-[#4c4334]">Identidad protegida.</span> El prompt ancla
          estructura facial, tono de piel, cabello y proporciones. Sergio y Natalia siguen siendo
          exactamente las mismas personas en todas las imágenes.
        </p>
      </div>
    </StepShell>
  );
}

/* --------------------------------- garment -------------------------------- */

export function GarmentStep({
  value,
  onChange,
  color,
  onColorChange,
  design,
  onDesignChange,
  reference,
  onFile,
  onRemoveReference,
}: {
  value: GarmentId;
  onChange: (id: GarmentId) => void;
  color: string;
  onColorChange: (value: string) => void;
  design: string;
  onDesignChange: (value: string) => void;
  reference: GarmentReference | null;
  onFile: (file: File) => void;
  onRemoveReference: () => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const swatch = colorToCss(color);

  const openPicker = () => inputRef.current?.click();

  return (
    <StepShell
      id="paso-prenda"
      number="02"
      title="La prenda manda"
      description="El encuadre se calcula automáticamente para que el producto se vea completo. Puedes adjuntar la prenda real como referencia exacta."
      status={<StatusPill done label={reference ? "Referencia cargada" : "Configurado"} />}
    >
      <div className="grid grid-cols-3 gap-2 sm:gap-3" role="radiogroup" aria-label="Tipo de prenda">
        {GARMENTS.map((garment) => {
          const selected = garment.id === value;
          return (
            <button
              key={garment.id}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(garment.id)}
              className={cn(
                "relative flex h-full flex-col items-start gap-1.5 rounded-xl border p-2.5 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 sm:gap-2 sm:rounded-2xl sm:p-4",
                selected
                  ? "border-ink bg-[#f8f3e9] ring-1 ring-ink"
                  : "border-stone-200 bg-white hover:border-stone-400",
              )}
            >
              <span
                className={cn(
                  "grid h-8 w-8 place-items-center rounded-full border sm:h-10 sm:w-10",
                  selected
                    ? "border-ink bg-ink text-[#f5f0e5]"
                    : "border-stone-200 bg-[#f7f4ee] text-stone-600",
                )}
              >
                <GarmentGlyph kind={garment.id} className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
              </span>
              <span className="text-[10.5px] font-medium leading-[1.15] text-ink sm:text-[13.5px] sm:leading-tight">
                {garment.name}
              </span>
              <span className="inline-flex rounded-full bg-[#eee7da] px-1.5 py-0.5 text-[7.5px] font-medium uppercase leading-tight tracking-[0.06em] text-[#6f6555] sm:px-2 sm:text-[9px] sm:tracking-[0.08em]">
                {garment.framing}
              </span>
              <span className="hidden text-[11px] leading-relaxed text-stone-500 sm:block">
                {garment.description}
              </span>
              {selected && (
                <span className="absolute right-2 top-2 grid h-4.5 w-4.5 place-items-center rounded-full bg-ink text-[#f4efe6] sm:right-3 sm:top-3">
                  <CheckIcon className="h-3 w-3" strokeWidth={2.4} />
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-[#f2ede3]/70 px-3.5 py-2.5">
        <InfoIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8a7b65]" />
        <p className="text-[11px] leading-relaxed text-[#73675a] sm:text-[11.5px]">
          El encuadre del prompt cambia según la prenda. No tendrás que escribirlo: el plano se
          ajusta solo para que el producto nunca quede recortado.
        </p>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-3.5">
          <div>
            <label
              htmlFor="garment-color"
              className="flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.14em] text-stone-600"
            >
              Color de la prenda
              <span className="text-[9.5px] font-normal normal-case tracking-normal text-stone-400">
                Opcional · pero recomendado
              </span>
            </label>
            <div className="relative mt-2">
              {swatch && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 rounded-full border border-stone-300/80 shadow-inner"
                  style={{ backgroundColor: swatch }}
                />
              )}
              <input
                id="garment-color"
                type="text"
                value={color}
                maxLength={48}
                onChange={(event) => onColorChange(event.target.value)}
                placeholder="Ej. Negro, hueso, azul marino…"
                className={cn(
                  "w-full rounded-xl border border-stone-200 bg-white py-3 text-[13px] text-ink outline-none transition placeholder:text-stone-400 focus:border-[#8a7b65] focus:ring-2 focus:ring-[#8a7b65]/15",
                  swatch ? "pl-11 pr-3" : "px-3.5",
                )}
              />
            </div>
          </div>
          <div>
            <label
              htmlFor="garment-design"
              className="flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.14em] text-stone-600"
            >
              Diseño o estampado
              <span className="text-[9.5px] font-normal normal-case tracking-normal text-stone-400">
                Ubicación y escala
              </span>
            </label>
            <input
              id="garment-design"
              type="text"
              value={design}
              maxLength={140}
              onChange={(event) => onDesignChange(event.target.value)}
              placeholder="Ej. Logo centrado en el pecho, tipografía serif…"
              className="mt-2 w-full rounded-xl border border-stone-200 bg-white px-3.5 py-3 text-[13px] text-ink outline-none transition placeholder:text-stone-400 focus:border-[#8a7b65] focus:ring-2 focus:ring-[#8a7b65]/15"
            />
          </div>
        </div>

        <div>
          <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-stone-600">
            Foto real de la prenda
          </span>
          <input
            ref={inputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp,image/avif"
            className="sr-only"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) onFile(file);
              event.target.value = "";
            }}
          />
          <div
            onDragOver={(event) => {
              event.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(event) => {
              event.preventDefault();
              setDragging(false);
              const file = event.dataTransfer.files?.[0];
              if (file) onFile(file);
            }}
            className={cn(
              "mt-2 flex min-h-[138px] items-center justify-center rounded-xl border border-dashed p-3 transition-colors",
              dragging
                ? "border-[#8a7b65] bg-[#f1e9db]"
                : "border-stone-300 bg-white hover:border-[#a2907a]",
            )}
          >
            {reference ? (
              <div className="flex w-full items-center gap-3">
                <img
                  src={reference.dataUrl}
                  alt="Prenda de referencia cargada"
                  className="h-20 w-16 shrink-0 rounded-lg border border-stone-200 object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="inline-flex items-center gap-1 text-[10px] font-medium uppercase tracking-[0.1em] text-[#576344]">
                    <CheckIcon className="h-3 w-3" strokeWidth={2.4} /> Referencia lista
                  </p>
                  <p className="mt-1 truncate text-[11.5px] text-stone-700">{reference.name}</p>
                  <p className="mt-0.5 text-[10.5px] leading-snug text-stone-400">
                    La IA replicará esta prenda exactamente.
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={openPicker}
                      className="rounded-full border border-stone-300 px-2.5 py-1 text-[10px] font-medium text-stone-600 transition hover:border-ink hover:text-ink"
                    >
                      Reemplazar
                    </button>
                    <button
                      type="button"
                      onClick={onRemoveReference}
                      className="inline-flex items-center gap-1 rounded-full px-1.5 py-1 text-[10px] font-medium text-stone-500 transition hover:text-[#8b3a34]"
                    >
                      <XIcon className="h-3 w-3" /> Quitar
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={openPicker}
                className="group flex w-full flex-col items-center gap-1.5 rounded-lg px-2 py-3 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2"
              >
                <span className="grid h-9 w-9 place-items-center rounded-full bg-[#f2ece1] text-[#7b6d58] transition group-hover:bg-[#e9e0d0]">
                  <UploadIcon className="h-4 w-4" />
                </span>
                <span className="text-[11.5px] font-medium text-ink">Sube la foto de tu prenda</span>
                <span className="text-[10px] leading-snug text-stone-400">
                  Arrastra o toca aquí · JPG, PNG o WEBP · máx. 8 MB
                </span>
              </button>
            )}
          </div>
          <p className="mt-1.5 flex items-start gap-1.5 text-[9.5px] leading-snug text-stone-400">
            <ImageIcon className="mt-px h-3 w-3 shrink-0" />
            Solo se guarda en tu navegador. Se indica a la IA replicar color, diseño, ubicación y
            tamaño.
          </p>
        </div>
      </div>
    </StepShell>
  );
}

/* ---------------------------------- pose ---------------------------------- */

const GROUP_LABELS: Record<ModelId, string> = {
  sergio: "Sergio",
  natalia: "Natalia",
  pareja: "Pareja",
};

export function PoseStep({
  group,
  pose,
  onGroupChange,
  onPoseChange,
  onShuffle,
}: {
  group: ModelId;
  pose: PoseInfo;
  onGroupChange: (group: ModelId) => void;
  onPoseChange: (pose: PoseInfo) => void;
  onShuffle: () => void;
}) {
  return (
    <StepShell
      id="paso-pose"
      number="03"
      title="Biblioteca de poses naturales"
      description="Nada de maniquíes ni simetría de catálogo. Cada pose está escrita con contrapposto, peso real y lenguaje corporal humano."
      status={<StatusPill done label={`${POSES[group].length} poses`} />}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <div
          role="tablist"
          aria-label="Biblioteca de poses por identidad"
          className="flex w-full gap-1 rounded-full border border-stone-200/80 bg-[#f1ece2] p-1 sm:w-auto"
        >
          {MODELS.map((model) => {
            const active = model.id === group;
            return (
              <button
                key={model.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onGroupChange(model.id)}
                className={cn(
                  "flex-1 whitespace-nowrap rounded-full px-2.5 py-1.5 text-[10.5px] font-medium transition sm:flex-none sm:px-3.5 sm:text-[11.5px]",
                  active
                    ? "bg-white text-ink shadow-[0_1px_4px_rgba(26,25,22,0.12)]"
                    : "text-stone-500 hover:text-ink",
                )}
              >
                {GROUP_LABELS[model.id]}
                <span className={cn("ml-1 text-[9px]", active ? "text-stone-400" : "text-stone-400")}>
                  {POSES[model.id].length}
                </span>
              </button>
            );
          })}
        </div>
        <button
          type="button"
          onClick={onShuffle}
          className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white px-3 py-1.5 text-[10.5px] font-medium text-stone-600 transition hover:border-ink hover:text-ink"
        >
          <ShuffleIcon className="h-3.5 w-3.5" />
          Sorpréndeme
        </button>
      </div>

      <div className="mt-3 flex items-center gap-1.5 px-1">
        <SparkleIcon className="h-3 w-3 text-[#8a7b65]" />
        <p className="text-[10.5px] text-stone-500">
          Seleccionada:{" "}
          <span className="font-medium text-ink">{pose.title}</span>
          <span className="hidden sm:inline"> · biblioteca {GROUP_LABELS[group]}</span>
        </p>
      </div>

      <div className="mt-2.5 grid gap-2 sm:grid-cols-2" role="radiogroup" aria-label="Poses">
        {POSES[group].map((option, index) => {
          const selected = option.id === pose.id;
          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onPoseChange(option)}
              className={cn(
                "group flex items-start gap-2.5 rounded-xl border p-2.5 text-left transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 sm:gap-3 sm:p-3",
                selected
                  ? "border-ink bg-[#f8f3e9] ring-1 ring-ink"
                  : "border-stone-200 bg-white hover:border-stone-400 hover:bg-[#fbf8f2]",
              )}
            >
              <span
                className={cn(
                  "relative grid h-11 w-11 shrink-0 place-items-center rounded-lg border",
                  selected
                    ? "border-[#c5b7a2] bg-[#efe6d6] text-[#4f4638]"
                    : "border-stone-200 bg-[#f6f2ea] text-stone-500",
                )}
              >
                <PoseGlyph variant={option.variant} className="h-8 w-8" />
                <span className="absolute -left-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-ink px-1 font-mono text-[8px] text-[#f4efe6]">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-start justify-between gap-1.5">
                  <span className="text-[11.5px] font-medium leading-tight text-ink sm:text-[12.5px]">
                    {option.title}
                  </span>
                  {selected ? (
                    <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-ink text-[#f5f0e6]">
                      <CheckIcon className="h-2.5 w-2.5" strokeWidth={2.4} />
                    </span>
                  ) : (
                    <span className="mt-0.5 h-4 w-4 shrink-0 rounded-full border border-stone-300 transition group-hover:border-stone-500" />
                  )}
                </span>
                <span className="mt-1 block text-[10.5px] leading-[1.45] text-stone-500 sm:text-[11px]">
                  {option.detail}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <p className="mt-3 flex items-start gap-1.5 rounded-lg bg-[#f4efe6]/70 px-3 py-2 text-[10px] leading-snug text-stone-500">
        <InfoIcon className="mt-px h-3 w-3 shrink-0 text-[#8a7b65]" />
        Al elegir una pose de otra biblioteca, el modelo base de la sesión cambia automáticamente
        para mantener la coherencia del prompt.
      </p>
    </StepShell>
  );
}

/* -------------------------------- direction ------------------------------- */

export function DirectionStep({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  const toggleDirection = (text: string) => {
    if (value.includes(text)) {
      const next = value
        .replace(text, "")
        .replace(/\s{2,}/g, " ")
        .replace(/\.\s*\./g, ".")
        .trim();
      onChange(next);
      return;
    }
    const base = value.trim();
    onChange(base ? `${base} ${text}` : text);
  };

  return (
    <StepShell
      id="paso-instrucciones"
      number="04"
      title="Tu dirección, con tus palabras"
      description="Añade cualquier detalle de la sesión. Nosotros lo integramos con precisión en el prompt maestro, sin romper la identidad."
      status={<StatusPill label="Opcional" />}
    >
      <div className="flex items-center justify-between gap-3">
        <label
          htmlFor="free-direction"
          className="text-[11px] font-medium uppercase tracking-[0.14em] text-stone-600"
        >
          Instrucciones adicionales
        </label>
        <span className="font-mono text-[9.5px] text-stone-400">
          {value.length}/{MAX_FREE_TEXT}
        </span>
      </div>
      <div className="relative mt-2">
        <textarea
          id="free-direction"
          value={value}
          maxLength={MAX_FREE_TEXT}
          onChange={(event) => onChange(event.target.value)}
          rows={4}
          placeholder={
            "Ej. Quiero una pose más relajada, que estén caminando y riéndose. Que se vea más el tiro del pantalón y la tela en movimiento…"
          }
          className="w-full resize-y rounded-xl border border-stone-200 bg-white px-3.5 py-3 text-[12.5px] leading-relaxed text-ink outline-none transition placeholder:text-stone-400 focus:border-[#8a7b65] focus:ring-2 focus:ring-[#8a7b65]/15"
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            aria-label="Borrar instrucciones"
            className="absolute right-2.5 top-2.5 grid h-6 w-6 place-items-center rounded-full bg-[#f2ece1] text-stone-500 transition hover:bg-[#e8dfd1] hover:text-ink"
          >
            <XIcon className="h-3 w-3" />
          </button>
        )}
      </div>

      <div className="mt-4">
        <p className="mb-2.5 flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-stone-500">
          <SparkleIcon className="h-3 w-3 text-[#8a7b65]" />
          Instrucciones frecuentes
        </p>
        <div className="flex flex-wrap gap-1.5">
          {QUICK_DIRECTIONS.map((direction) => {
            const active = value.includes(direction.text);
            return (
              <button
                key={direction.label}
                type="button"
                aria-pressed={active}
                onClick={() => toggleDirection(direction.text)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10.5px] font-medium transition sm:text-[11px]",
                  active
                    ? "border-ink bg-ink text-[#f6f1e7]"
                    : "border-stone-300 bg-white text-stone-600 hover:border-[#a2907a] hover:text-ink",
                )}
              >
                {active ? <CheckIcon className="h-3 w-3" /> : <span className="text-stone-400">+</span>}
                {direction.label}
              </button>
            );
          })}
        </div>
      </div>
    </StepShell>
  );
}

/* ---------------------------------- style --------------------------------- */

export function StyleStep({
  value,
  onChange,
}: {
  value: StyleId;
  onChange: (id: StyleId) => void;
}) {
  const selected = STYLES.find((style) => style.id === value) ?? STYLES[0];

  return (
    <StepShell
      id="paso-estilo"
      number="05"
      title="El acabado fotográfico"
      description="Define la luz, el fondo y el nivel de producción. El formato 3:4 y la calidad de campaña ya viajan incluidos."
      status={<StatusPill done label="Formato 3:4" />}
    >
      <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4" role="radiogroup" aria-label="Estilo fotográfico">
        {STYLES.map((style, index) => {
          const active = style.id === value;
          return (
            <button
              key={style.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onChange(style.id)}
              className={cn(
                "group flex flex-col overflow-hidden rounded-xl border text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2",
                active
                  ? "border-ink shadow-[0_8px_22px_-18px_rgba(26,25,22,0.7)] ring-1 ring-ink"
                  : "border-stone-200 hover:-translate-y-0.5 hover:border-stone-400",
              )}
            >
              <div
                className="relative h-16 w-full overflow-hidden sm:h-[76px]"
                style={{ background: style.gradient }}
              >
                <span className="absolute -left-4 top-4 h-14 w-14 rounded-full border border-white/35 bg-white/10 backdrop-blur-[1px]" />
                <span className="absolute inset-y-0 left-[38%] w-px bg-white/25" />
                <span className="absolute -right-3 top-2 h-9 w-9 rounded-full border border-white/20 bg-white/10" />
                <span className="absolute right-2 top-1/2 h-10 w-10 -translate-y-1/2 rounded-full border border-white/40 bg-white/15 shadow-lg" />
                <span className="absolute inset-x-0 top-1/2 h-px bg-white/15" />
                <span className="absolute bottom-1.5 left-2 inline-flex items-center gap-1 font-mono text-[8px] uppercase tracking-[0.18em] text-white/80">
                  <CameraIcon className="h-2.5 w-2.5" /> 0{index + 1}
                </span>
                <span className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-black/25 to-transparent" />
                {active && (
                  <span className="absolute right-1.5 top-1.5 grid h-5 w-5 place-items-center rounded-full bg-ink text-[#f4efe6]">
                    <CheckIcon className="h-3 w-3" strokeWidth={2.4} />
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col bg-white px-2 py-2 sm:px-2.5 sm:py-2.5">
                <p className="text-[10.5px] font-medium leading-tight text-ink sm:text-[12px]">
                  {style.name}
                </p>
                <p className="mt-0.5 text-[8.5px] uppercase tracking-[0.1em] text-stone-400 sm:text-[9px]">
                  {style.tagline}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-3.5 rounded-xl border border-[#e3dbcb] bg-[#f4eee3]/80 px-3.5 py-3">
        <p className="text-[9.5px] font-medium uppercase tracking-[0.16em] text-[#8a7b65]">
          Acabado seleccionado
        </p>
        <p className="mt-1 text-[11.5px] leading-relaxed text-[#5f5547]">
          <span className="font-medium text-[#3f382d]">{selected.name}.</span>{" "}
          {selected.description}
        </p>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {[
          { icon: <CameraIcon className="h-3.5 w-3.5" />, label: "Formato", value: "3:4 vertical" },
          { icon: <SparkleIcon className="h-3.5 w-3.5" />, label: "Calidad", value: "Campaña real" },
          { icon: <LockIcon className="h-3.5 w-3.5" />, label: "Rostro", value: "Bloqueado" },
        ].map((item) => (
          <div
            key={item.label}
            className="flex flex-col gap-1 rounded-lg border border-stone-200/80 bg-white px-2.5 py-2"
          >
            <span className="flex items-center gap-1 text-stone-400">{item.icon}</span>
            <span className="text-[8.5px] uppercase tracking-[0.12em] text-stone-400">
              {item.label}
            </span>
            <span className="text-[10.5px] font-medium text-ink">{item.value}</span>
          </div>
        ))}
      </div>
    </StepShell>
  );
}
