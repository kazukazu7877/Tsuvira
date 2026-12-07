import type { SurroundingsOption } from "@/lib/discovery/types";

interface SurroundingsIllustrationProps {
  variant: SurroundingsOption;
}

/**
 * Bespoke minimalist cartographic SVG scenes for Q07 ChoiceCards.
 * Uses Limestone, Ink & Atlantic design tokens (`--primary`, `--aged-highlight`).
 */
export function SurroundingsIllustration({
  variant,
}: SurroundingsIllustrationProps) {
  switch (variant) {
    case "mountains":
      return (
        <svg viewBox="0 0 160 100" fill="none" className="h-full w-full">
          <circle
            cx="122"
            cy="28"
            r="10"
            fill="var(--aged-highlight)"
            fillOpacity="0.22"
          />
          <circle
            cx="122"
            cy="28"
            r="5"
            fill="var(--aged-highlight)"
            fillOpacity="0.55"
          />
          <path
            d="M12 86L54 34L84 68L108 42L148 86H12Z"
            fill="var(--primary)"
            fillOpacity="0.14"
          />
          <path
            d="M14 86L54 34L86 70M74 58L108 42L146 86"
            stroke="var(--primary)"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M44 46L54 34L63 45"
            stroke="var(--primary)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <line
            x1="10"
            y1="86"
            x2="150"
            y2="86"
            stroke="var(--primary)"
            strokeOpacity="0.35"
            strokeWidth="1.2"
          />
        </svg>
      );

    case "beaches":
      return (
        <svg viewBox="0 0 160 100" fill="none" className="h-full w-full">
          <circle
            cx="44"
            cy="30"
            r="11"
            fill="var(--aged-highlight)"
            fillOpacity="0.25"
          />
          <path
            d="M12 62C42 54 78 58 148 52V88H12V62Z"
            fill="var(--primary)"
            fillOpacity="0.12"
          />
          <path
            d="M12 63C40 56 76 60 148 53"
            stroke="var(--primary)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M22 72C48 67 84 71 132 66"
            stroke="var(--primary)"
            strokeOpacity="0.5"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <path
            d="M12 84C56 76 106 78 148 82"
            stroke="var(--aged-highlight)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case "islands":
      return (
        <svg viewBox="0 0 160 100" fill="none" className="h-full w-full">
          <path
            d="M16 70H144"
            stroke="var(--primary)"
            strokeOpacity="0.35"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <path
            d="M26 70C36 46 58 46 68 70H26Z"
            fill="var(--primary)"
            fillOpacity="0.18"
            stroke="var(--primary)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M84 70C96 34 124 34 136 70H84Z"
            fill="var(--primary)"
            fillOpacity="0.12"
            stroke="var(--primary)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle
            cx="76"
            cy="30"
            r="7"
            fill="var(--aged-highlight)"
            fillOpacity="0.4"
          />
          <path
            d="M34 80C56 77 104 77 128 80"
            stroke="var(--primary)"
            strokeOpacity="0.4"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      );

    case "forests-lakes":
      return (
        <svg viewBox="0 0 160 100" fill="none" className="h-full w-full">
          <path
            d="M26 68L38 36L50 68H26Z"
            fill="var(--primary)"
            fillOpacity="0.18"
            stroke="var(--primary)"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M46 68L61 28L76 68H46Z"
            fill="var(--primary)"
            fillOpacity="0.12"
            stroke="var(--primary)"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M72 68L85 40L98 68H72Z"
            fill="var(--primary)"
            fillOpacity="0.16"
            stroke="var(--primary)"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M14 68H146"
            stroke="var(--primary)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M26 76H136M42 83H120"
            stroke="var(--aged-highlight)"
            strokeOpacity="0.65"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </svg>
      );

    case "deserts":
      return (
        <svg viewBox="0 0 160 100" fill="none" className="h-full w-full">
          <circle
            cx="114"
            cy="30"
            r="12"
            fill="var(--aged-highlight)"
            fillOpacity="0.28"
          />
          <path
            d="M12 66C44 42 74 52 106 64C122 70 136 62 148 56V86H12V66Z"
            fill="var(--aged-highlight)"
            fillOpacity="0.14"
          />
          <path
            d="M12 66C44 42 74 52 106 64C122 70 136 62 148 56"
            stroke="var(--aged-highlight)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M12 80C50 68 88 76 148 72"
            stroke="var(--primary)"
            strokeOpacity="0.7"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );

    case "vibrant-cities":
      return (
        <svg viewBox="0 0 160 100" fill="none" className="h-full w-full">
          <rect
            x="24"
            y="48"
            width="20"
            height="36"
            rx="1"
            fill="var(--primary)"
            fillOpacity="0.12"
            stroke="var(--primary)"
            strokeWidth="1.4"
          />
          <rect
            x="50"
            y="26"
            width="24"
            height="58"
            rx="1"
            fill="var(--primary)"
            fillOpacity="0.18"
            stroke="var(--primary)"
            strokeWidth="1.4"
          />
          <rect
            x="80"
            y="38"
            width="26"
            height="46"
            rx="1"
            fill="var(--primary)"
            fillOpacity="0.1"
            stroke="var(--primary)"
            strokeWidth="1.4"
          />
          <rect
            x="112"
            y="52"
            width="22"
            height="32"
            rx="1"
            fill="var(--aged-highlight)"
            fillOpacity="0.18"
            stroke="var(--primary)"
            strokeWidth="1.4"
          />
          <line
            x1="14"
            y1="84"
            x2="146"
            y2="84"
            stroke="var(--primary)"
            strokeWidth="1.5"
          />
          <circle cx="62" cy="36" r="2" fill="var(--aged-highlight)" />
          <circle cx="93" cy="48" r="2" fill="var(--aged-highlight)" />
        </svg>
      );

    case "historic-towns":
      return (
        <svg viewBox="0 0 160 100" fill="none" className="h-full w-full">
          <path
            d="M28 84V52L46 38L64 52V84"
            fill="var(--primary)"
            fillOpacity="0.12"
            stroke="var(--primary)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M64 84V48L84 30L104 48V84"
            fill="var(--aged-highlight)"
            fillOpacity="0.14"
            stroke="var(--primary)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M104 84V56L120 44L136 56V84"
            fill="var(--primary)"
            fillOpacity="0.1"
            stroke="var(--primary)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M78 84V68C78 64.686 80.686 62 84 62C87.314 62 90 64.686 90 68V84"
            stroke="var(--primary)"
            strokeWidth="1.4"
          />
          <line
            x1="16"
            y1="84"
            x2="144"
            y2="84"
            stroke="var(--primary)"
            strokeWidth="1.5"
          />
        </svg>
      );

    case "remote-nature":
      return (
        <svg viewBox="0 0 160 100" fill="none" className="h-full w-full">
          <path
            d="M24 34C48 22 86 40 124 24"
            stroke="var(--aged-highlight)"
            strokeOpacity="0.55"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M36 42C62 32 94 46 136 32"
            stroke="var(--primary)"
            strokeOpacity="0.35"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <path
            d="M12 82C42 66 64 56 84 68C104 80 124 62 148 58V86H12V82Z"
            fill="var(--primary)"
            fillOpacity="0.14"
          />
          <path
            d="M12 82C42 66 64 56 84 68C104 80 124 62 148 58"
            stroke="var(--primary)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}
