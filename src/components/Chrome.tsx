import { MODELS, STEP_META } from "../data/studio";
import { cn } from "../utils/cn";
import {
  ArrowDownIcon,
  ArrowRightIcon,
  CheckIcon,
  GeminiMark,
  ImageIcon,
  LockIcon,
  ResetIcon,
  SparkleIcon,
} from "./icons";

export function Header({ onReset }: { onReset: () => void }) {
  return (
    <header className="sticky top-0 z-40 border-b border-stone-300/50 bg-[#f4f0e8]/90 backdrop-blur-xl">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex h-[60px] items-center justify-between gap-3 sm:h-16">
          <a href="#top" className="group flex shrink-0 items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-[9px] bg-ink font-display text-[19px] leading-none text-[#f5f0e5] transition group-hover:bg-[#3a352c] sm:h-9 sm:w-9">
              L
            </span>
            <span className="block">
              <span className="block font-display text-[16px] leading-none tracking-[0.14em] text-ink sm:text-[17px]">
                LEM MODA
              </span>
              <span className="mt-[3px] block text-[7px] uppercase tracking-[0.24em] text-stone-500 sm:text-[7.5px]">
                Estudio virtual
              </span>
            </span>
          </a>

          <nav aria-label="Navegación del estudio" className="hidden items-center gap-6 md:flex">
            {[
              { label: "Estudio", href: "#estudio" },
              { label: "Biblioteca de poses", href: "#paso-pose" },
              { label: "Acabados", href: "#paso-estilo" },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[10.5px] font-medium uppercase tracking-[0.12em] text-stone-500 transition hover:text-ink"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden items-center -space-x-2 sm:flex">
              {MODELS.slice(0, 2).map((model) => (
                <img
                  key={model.id}
                  src={model.image}
                  alt=""
                  className="h-6 w-6 rounded-full border-2 border-[#f4f0e8] object-cover"
                />
              ))}
            </div>
            <span className="hidden items-center gap-1.5 rounded-full border border-stone-300/80 bg-white/50 px-2.5 py-1 text-[8.5px] font-medium uppercase tracking-[0.12em] text-stone-500 xl:inline-flex">
              <LockIcon className="h-2.5 w-2.5" />
              Identidades fijas
            </span>
            <button
              type="button"
              onClick={onReset}
              aria-label="Empezar una nueva sesión"
              className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 bg-white/60 px-2.5 py-1.5 text-[9px] font-medium uppercase tracking-[0.08em] text-stone-600 transition hover:border-ink hover:bg-white hover:text-ink sm:px-3 sm:text-[10px] sm:tracking-[0.1em]"
            >
              <ResetIcon className="h-3 w-3 shrink-0" />
              <span className="whitespace-nowrap">
                Nueva<span className="hidden sm:inline"> sesión</span>
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export function Hero({
  onStart,
  onSeePrompt,
}: {
  onStart: () => void;
  onSeePrompt: () => void;
}) {
  const sergio = MODELS[0];
  const natalia = MODELS[1];

  return (
    <section className="relative overflow-hidden border-b border-stone-300/40">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-4 h-72 w-72 rounded-full bg-[#e6dac6]/70 blur-3xl" />
        <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-[#dcd3c2]/50 blur-3xl" />
        <div className="absolute inset-y-0 right-[38%] hidden w-px bg-stone-300/40 lg:block" />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-4 pb-8 pt-8 sm:px-6 sm:pb-10 sm:pt-12 lg:px-8 lg:pb-12 lg:pt-14">
        <div className="grid items-center gap-8 lg:grid-cols-[1.5fr_0.8fr] lg:gap-14">
          <div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="inline-flex items-center gap-2 text-[8.5px] font-medium uppercase tracking-[0.24em] text-[#7d6f5b] sm:text-[9.5px]">
                <span className="h-px w-6 bg-[#a4937b] sm:w-9" />
                Estudio virtual de modelos
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-stone-300/70 bg-white/50 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.12em] text-stone-500">
                <GeminiMark className="h-2.5 w-2.5 text-[#7d6f5b]" />
                Gemini · Nano Banana
              </span>
            </div>

            <h1 className="mt-4 max-w-[16ch] font-display text-[42px] font-medium leading-[0.94] tracking-[-0.025em] text-ink sm:text-[58px] lg:text-[70px]">
              Tu próxima campaña,
              <span className="mt-1 block italic text-[#8b7a63]">en un solo prompt.</span>
            </h1>

            <p className="mt-4 max-w-[46ch] text-[12.5px] leading-relaxed text-stone-600 sm:mt-5 sm:text-[13.5px]">
              Selecciona identidad, prenda y dirección. LEM convierte cada decisión en un{" "}
              <span className="font-medium text-ink">prompt maestro en inglés</span>, listo para
              generar fotografía de moda real con los rostros de Sergio y Natalia bloqueados.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onStart}
                className="group inline-flex items-center gap-2.5 rounded-full bg-ink px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#f7f2e8] transition hover:bg-[#363129] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-[#f4f0e8]"
              >
                Empezar la sesión
                <ArrowDownIcon className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
              </button>
              <button
                type="button"
                onClick={onSeePrompt}
                className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white/60 px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.13em] text-stone-600 transition hover:border-ink hover:bg-white hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-[#f4f0e8]"
              >
                Ver prompt en vivo
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-7 grid max-w-md grid-cols-3 gap-3 border-t border-stone-300/70 pt-4">
              {[
                { value: "02", label: "Identidades fijas" },
                { value: "27", label: "Poses naturales" },
                { value: "3:4", label: "Formato campaña" },
              ].map((stat, index) => (
                <div key={stat.label} className={cn(index > 0 && "border-l border-stone-300/70 pl-3")}>
                  <p className="font-display text-[24px] leading-none text-ink sm:text-[28px]">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[7.5px] uppercase tracking-[0.14em] text-stone-500 sm:text-[8.5px]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="relative overflow-hidden rounded-[28px] bg-[#1b1915] p-4 text-[#f3ede1] shadow-[0_36px_70px_-40px_rgba(20,18,14,0.8)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-16 font-display text-[190px] leading-none text-white/[0.045]"
              >
                L
              </div>
              <div className="relative flex items-center justify-between gap-2 border-b border-white/10 pb-3">
                <p className="text-[8px] uppercase tracking-[0.22em] text-[#b6a98f]">
                  Identity kit · LEM
                </p>
                <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2 py-0.5 text-[7.5px] uppercase tracking-[0.14em] text-[#c9bda8]">
                  <LockIcon className="h-2.5 w-2.5" /> Fijado
                </span>
              </div>

              <div className="relative mt-3 grid grid-cols-2 gap-2.5">
                {[
                  { model: sergio, tag: "01 · Hombre · 1.75 m" },
                  { model: natalia, tag: "02 · Mujer · 1.65 m" },
                ].map(({ model, tag }) => (
                  <div
                    key={model.id}
                    className="relative overflow-hidden rounded-xl border border-white/10 bg-white/5"
                  >
                    <img
                      src={model.image}
                      alt={model.imageAlt}
                      className="aspect-[4/5] w-full object-cover opacity-95"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#12110e]/85 via-[#12110e]/5 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-2.5">
                      <p className="font-display text-[21px] leading-none text-[#f7f1e5]">
                        {model.firstName}
                      </p>
                      <p className="mt-1 text-[7px] uppercase tracking-[0.14em] text-[#c3b6a1]">
                        {tag}
                      </p>
                    </div>
                    <span className="absolute left-2 top-2 rounded-full bg-black/40 px-1.5 py-0.5 font-mono text-[7px] tracking-[0.1em] text-[#ede4d4] backdrop-blur-sm">
                      {model.index}
                    </span>
                  </div>
                ))}
              </div>

              <a
                href="#paso-modelo"
                className="group relative mt-3 flex items-center gap-2.5 overflow-hidden rounded-xl border border-white/10 bg-white/5 p-1.5 pr-3 transition hover:border-white/25 hover:bg-white/[0.08]"
              >
                <img
                  src="/images/pareja.jpg"
                  alt="Sergio y Natalia juntos, modo pareja"
                  className="h-12 w-10 shrink-0 rounded-lg object-cover object-top"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[7px] uppercase tracking-[0.18em] text-[#a49378]">
                    Modo pareja · 14 poses
                  </p>
                  <p className="mt-0.5 truncate font-display text-[16px] leading-none text-[#f4eee2]">
                    Sergio + Natalia
                  </p>
                  <p className="mt-1 truncate text-[8px] text-[#a99d89]">
                    Química real, no dos modelos lado a lado.
                  </p>
                </div>
                <ArrowRightIcon className="h-3.5 w-3.5 shrink-0 text-[#b6a98f] transition-transform group-hover:translate-x-0.5" />
              </a>

              <div className="relative mt-3 flex items-start gap-2 border-t border-white/10 pt-3">
                <LockIcon className="mt-0.5 h-3 w-3 shrink-0 text-[#a49378]" />
                <p className="text-[9px] leading-relaxed text-[#a99d89]">
                  Rostro, estructura facial y proporciones protegidos en cada generación. Modo
                  pareja disponible con química real.
                </p>
              </div>

              <div className="relative mt-3 flex items-center justify-between border-t border-white/10 pt-3">
                <span className="font-mono text-[7.5px] uppercase tracking-[0.16em] text-[#8c8171]">
                  LEM · Colombia · 2026
                </span>
                <span className="flex items-center gap-1 text-[7.5px] uppercase tracking-[0.12em] text-[#b6a98f]">
                  <SparkleIcon className="h-2.5 w-2.5" /> Real people
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Stepper({
  activeStep,
  onStepClick,
}: {
  activeStep: number;
  onStepClick: (index: number) => void;
}) {
  return (
    <div className="mt-5 rounded-2xl border border-stone-300/60 bg-[#fbf8f2]/90 p-1.5 shadow-[0_12px_30px_-28px_rgba(26,25,22,0.6)] backdrop-blur">
      <div className="flex items-stretch gap-1 overflow-x-auto scroll-slim">
        {STEP_META.map((step, index) => {
          const active = index === activeStep;
          const done = index < activeStep;
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => onStepClick(index)}
              aria-current={active ? "step" : undefined}
              className={cn(
                "group flex min-w-[118px] flex-1 items-center gap-2 rounded-xl px-2 py-2 text-left transition sm:min-w-0 sm:px-2.5",
                active ? "bg-white shadow-[0_1px_6px_rgba(26,25,22,0.1)]" : "hover:bg-white/60",
              )}
            >
              <span
                className={cn(
                  "grid h-6 w-6 shrink-0 place-items-center rounded-full border font-mono text-[8.5px] transition",
                  active
                    ? "border-ink bg-ink text-[#f5f0e5]"
                    : done
                      ? "border-[#b9c4aa] bg-[#eef1e8] text-[#556346]"
                      : "border-stone-300 text-stone-400 group-hover:border-stone-400",
                )}
              >
                {done ? <CheckIcon className="h-3 w-3" strokeWidth={2.4} /> : `0${index + 1}`}
              </span>
              <span className="min-w-0">
                <span
                  className={cn(
                    "block truncate text-[10px] font-medium leading-tight sm:text-[11px]",
                    active ? "text-ink" : "text-stone-500",
                  )}
                >
                  {step.label}
                </span>
                <span className="mt-0.5 hidden truncate text-[7.5px] uppercase tracking-[0.1em] text-stone-400 sm:block">
                  {step.caption}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function StudioGuide() {
  return (
    <section
      aria-labelledby="guide-title"
      className="relative overflow-hidden rounded-[26px] bg-[#1b1915] px-5 py-6 text-[#f2ecdf] sm:px-7 sm:py-7"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -right-6 font-display text-[190px] leading-none text-white/[0.035]"
      >
        L
      </div>
      <div className="relative">
        <p className="flex items-center gap-2 text-[8px] uppercase tracking-[0.22em] text-[#b6a98f]">
          <span className="h-px w-5 bg-[#8c7a5f]" />
          Reglas del estudio
        </p>
        <h2
          id="guide-title"
          className="mt-2 max-w-[22ch] font-display text-[27px] leading-[1.05] sm:text-[32px]"
        >
          Real, natural, <span className="italic text-[#b9a98e]">inconfundible.</span>
        </h2>
        <div className="mt-5 grid gap-4 border-t border-white/10 pt-5 sm:grid-cols-3">
          {[
            {
              n: "01",
              icon: <LockIcon className="h-3.5 w-3.5" />,
              title: "Rostro bloqueado",
              text: "La identidad de Sergio y Natalia viaja anclada en cada prompt. La misma cara, siempre.",
            },
            {
              n: "02",
              icon: <ImageIcon className="h-3.5 w-3.5" />,
              title: "Prenda replicada",
              text: "Tu foto de referencia manda sobre color, estampado, ubicación y escala del diseño.",
            },
            {
              n: "03",
              icon: <SparkleIcon className="h-3.5 w-3.5" />,
              title: "Poses con peso real",
              text: "Contrapposto, manos humanas y expresión viva. Nada de maniquíes ni simetría de catálogo.",
            },
          ].map((item) => (
            <div key={item.n}>
              <div className="flex items-center gap-2 text-[#c0b198]">
                <span className="grid h-6 w-6 place-items-center rounded-full border border-white/15">
                  {item.icon}
                </span>
                <span className="font-mono text-[8px] tracking-[0.14em] text-[#8c8171]">{item.n}</span>
              </div>
              <h3 className="mt-2 text-[11.5px] font-medium text-[#f2ecdf]">{item.title}</h3>
              <p className="mt-1 text-[10px] leading-relaxed text-[#a99d89]">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-stone-300/50 bg-[#efeae0]/70 pb-[82px] lg:pb-0">
        <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-3 px-4 py-6 pb-8 sm:flex-row sm:items-center sm:px-6 sm:pb-6 lg:px-8">
        <div className="flex items-center gap-2.5">
          <span className="grid h-7 w-7 place-items-center rounded-[7px] bg-ink font-display text-[15px] leading-none text-[#f5f0e5]">
            L
          </span>
          <div>
            <p className="font-display text-[13px] leading-none tracking-[0.14em] text-ink">
              LEM MODA
            </p>
            <p className="mt-1 text-[7.5px] uppercase tracking-[0.18em] text-stone-500">
              Estudio virtual de modelos
            </p>
          </div>
        </div>
        <p className="text-[9px] uppercase tracking-[0.12em] text-stone-500">
          © 2026 LEM MODA · Herramienta interna del equipo creativo
        </p>
        <a
          href="#top"
          className="inline-flex items-center gap-1 text-[9px] font-medium uppercase tracking-[0.12em] text-stone-500 transition hover:text-ink"
        >
          Volver arriba
          <ArrowRightIcon className="h-3 w-3 -rotate-90" />
        </a>
      </div>
    </footer>
  );
}
