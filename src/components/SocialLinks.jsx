import React from 'react';

export const CLUB_SOCIALS = [
  {
    id: 'facebook',
    name: 'Facebook',
    handle: '@sdkzile',
    url: 'https://www.facebook.com/sdkzile',
    ariaLabel: 'SDK Zīle Facebook lapa',
    hoverClass: 'hover:border-[#1877F2]/60 hover:text-[#60A5FA] hover:bg-[#1877F2]/15',
    icon: (
      <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
      </svg>
    ),
  },
  {
    id: 'twitter',
    name: 'Twitter / X',
    handle: '@sdkzile',
    url: 'https://twitter.com/sdkzile',
    ariaLabel: 'SDK Zīle Twitter (X) profils',
    hoverClass: 'hover:border-sky-400/60 hover:text-sky-300 hover:bg-sky-500/15',
    icon: (
      <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
];

export default function SocialLinks({ variant = 'pill', className = '' }) {
  if (variant === 'icon') {
    return (
      <div className={`flex items-center gap-1.5 ${className}`}>
        {CLUB_SOCIALS.map((social) => (
          <a
            key={social.id}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.ariaLabel}
            title={`${social.name} (${social.handle})`}
            className={`p-2 rounded-lg bg-slate-800/70 text-slate-300 border border-slate-700/80 transition-all ${social.hoverClass}`}
          >
            {social.icon}
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {CLUB_SOCIALS.map((social) => (
        <a
          key={social.id}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.ariaLabel}
          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900/80 border border-slate-700/80 text-xs font-semibold text-slate-200 transition-all shadow-sm ${social.hoverClass}`}
        >
          {social.icon}
          <span>{social.name}</span>
        </a>
      ))}
    </div>
  );
}
