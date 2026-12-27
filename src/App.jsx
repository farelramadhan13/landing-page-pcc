import { MotionConfig } from 'motion/react';
import {
  Footer,
  GaleriSection,
  HeroSection,
  KegiatanSection,
  Navbar,
  StrukturSection,
  TentangSection,
} from './components/index.js';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh bg-pcc-surface text-pcc-ink">
        <a
          href="#beranda"
          className="visually-hidden fixed top-3 left-3 z-50 rounded-[10px] bg-pcc-primary px-4 py-2 text-sm font-medium text-pcc-white"
        >
          Lewati ke konten utama
        </a>
        <Navbar />
        <main>
          <HeroSection />
          <TentangSection />
          <StrukturSection />
          <KegiatanSection />
          <GaleriSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
