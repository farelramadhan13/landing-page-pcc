import { pccLogoUrl } from '../lib/assets.js';
import { BentoContainer } from './ui/index.js';

const SERVICES = ['Maintenance', 'Web Project', 'Store'];

const SOCIAL_LINKS = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/pccpolines/',
    icon: (
      <svg
        aria-hidden="true"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@UKMPCCPOLINES',
    icon: (
      <svg
        aria-hidden="true"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
        <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
      </svg>
    ),
  },
  {
    name: 'TikTok',
    href: 'https://www.tiktok.com/@pcc.polines',
    icon: (
      <svg
        aria-hidden="true"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
      </svg>
    ),
  },
  {
    name: 'X',
    href: 'https://x.com/ukmpcc',
    icon: (
      <svg
        aria-hidden="true"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M18.244 2H21.5l-7.11 8.126L22.75 22h-6.547l-5.128-6.705L5.207 22H1.95l7.605-8.693L1.5 2h6.713l4.635 6.127L18.244 2zm-1.142 18.027h1.803L7.234 3.868H5.3l11.802 16.159z" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/ukmpcc/',
    icon: (
      <svg
        aria-hidden="true"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
];

export function Footer() {
  return (
    <footer className="on-blue border-t-4 border-pcc-primary bg-pcc-dark text-pcc-white">
      <BentoContainer className="py-12 lg:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-6 lg:grid-cols-12">
          {/* Logo + deskripsi (6 desktop, 6 tablet) */}
          <div className="flex flex-col gap-4 md:col-span-6 lg:col-span-6">
            <a
              href="#beranda"
              className="inline-flex w-fit items-center gap-3 rounded-[12px] py-1 pr-2 text-pcc-white no-underline"
            >
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] bg-pcc-white p-1.5">
                {pccLogoUrl ? (
                  <img
                    src={pccLogoUrl}
                    alt="Logo UKM PCC"
                    loading="lazy"
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <span className="text-xs font-bold text-pcc-primary">[ISI]</span>
                )}
              </span>
              <span className="font-display text-lg font-bold text-pcc-white">
                PCC, Polytechnic Computer Club
              </span>
            </a>

            <p className="text-sm leading-relaxed text-pcc-soft sm:text-base">
              Wadah inovasi dan kolaborasi teknologi mahasiswa Polines.
            </p>
          </div>

          {/* Services (3 desktop, 3 tablet) */}
          <div className="flex flex-col gap-4 md:col-span-3 lg:col-span-3">
            <h2 className="font-display text-base font-bold text-pcc-white">
              Services
            </h2>
            <ul className="flex flex-col gap-2.5 text-sm text-pcc-soft">
              {SERVICES.map((service) => (
                <li key={service} className="leading-relaxed">
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Kontak + sosial media (3 desktop, 3 tablet) */}
          <div className="flex flex-col gap-4 md:col-span-3 lg:col-span-3">
            <h2 className="font-display text-base font-bold text-pcc-white">
              Kontak &amp; Sosial Media
            </h2>

            <a
              href="mailto:pccpolines92@gmail.com"
              className="inline-flex w-fit items-center gap-2 rounded-[8px] text-sm text-pcc-soft underline decoration-pcc-white/40 underline-offset-4 transition-colors hover:text-pcc-white hover:decoration-pcc-white"
            >
              <svg
                aria-hidden="true"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="shrink-0"
              >
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              <span>pccpolines92@gmail.com</span>
            </a>

            <ul
              aria-label="Tautan media sosial UKM PCC"
              className="flex flex-wrap items-center gap-2"
            >
              {SOCIAL_LINKS.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.name} UKM PCC`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-pcc-white/20 bg-pcc-white/10 text-pcc-white transition-colors hover:border-pcc-white/60 hover:bg-pcc-white/20"
                  >
                    {social.icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Baris hak cipta (12 desktop, 6 tablet) */}
          <div className="border-t border-pcc-white/15 pt-6 md:col-span-6 lg:col-span-12">
            <p className="max-w-none text-center text-sm text-pcc-soft sm:text-left">
              © 2026 PCC Polines. All Rights Reserved.
            </p>
          </div>
        </div>
      </BentoContainer>
    </footer>
  );
}
