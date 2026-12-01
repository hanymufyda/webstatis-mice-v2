interface ScallopBorderProps {
  fillClass?: string;
  flip?: boolean;
}

export function ScallopBorder({
  fillClass = 'text-[#F2F8FD]',
  flip = false,
}: ScallopBorderProps) {
  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden leading-none select-none ${flip ? 'rotate-180' : ''}`}
    >
      <svg
        viewBox="0 0 1200 28"
        preserveAspectRatio="none"
        className={`block h-5 w-full sm:h-7 ${fillClass}`}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="coquette-scallop"
            x="0"
            y="0"
            width="48"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 28V14C0 6.268 10.745 0 24 0C37.255 0 48 6.268 48 14V28H0Z"
              fill="currentColor"
            />
            <circle cx="24" cy="10" r="1.6" fill="#E6B8CA" fillOpacity="0.65" />
          </pattern>
        </defs>
        <rect x="0" y="0" width="1200" height="28" fill="url(#coquette-scallop)" />
      </svg>
    </div>
  );
}

interface BowOrnamentProps {
  className?: string;
  tone?: 'pink' | 'blue';
}

export function BowOrnament({ className = '', tone = 'pink' }: BowOrnamentProps) {
  const ribbonColor = tone === 'pink' ? '#C45B84' : '#4A80B0';
  const fillSoft = tone === 'pink' ? '#FCE7F0' : '#E3F0FA';

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M32 19C24.5 9.5 11.5 4.5 5.5 9.5C1 13.3 4.2 23.5 14 23.5C21 23.5 27.5 21 32 19Z"
        fill={fillSoft}
        stroke={ribbonColor}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M32 19C39.5 9.5 52.5 4.5 58.5 9.5C63 13.3 59.8 23.5 50 23.5C43 23.5 36.5 21 32 19Z"
        fill={fillSoft}
        stroke={ribbonColor}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M32 20.5C29 26.5 23.5 33.5 18 37M32 20.5C35 26.5 40.5 33.5 46 37"
        stroke={ribbonColor}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="32" cy="19.5" r="3.4" fill={fillSoft} stroke={ribbonColor} strokeWidth="1.5" />
    </svg>
  );
}

export function SparklePearl({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M14 2C14.8 9.2 18.8 13.2 26 14C18.8 14.8 14.8 18.8 14 26C13.2 18.8 9.2 14.8 2 14C9.2 13.2 13.2 9.2 14 2Z"
        fill="#FCE7F0"
        stroke="#D484A3"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <circle cx="14" cy="14" r="2" fill="#4A80B0" fillOpacity="0.45" />
    </svg>
  );
}

export function FloralSprig({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M10 38C18 30 26 22 36 12"
        stroke="#8BB6D9"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <circle cx="36" cy="12" r="4.5" fill="#FDEFF4" stroke="#C45B84" strokeWidth="1.2" />
      <circle cx="28" cy="13" r="3.2" fill="#E5F1FA" stroke="#6B9BC7" strokeWidth="1.1" />
      <circle cx="35" cy="21" r="3.2" fill="#E5F1FA" stroke="#6B9BC7" strokeWidth="1.1" />
      <path
        d="M20 28C15 26 13 22 15 19C19 20 21 24 20 28Z"
        fill="#E5F1FA"
        stroke="#8BB6D9"
        strokeWidth="1.1"
      />
      <path
        d="M23 25C28 27 30 31 28 34C24 33 22 29 23 25Z"
        fill="#FDEFF4"
        stroke="#D99BB3"
        strokeWidth="1.1"
      />
    </svg>
  );
}

export function CornerLaceFlourish({
  position = 'top-left',
}: {
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
}) {
  const rotationMap = {
    'top-left': '',
    'top-right': 'rotate-90',
    'bottom-right': 'rotate-180',
    'bottom-left': '-rotate-90',
  };

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`h-7 w-7 text-[#D99BB3] ${rotationMap[position]}`}
    >
      <path
        d="M3 34V12C3 7.029 7.029 3 12 3H34"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M8 26V14C8 10.686 10.686 8 14 8H26"
        stroke="#9BC3E4"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeDasharray="2 3"
      />
      <circle cx="11" cy="11" r="2.2" fill="#FCE7F0" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}
