import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { pccLogoUrl } from '../lib/assets.js';

const NAV_ITEMS = [
  { href: '#beranda', label: 'Beranda' },
  { href: '#tentang', label: 'Tentang PCC' },
  { href: '#struktur', label: 'Struktur' },
  { href: '#kegiatan', label: 'Kegiatan' },
  { href: '#galeri', label: 'Galeri' },
];

// Perkiraan lebar minimum (px) untuk logo + 5 menu inline saat belum pernah diukur di mode wide
const MIN_INLINE_WIDTH_FALLBACK = 640;

export function Navbar() {
  const headerRef = useRef(null);
  const innerRef = useRef(null);
  const brandRef = useRef(null);
  const menuRef = useRef(null);
  const requiredWidthRef = useRef(MIN_INLINE_WIDTH_FALLBACK);
  const navLockRef = useRef({ target: null, timer: null, maxTimer: null });

  const [isWide, setIsWide] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= MIN_INLINE_WIDTH_FALLBACK : true
  );
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('#beranda');
  const [isScrolled, setIsScrolled] = useState(false);

  // Sinkronkan ukuran header secara reaktif lewat state React (tanpa mutasi classList/atribut DOM manual)
  useLayoutEffect(() => {
    const inner = innerRef.current;
    const brand = brandRef.current;
    const menu = menuRef.current;
    if (!inner || !brand || !menu) return;

    const evaluateLayout = () => {
      const styles = getComputedStyle(inner);
      const padX =
        (parseFloat(styles.paddingLeft) || 0) +
        (parseFloat(styles.paddingRight) || 0);
      const gap = parseFloat(styles.columnGap || styles.gap) || 16;
      const available = inner.clientWidth - padX;

      // Saat mode inline aktif, catat lebar alami brand + seluruh tautan menu
      if (isWide) {
        const navWidth = menu.scrollWidth;
        const brandWidth = brand.getBoundingClientRect().width;
        if (navWidth > 0 && brandWidth > 0) {
          requiredWidthRef.current = Math.ceil(brandWidth + navWidth + gap);
        }
      }

      const fits = available >= requiredWidthRef.current;
      if (fits !== isWide) {
        setIsWide(fits);
        if (fits) setIsMenuOpen(false);
      }
    };

    evaluateLayout();

    const observer = new ResizeObserver(evaluateLayout);
    observer.observe(inner);

    let active = true;
    document.fonts?.ready.then(() => {
      if (active) evaluateLayout();
    });

    return () => {
      active = false;
      observer.disconnect();
    };
  }, [isWide]);

  // Sinkronkan status aria-expanded dengan event native popover toggle
  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;

    const handleToggle = (event) => {
      setIsMenuOpen(event.newState === 'open');
    };

    menu.addEventListener('toggle', handleToggle);
    return () => menu.removeEventListener('toggle', handleToggle);
  }, []);

  // Pastikan popover tertutup otomatis saat berpindah ke mode wide
  useEffect(() => {
    const menu = menuRef.current;
    if (!menu || !isWide) return;
    if (typeof menu.hidePopover === 'function') {
      try {
        menu.hidePopover();
      } catch {
        // popover tidak sedang terbuka
      }
    }
  }, [isWide]);

  // Lacak posisi scroll untuk bayangan navbar dan tautan aktif
  useEffect(() => {
    const clearNavLock = () => {
      if (navLockRef.current.timer) clearTimeout(navLockRef.current.timer);
      if (navLockRef.current.maxTimer) clearTimeout(navLockRef.current.maxTimer);
      navLockRef.current.target = null;
      navLockRef.current.timer = null;
      navLockRef.current.maxTimer = null;
    };

    const onHashChange = () => {
      if (window.location.hash) setActiveHash(window.location.hash);
    };
    window.addEventListener('hashchange', onHashChange);

    const sections = NAV_ITEMS.map((item) =>
      document.querySelector(item.href)
    ).filter(Boolean);

    let scrollRaf = null;
    const updateActiveFromScroll = () => {
      setIsScrolled(window.scrollY > 12);

      // Saat smooth scroll hasil klik menu sedang berlangsung, jangan timpa activeHash
      if (navLockRef.current.target) {
        if (navLockRef.current.timer) clearTimeout(navLockRef.current.timer);
        navLockRef.current.timer = setTimeout(() => {
          clearNavLock();
        }, 160);
        return;
      }

      const threshold = Math.min(window.innerHeight * 0.3, 220);
      let currentId = sections[0]?.id ?? 'beranda';

      for (const section of sections) {
        if (section.getBoundingClientRect().top <= threshold) {
          currentId = section.id;
        }
      }

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;
      if (atBottom && sections.length > 0) {
        currentId = sections[sections.length - 1].id;
      }

      setActiveHash(`#${currentId}`);
    };

    const onScroll = () => {
      if (scrollRaf) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = null;
        updateActiveFromScroll();
      });
    };

    const onScrollEnd = () => {
      if (navLockRef.current.target) {
        clearNavLock();
      }
    };

    const onManualScroll = () => {
      if (navLockRef.current.target) {
        clearNavLock();
      }
    };

    updateActiveFromScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('scrollend', onScrollEnd, { passive: true });
    window.addEventListener('wheel', onManualScroll, { passive: true });
    window.addEventListener('touchmove', onManualScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      clearNavLock();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('scrollend', onScrollEnd);
      window.removeEventListener('wheel', onManualScroll);
      window.removeEventListener('touchmove', onManualScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('hashchange', onHashChange);
      if (scrollRaf) cancelAnimationFrame(scrollRaf);
    };
  }, []);

  const handleLinkClick = (href) => {
    if (navLockRef.current.timer) clearTimeout(navLockRef.current.timer);
    if (navLockRef.current.maxTimer) clearTimeout(navLockRef.current.maxTimer);
    navLockRef.current.target = href;
    navLockRef.current.timer = setTimeout(() => {
      navLockRef.current.target = null;
      navLockRef.current.timer = null;
    }, 300);
    navLockRef.current.maxTimer = setTimeout(() => {
      if (navLockRef.current.timer) clearTimeout(navLockRef.current.timer);
      navLockRef.current.target = null;
      navLockRef.current.timer = null;
      navLockRef.current.maxTimer = null;
    }, 1500);

    setActiveHash(href);
    const menu = menuRef.current;
    if (
      !isWide &&
      menu &&
      menu.hasAttribute('popover') &&
      typeof menu.hidePopover === 'function'
    ) {
      try {
        menu.hidePopover();
      } catch {
        // popover sudah tertutup
      }
    }
  };

  return (
    <header
      ref={headerRef}
      className={`site-header sticky top-0 z-40 border-b border-pcc-border bg-pcc-white${
        isWide ? ' is-wide' : ''
      }${isScrolled ? ' is-scrolled' : ''}`}
    >
      <div
        ref={innerRef}
        className="header-inner pcc-container flex min-h-[72px] items-center justify-between gap-4"
      >
        <a
          ref={brandRef}
          href="#beranda"
          onClick={() => handleLinkClick('#beranda')}
          className="flex shrink-0 items-center gap-3 rounded-[10px] py-1 pr-2 text-pcc-ink no-underline"
        >
          {pccLogoUrl ? (
            <img
              src={pccLogoUrl}
              alt="Logo UKM PCC"
              className="h-10 w-10 object-contain"
            />
          ) : (
            <span className="text-sm font-bold text-pcc-primary">[ISI]</span>
          )}
          <span className="font-display text-base font-bold tracking-tight whitespace-nowrap text-pcc-primary">
            UKM PCC
          </span>
        </a>

        <nav className="site-nav flex shrink-0 items-center" aria-label="Navigasi utama">
          {!isWide && (
            <button
              type="button"
              className="menu-button inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-[10px] border border-pcc-border bg-pcc-white px-3 text-sm font-medium text-pcc-ink transition-colors hover:border-pcc-cobalt hover:bg-pcc-soft"
              popoverTarget="site-menu"
              popoverTargetAction="toggle"
              aria-controls="site-menu"
              aria-expanded={isMenuOpen}
              aria-label={isMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            >
              {isMenuOpen ? (
                <svg
                  aria-hidden="true"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg
                  aria-hidden="true"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <line x1="4" y1="6" x2="20" y2="6" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="18" x2="20" y2="18" />
                </svg>
              )}
              <span>Menu</span>
            </button>
          )}

          <ul
            ref={menuRef}
            id="site-menu"
            className="site-menu"
            popover={isWide ? undefined : 'auto'}
          >
            {NAV_ITEMS.map((item) => {
              const isCurrent = activeHash === item.href;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isCurrent ? 'page' : undefined}
                    onClick={() => handleLinkClick(item.href)}
                    className="nav-link block rounded-[10px] px-3 py-2 text-sm font-medium whitespace-nowrap text-pcc-ink no-underline transition-colors hover:bg-pcc-soft hover:text-pcc-primary"
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
}
