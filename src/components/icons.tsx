import type { SVGProps } from "react";
import type { GarmentId, PoseVariant } from "../data/studio";

type IconProps = SVGProps<SVGSVGElement>;

function Base({ children, ...props }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export function CopyIcon(props: IconProps) {
  return (
    <Base {...props}>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M15 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h3" />
    </Base>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="m4.5 12.5 5 5L20 6.5" />
    </Base>
  );
}

export function LockIcon(props: IconProps) {
  return (
    <Base {...props}>
      <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" />
      <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
      <path d="M12 15v2" />
    </Base>
  );
}

export function UploadIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M12 16V4" />
      <path d="m7.5 8.5 4.5-4.5 4.5 4.5" />
      <path d="M4.5 15v3a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-3" />
    </Base>
  );
}

export function XIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="m6 6 12 12M18 6 6 18" />
    </Base>
  );
}

export function SparkleIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M12 3.5c.6 4.3 2.2 5.9 6.5 6.5-4.3.6-5.9 2.2-6.5 6.5-.6-4.3-2.2-5.9-6.5-6.5 4.3-.6 5.9-2.2 6.5-6.5Z" />
      <path d="M18.5 16.5c.3 2 1.1 2.8 3 3-1.9.3-2.7 1.1-3 3-.3-1.9-1.1-2.7-3-3 1.9-.2 2.7-1 3-3Z" />
    </Base>
  );
}

export function ShuffleIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M3.5 6.5h3.2c1.2 0 2.3.6 3 1.6l5 7.8c.7 1 1.8 1.6 3 1.6h2.8" />
      <path d="m17.5 14.5 3 3-3 3" />
      <path d="M3.5 17.5h3.2c1.2 0 2.3-.6 3-1.6l1-1.5" />
      <path d="m13.6 9.8.9-1.5c.7-1 1.8-1.6 3-1.6h3" />
      <path d="m17.5 3.5 3 3-3 3" />
    </Base>
  );
}

export function DownloadIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M12 4v12" />
      <path d="m7.5 11.5 4.5 4.5 4.5-4.5" />
      <path d="M4.5 19.5h15" />
    </Base>
  );
}

export function ExternalIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M14 4.5h5.5V10" />
      <path d="M19.5 4.5 11 13" />
      <path d="M18 14v4.5a2 2 0 0 1-2 2H5.5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2H10" />
    </Base>
  );
}

export function ResetIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M4 10.5a8 8 0 1 1 2.4 7" />
      <path d="M4 4.5v6h6" />
    </Base>
  );
}

export function ArrowDownIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M12 4v16" />
      <path d="m6 14 6 6 6-6" />
    </Base>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M4 12h16" />
      <path d="m14 6 6 6-6 6" />
    </Base>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="m6 9 6 6 6-6" />
    </Base>
  );
}

export function CameraIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M4 8.5h2.5L8 6h8l1.5 2.5H20a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 20 19.5H4A1.5 1.5 0 0 1 2.5 18v-8A1.5 1.5 0 0 1 4 8.5Z" />
      <circle cx="12" cy="13.5" r="3.4" />
    </Base>
  );
}

export function InfoIcon(props: IconProps) {
  return (
    <Base {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 11v5.5" />
      <path d="M12 7.8h.01" />
    </Base>
  );
}

export function ImageIcon(props: IconProps) {
  return (
    <Base {...props}>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
      <circle cx="8.5" cy="9.5" r="1.6" />
      <path d="m4.5 17 4.7-4.7a2 2 0 0 1 2.8 0l2.2 2.2 1.5-1.5a2 2 0 0 1 2.8 0l2 2" />
    </Base>
  );
}

export function GarmentGlyph({ kind, ...props }: IconProps & { kind: GarmentId }) {
  if (kind === "camiseta") {
    return (
      <Base {...props}>
        <path d="M8.5 5.5 5 7.5 3 12l3 1.6 1.4-2.3V20h11.2V11.3L20 13.6 21 12l-2-4.5-3.5-2a3.4 3.4 0 0 1-7 0Z" />
        <path d="M8.5 5.5a3.5 3.5 0 0 0 7 0" />
      </Base>
    );
  }

  if (kind === "pantalon") {
    return (
      <Base {...props}>
        <path d="M6 3.5h12l-.7 8-1.1 9h-3.3L12 12.7 11.1 20.5H7.8l-1.1-9L6 3.5Z" />
        <path d="M6 7h12" />
        <path d="M10 7v2.5M14 7v2.5" />
      </Base>
    );
  }

  return (
    <Base {...props}>
      <circle cx="12" cy="4.6" r="1.9" />
      <path d="M8 8.5h8l1.2 6H6.8L8 8.5Z" />
      <path d="M9.5 8.5 12 14.5l2.5-6" />
      <path d="M9 14.5 8 21M15 14.5 16 21" />
      <path d="M12 14.5V21" />
    </Base>
  );
}

export function PoseGlyph({
  variant,
  ...props
}: IconProps & { variant: PoseVariant }) {
  const couple = variant === "hands" || variant === "embrace";

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {couple ? (
        <>
          <circle cx="18" cy="10" r="3.4" />
          <path d="M18 13.4c-2.8 1.6-3.8 4.3-3.8 7.6v6h3.6l-.9 10" />
          <path d="M21 21c2.4 1.8 5.8 2.9 8.6 2.2" />
          <path d="M16 27h6" />
          <path d="M14.2 27c-1.8 2.6-2.4 5.4-2 8.4" />
          <circle cx="33" cy="12" r="3" />
          <path d="M33 15c2.4 1.4 3.4 3.8 3.4 6.6v5.6h-3l.7 9.8" />
          <path d="M36.4 21.5c.8-1.5.4-3.2-1.2-4.2" />
          <path d="M30 22c-2.3 1.5-3 3.3-2.4 5.6" />
          {variant === "hands" ? (
            <path d="M23.6 23.6c2.6 1.5 5.5 1.8 8.4.6" />
          ) : (
            <path d="M25.5 17.5c2.5-3.8 7-4 8.7-1.2" />
          )}
        </>
      ) : variant === "sit" ? (
        <>
          <circle cx="20" cy="10" r="3.6" />
          <path d="M20 13.6c-1.8 3-2.2 6.2-1.6 9.4" />
          <path d="M18.6 23c3.5 1 7.5.2 10.2-2.4" />
          <path d="M28.8 20.6c2.2 1.7 3.5 4.4 3.2 7.2" />
          <path d="M18.4 22.6c-2.5 3.3-2.6 7.4-.3 10.6" />
          <path d="M18 33.2h11" />
          <path d="M20 15.5c2.8 1.4 5.4 1.4 7.8 0" />
        </>
      ) : (
        <>
          <circle cx="24" cy="9" r="3.8" />
          <path d="M24 12.8c-2 3.2-2.3 6.8-1 10.6" />
          {variant === "walk" ? (
            <>
              <path d="M23 23.4c-2.7 3.2-3.2 7.4-1.6 11.8" />
              <path d="M23 23.4c2.5 3.5 3.2 7.7 1.6 11.8" />
              <path d="M21.4 35.2 17 41M24.6 35.2 29.8 41" />
              <path d="M22.6 17c-3.2 2-4.6 5-4.2 8.6M25.4 17c3.2 2 4.6 5 4.2 8.6" />
            </>
          ) : variant === "back" ? (
            <>
              <path d="M23 23v12" />
              <path d="M23 23c-2.7 3-3.2 6.8-1.5 10.2" />
              <path d="M23 23c2.7 3 3.2 6.8 1.5 10.2" />
              <path d="M16.5 40.5h13" />
              <path d="M22 17c-3.4 2-4.8 5.2-4.4 9M26 17c3 1.6 4.4 4.2 4.4 7.4" />
              <path d="M25.4 11.6c1.2-.5 2.3-.3 3.2.6" />
            </>
          ) : variant === "turn" ? (
            <>
              <path d="M22.8 23.2c-3 2.8-3.8 6.6-2.6 10.4" />
              <path d="M22.8 23.2c2.4 2.5 3.1 5.7 2.3 9" />
              <path d="M20.8 34.6 18 41M25.6 34.6 28.6 41" />
              <path d="M21.4 16.6c-3.6 1.6-5.2 4.6-4.6 8.2M26 16.6c2.8 1.2 4.4 3.8 4.4 6.8" />
            </>
          ) : variant === "lean" ? (
            <>
              <path d="M23.8 23.2c-2.2 3-2.8 6.2-1.8 9.6" />
              <path d="M23.4 23.2c2.4 2.8 3.2 5.8 2.6 9.4" />
              <path d="M22 32.8 19.6 41M26 32.8 22.4 41" />
              <path d="M22.4 16.8c-3.8 1.8-5.4 4.8-4.8 8.8M26.6 16.8c3 1.4 4.6 3.8 4.8 6.6" />
              <path d="M32 6v34" />
            </>
          ) : (
            <>
              <path d="M23.6 23.2c-2.6 3-3.2 6.6-2 10.2" />
              <path d="M23.6 23.2c2.4 2.7 3.1 6 2.2 9.2" />
              <path d="M21.6 33.4 19.4 41M25.8 32.4 29.4 41" />
              <path d="M22.4 16.6c-3.2 2.4-4.2 5.4-3.6 9M25.8 16.8c2.6 2.2 3.4 5 2.8 7.8" />
              <path d="M18.8 26c-1.4 1.2-2 3-1.6 4.8" />
            </>
          )}
        </>
      )}
    </svg>
  );
}

export function GeminiMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M12 2.5c.6 5.2 2.4 7.1 7.4 7.9.4.1.4.7 0 .8-5 .8-6.8 2.7-7.4 7.9-.1.4-.7.4-.8 0-.6-5.2-2.4-7.1-7.4-7.9-.4-.1-.4-.7 0-.8 5-.8 6.8-2.7 7.4-7.9.1-.4.7-.4.8 0Z"
        fill="currentColor"
        opacity="0.9"
      />
      <path
        d="M18.7 16.4c.2 2.2 1 3 3.2 3.4.2 0 .2.3 0 .4-2.2.3-3 1.2-3.2 3.4 0 .2-.3.2-.4 0-.2-2.2-1-3-3.2-3.4-.2 0-.2-.3 0-.4 2.2-.3 3-1.2 3.2-3.4 0-.2.3-.2.4 0Z"
        fill="currentColor"
        opacity="0.55"
      />
    </svg>
  );
}
