export function RibbonDivider() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto flex max-w-6xl items-center gap-4 px-4 sm:px-6 lg:px-8"
    >
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#EBC4D4] to-[#C8DFEF]" />
      <svg
        width="34"
        height="18"
        viewBox="0 0 34 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 text-[#B4436C]"
      >
        <path
          d="M17 9C13.5 4.2 7.5 1.8 4.2 3.8C1.5 5.4 2.8 10.6 7.5 10.6C11.2 10.6 14.5 9.6 17 9Z"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M17 9C20.5 4.2 26.5 1.8 29.8 3.8C32.5 5.4 31.2 10.6 26.5 10.6C22.8 10.6 19.5 9.6 17 9Z"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M17 9.5L13 16M17 9.5L21 16"
          stroke="#4A80B0"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <circle cx="17" cy="9" r="1.75" fill="currentColor" />
      </svg>
      <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#C8DFEF] to-[#EBC4D4]" />
    </div>
  );
}
