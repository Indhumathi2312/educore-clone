import React from "react";

interface IconProps {
  className?: string;
  size?: number;
  color?: string;
  strokeWidth?: number;
}

export function MonitorIcon({
  className,
  size = 16,
  color = "currentColor",
  strokeWidth = 1.6,
}: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="3"
        y="4.5"
        width="18"
        height="13.5"
        rx="1.5"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9 21H15"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HandIcon({
  className,
  size = 16,
  color = "currentColor",
  strokeWidth = 1.6,
}: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4.001 13.313C3.492 12.417 3.801 11.277 4.694 10.762C5.586 10.247 6.728 10.548 7.249 11.438L9 14.25V4.125C9 3.089 9.84 2.25 10.875 2.25C11.911 2.25 12.75 3.089 12.75 4.125V9.375C12.75 8.339 13.59 7.5 14.625 7.5C15.661 7.5 16.5 8.339 16.5 9.375V10.875C16.5 9.839 17.34 9 18.375 9C19.411 9 20.25 9.839 20.25 10.875V14.25C20.25 18.392 16.892 21.75 12.75 21.75C8.608 21.75 7.518 19.5 4.001 13.313Z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CertificateIcon({
  className,
  size = 16,
  color = "currentColor",
  strokeWidth = 1.6,
}: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path d="M6.75 12.75H11.25" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6.75 9.75H11.25" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="18.375" cy="11.625" r="4.125" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
      <path
        d="M15.75 18H3.75C3.336 18 3 17.664 3 17.25V5.25C3 4.836 3.336 4.5 3.75 4.5H20.25C20.664 4.5 21 4.836 21 5.25V8.443"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.75 14.807V21L18.375 19.5L21 21V14.807"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DirectionIcon({
  className,
  size = 18,
  color = "#0f0f0f",
  strokeWidth = 2.2,
}: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path d="M9.75 8.25H14.25" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M21.524 14.467L17.432 5.156C16.553 4.277 15.129 4.277 14.25 5.156V15.75" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9.75 15.75V5.156C8.871 4.277 7.447 4.277 6.568 5.156L2.476 14.467" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="6" cy="15.75" r="3.75" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="18" cy="15.75" r="3.75" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function LayersIcon({
  className,
  size = 18,
  color = "#0f0f0f",
  strokeWidth = 2.2,
}: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path d="M3 16.5L12 21.75L21 16.5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 12L12 17.25L21 12" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 7.5L12 12.75L21 7.5L12 2.25L3 7.5Z" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function LaptopIcon({
  className,
  size = 18,
  color = "#0f0f0f",
  strokeWidth = 2.2,
}: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path d="M3.75 16.5V6.75C3.75 5.922 4.422 5.25 5.25 5.25H18.75C19.578 5.25 20.25 5.922 20.25 6.75V16.5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M2.25 16.5H21.75V18C21.75 18.828 21.078 19.5 20.25 19.5H3.75C2.922 19.5 2.25 18.828 2.25 18V16.5Z" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M13.5 8.25H10.5" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function MinusIcon({
  className,
  size = 16,
  color = "currentColor",
}: IconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M3.75 12H20.25" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PlusIcon({
  className,
  size = 16,
  color = "currentColor",
}: IconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M3.75 12H20.25" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 3.75V20.25" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CheckBoxIcon({
  className,
  size = 14,
  color = "currentColor",
}: IconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 12.75L9.75 16.5L18.75 7.5" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ClockIcon({
  className,
  size = 12,
  color = "currentColor",
}: IconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 6.75V12H17.25" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function TimerIcon({
  className,
  size = 20,
  color = "currentColor",
}: IconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12.75" r="8.25" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 12.75L15.75 9" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9.75 1.5H14.25" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function BookIcon({
  className,
  size = 20,
  color = "currentColor",
}: IconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 8.25C12 6.593 13.343 5.25 15 5.25H21.75V18.75H15C13.343 18.75 12 20.093 12 21.75" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M2.25 18.75H9C10.657 18.75 12 20.093 12 21.75V8.25C12 6.593 10.657 5.25 9 5.25H2.25V18.75Z" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ScreenStatIcon({
  className,
  size = 20,
  color = "currentColor",
}: IconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="4.5" width="18" height="13.5" rx="1.5" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 21H15" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 14.25H21" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 18V21" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function StarIcon({
  className,
  size = 12,
  color = "#ff6836",
}: IconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true">
      <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14l-5-4.87 7.1-1.01L12 2z" />
    </svg>
  );
}

export function UpgradeMonitorIcon({
  className,
  size = 16,
  color = "#ffffff",
}: IconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="4.5" width="18" height="13.5" rx="1.5" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 21H15" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9.75 10.5L12 8.25L14.25 10.5" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 8.25V14.25" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function VideoStatIcon({
  className,
  size = 16,
  color = "#ffffff",
}: IconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2.25" y="6" width="16.5" height="12" rx="0.75" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18.75 10.5L23.25 7.5V16.5L18.75 13.5" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function InfinityStatIcon({
  className,
  size = 16,
  color = "#ffffff",
}: IconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M18.75 3.75L21 6L18.75 8.25" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3 12C3 8.686 5.686 6 9 6H21" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5.25 15.75L3 18L5.25 20.25" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M21 12C21 15.314 18.314 18 15 18H3" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function FaqQuestionIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="faqGrad" x1="10.1" y1="0" x2="2.8" y2="13" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.7" />
        </linearGradient>
      </defs>
      <path
        d="M6.5 0C2.91 0 0 2.91 0 6.5C0 10.09 2.91 13 6.5 13C10.09 13 13 10.09 13 6.5C12.996 2.912 10.088 0.004 6.5 0ZM6.5 10.5C6.086 10.5 5.75 10.164 5.75 9.75C5.75 9.336 6.086 9 6.5 9C6.914 9 7.25 9.336 7.25 9.75C7.25 10.164 6.914 10.5 6.5 10.5ZM7 7.455V7.5C7 7.776 6.776 8 6.5 8C6.224 8 6 7.776 6 7.5V7C6 6.724 6.224 6.5 6.5 6.5C7.327 6.5 8 5.937 8 5.25C8 4.562 7.327 4 6.5 4C5.673 4 5 4.563 5 5.25V5.5C5 5.776 4.776 6 4.5 6C4.224 6 4 5.776 4 5.5V5.25C4 4.01 5.121 3 6.5 3C7.879 3 9 4.01 9 5.25C9 6.336 8.14 7.246 7 7.455Z"
        fill="url(#faqGrad)"
      />
    </svg>
  );
}

export function FooterBadgeIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
      <rect width="40" height="40" rx="8" fill="url(#footerBadgeBg)" />
      <path
        d="M18.366 23.946C18.084 24.563 17.143 26 14.5 26C14.224 26 14 25.776 14 25.5C14 22.857 15.438 21.916 16.054 21.634C16.306 21.519 16.604 21.63 16.716 21.882C16.828 22.134 16.721 22.43 16.469 22.544C16.067 22.728 15.18 23.317 15.024 24.976C16.683 24.82 17.274 23.933 17.456 23.531C17.571 23.279 17.868 23.168 18.118 23.284C18.369 23.399 18.481 23.695 18.366 23.946ZM25.991 14.946C25.963 14.439 25.56 14.036 25.053 14.009C24.267 13.962 22.258 14.034 20.591 15.701L17.5 18.794C17.305 18.989 16.988 18.989 16.793 18.794C16.597 18.599 16.597 18.282 16.792 18.087L18.452 16.426C18.61 16.268 18.498 16 18.276 16H16.647C16.382 15.999 16.127 16.104 15.938 16.293L13.794 18.438C13.307 18.924 13.575 19.997 14.361 20.135L16.765 20.471L19.528 23.234L19.864 25.639C19.946 26.228 20.896 26.647 21.563 26.206L23.708 24.063C23.895 23.875 24 23.621 24 23.353V21.724C24 21.454 23.694 21.374 23.573 21.548L21.913 23.208C21.717 23.404 21.374 23.39 21.181 23.182C21.011 22.987 21.028 22.683 21.218 22.488L24.298 19.409C25.966 17.741 26.038 15.732 25.991 14.945V14.946Z"
        fill="url(#footerBadgeFg)"
      />
      <defs>
        <linearGradient id="footerBadgeBg" x1="20" y1="0" x2="20" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3A3A3A" />
          <stop offset="1" stopColor="#0F0F0F" />
        </linearGradient>
        <linearGradient id="footerBadgeFg" x1="22.354" y1="14.446" x2="15.689" y2="26.112" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0.7" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function EarningPulseIcon() {
  return (
    <svg width="18" height="16" viewBox="0 0 18 16" fill="none" aria-hidden="true">
      <path
        d="M4.98006 6.87823L6.24393 2.56001L9.80327 14.7211C10.1318 15.8436 11.7219 15.8436 12.0505 14.7211L13.6889 9.12324C13.7862 8.79058 14.0913 8.56198 14.4379 8.56198H16.3903C16.8214 8.56198 17.1708 8.21255 17.1708 7.78149C17.1708 7.35044 16.8214 7.001 16.3903 7.001H14.4379C13.3981 7.001 12.4828 7.68678 12.1907 8.68476L10.9269 13.003L7.36753 0.841877C7.03899 -0.280634 5.44886 -0.280618 5.12033 0.841878L3.48193 6.43975C3.38456 6.77241 3.07947 7.001 2.73286 7.001H0.780491C0.349438 7.001 0 7.35044 0 7.78149C0 8.21255 0.349438 8.56198 0.780491 8.56198H2.73286C3.7727 8.56198 4.68797 7.8762 4.98006 6.87823Z"
        fill="#272B30"
      />
    </svg>
  );
}

export function InfoCircleIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" aria-hidden="true">
      <path
        d="M5.20312 0C8.07681 0 10.4062 2.32944 10.4062 5.20312C10.4062 8.07681 8.07681 10.4062 5.20312 10.4062C2.32944 10.4062 0 8.07681 0 5.20312C0 2.32944 2.32944 0 5.20312 0ZM4.68262 3.90234C4.25171 3.90244 3.90244 4.25171 3.90234 4.68262C3.90234 5.0223 4.11992 5.30973 4.42285 5.41699V7.28418C4.42285 7.71517 4.77216 8.06435 5.20312 8.06445C5.6341 8.06436 5.9834 7.71517 5.9834 7.28418V4.68262C5.9833 4.25171 5.63403 3.90244 5.20312 3.90234H4.68262ZM5.20312 2.60156C4.91576 2.60157 4.68262 2.8347 4.68262 3.12207C4.68275 3.40932 4.91584 3.64258 5.20312 3.64258C5.49041 3.64258 5.7235 3.40932 5.72363 3.12207C5.72363 2.8347 5.49049 2.60156 5.20312 2.60156Z"
        fill="#6F767E"
      />
    </svg>
  );
}

export function ArrowUpGreenIcon() {
  return (
    <svg width="8" height="10" viewBox="0 0 8 10" fill="none" aria-hidden="true">
      <path d="M0 3.90245L3.90245 0L7.80491 3.90245" stroke="#83BF6E" strokeWidth="1.56098" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M3.90247 9.36589V0" stroke="#83BF6E" strokeWidth="1.56098" strokeLinecap="round" />
    </svg>
  );
}

export function SparklineChart() {
  return (
    <svg width="67" height="27" viewBox="-2 -2 67 27" fill="none" aria-hidden="true">
      <path
        d="M0 22.244C0 22.244 7.50963 8.5854 15.6098 8.5854C23.4147 8.5854 23.4147 13.6586 31.2196 13.6586C39.3198 13.6586 38.7293 3.45592e-06 46.8294 0C54.2441 -3.16344e-06 62.4393 7.41466 62.4393 7.41466"
        stroke="#83BF6E"
        strokeWidth="3.12196"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function TextAlignBarsSvg({ activeSize }: { activeSize: "S" | "M" | "L" | "XL" }) {
  const sizes: Array<"S" | "M" | "L" | "XL"> = ["S", "M", "L", "XL"];
  const xOffsets = [0, 55.3, 110.6, 165.9];
  return (
    <svg width="214" height="39" viewBox="0 0 214 39" fill="none" aria-hidden="true">
      {sizes.map((sz, i) => {
        const isActive = sz === activeSize;
        const stroke = isActive ? "#FFFFFF" : "#2A2A2A";
        const x = xOffsets[i];
        return (
          <g key={sz} transform={`translate(${x}, 0)`}>
            {isActive && <rect width="47.9346" height="38.3604" rx="19.1802" fill="#2A2A2A" />}
            {sz === "S" && (
              <>
                <path d="M15.44 12.46H32.5" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
                <path d="M15.44 16.66H27.84" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
                <path d="M15.44 20.85H32.5" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
                <path d="M15.44 25.05H27.84" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
              </>
            )}
            {sz === "M" && (
              <>
                <path d="M15.44 12.46H32.5" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
                <path d="M20.09 16.66H32.5" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
                <path d="M15.44 20.85H32.5" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
                <path d="M20.09 25.05H32.5" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
              </>
            )}
            {sz === "L" && (
              <>
                <path d="M15.44 12.46H32.5" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
                <path d="M15.44 16.66H32.5" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
                <path d="M15.44 20.85H32.5" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
                <path d="M15.44 25.05H32.5" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
              </>
            )}
            {sz === "XL" && (
              <>
                <path d="M15.44 12.46H32.5" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
                <path d="M17.76 16.66H30.17" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
                <path d="M15.44 20.85H32.5" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
                <path d="M17.76 25.05H30.17" stroke={stroke} strokeWidth="2.4" strokeLinecap="round" />
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
}

export function MadeByWordmark() {
  return (
    <svg width="114" height="18" viewBox="0 0 114 18" fill="none" aria-label="Omakase">
      <g transform="translate(0 2)">
        <path d="M99.405 5.946H91.746L99.17 8.906H99.405V11.867H85.263V8.906H92.852L85.429 5.946H85.263V2.985H99.405V5.946Z" fill="#0F0F0F" />
        <path d="M45.862 3.014H34.097V11.885H37.039V10.384H45.862V11.885H48.803V3.014H45.862ZM37.039 7.448V5.947H45.862V7.448H37.039Z" fill="#0F0F0F" />
        <path d="M79.959 3.014H68.194V11.885H71.136V10.384H79.959V11.885H82.901V3.014H79.959ZM71.136 7.448V5.947H79.959V7.448H71.136Z" fill="#0F0F0F" />
        <path d="M109.476 8.916L113.61 5.95V3.014H101.351V11.885H104.292V11.852L113.617 11.867V8.906L109.476 8.916ZM108.565 5.95L104.47 8.919H104.288V5.95H108.565Z" fill="#0F0F0F" />
        <path d="M11.764 3.014H0V11.885H14.707V3.014H11.764ZM2.941 8.916V5.947H11.764V8.916H2.941Z" fill="#0F0F0F" />
        <path d="M65.852 5.951V3.016H54.088V0H51.146V11.886H54.088V5.951H56.624L54.982 8.205L63.807 14.347L65.808 11.869L56.875 5.951H65.852Z" fill="#0F0F0F" />
        <path d="M28.813 3.017H26.143V2.388H23.202V3.017H20.532V2.388H17.591V11.888H20.532V5.951H23.202V11.888H26.143V5.951H28.813V11.888H31.754V3.017H28.813Z" fill="#0F0F0F" />
      </g>
    </svg>
  );
}
