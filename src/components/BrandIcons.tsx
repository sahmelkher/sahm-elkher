import React from 'react';

export function SahmLogoMark({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="10" fill="#1D4ED8" />
      <path
        d="M20 8L30 17.5H24.5V27.5H15.5V17.5H10L20 8Z"
        fill="#FFFFFF"
        fillOpacity="0.95"
      />
      <path
        d="M12.5 30.5C15.2 32.3 17.6 33 20 33C22.4 33 24.8 32.3 27.5 30.5"
        stroke="#FBBF24"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ApparelStudioIllustration({
  variant,
}: {
  variant: 'loungewear' | 'coat_bundle';
}) {
  if (variant === 'loungewear') {
    return (
      <div className="w-full h-full bg-gradient-to-br from-slate-100 via-blue-50/70 to-slate-200 flex items-center justify-center p-6">
        <svg
          viewBox="0 0 280 210"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full max-w-[230px] drop-shadow-sm"
          aria-hidden="true"
        >
          {/* Folded thermal sweatshirt */}
          <path
            d="M46 54L82 36H118L130 46L142 36H178L214 54L198 88L178 80V146H82V80L62 88L46 54Z"
            fill="#1E3A8A"
          />
          <path
            d="M108 36C113 48 121 53 130 53C139 53 147 48 152 36"
            stroke="#93C5FD"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <rect x="82" y="138" width="96" height="8" rx="2" fill="#172554" />
          {/* Thermal pants beside */}
          <path
            d="M168 92H230L236 178H206L199 124L192 178H162L168 92Z"
            fill="#334155"
            stroke="#F8FAFC"
            strokeWidth="3"
          />
          <rect x="168" y="90" width="62" height="9" rx="3" fill="#1E293B" />
        </svg>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-100 via-blue-50/60 to-slate-200 flex items-center justify-center p-6">
      <svg
        viewBox="0 0 280 210"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full max-w-[230px] drop-shadow-sm"
        aria-hidden="true"
      >
        {/* Heavy tailored coat */}
        <path
          d="M54 44L94 26H122L134 40L146 26H174L214 44L226 112L198 118L186 72V178H82V72L70 118L42 112L54 44Z"
          fill="#0F294A"
        />
        {/* Collar & buttons */}
        <path d="M114 26L134 62L154 26" fill="#1E40AF" />
        <line x1="134" y1="62" x2="134" y2="176" stroke="#60A5FA" strokeWidth="2" />
        <circle cx="126" cy="86" r="2.8" fill="#E2E8F0" />
        <circle cx="126" cy="108" r="2.8" fill="#E2E8F0" />
        <circle cx="126" cy="130" r="2.8" fill="#E2E8F0" />
        {/* Warm winter knit scarf & beanie */}
        <path
          d="M196 128C196 115 206 105 219 105C232 105 242 115 242 128V140H196V128Z"
          fill="#1D4ED8"
        />
        <rect x="193" y="138" width="52" height="10" rx="4" fill="#F59E0B" />
        <circle cx="219" cy="101" r="6" fill="#F59E0B" />
      </svg>
    </div>
  );
}

export function InstagramIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect
        x="2.5"
        y="2.5"
        width="19"
        height="19"
        rx="5.5"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <circle cx="12" cy="12" r="4.3" stroke="currentColor" strokeWidth="1.9" />
      <circle cx="17.3" cy="6.7" r="1.2" fill="currentColor" />
    </svg>
  );
}

export function XTwitterIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function ThreadsIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221Z" />
    </svg>
  );
}

export function FacebookIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
    </svg>
  );
}
