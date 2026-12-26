import { useCallback, useEffect, useState } from 'react';
import { CheckCircle2, Info } from 'lucide-react';
import {
  NAV_ITEMS,
  PROFILE,
  type KpiMetric,
  type ProjectItem,
} from './data/portfolio';
import { TopBar } from './components/TopBar';
import { HeroSection } from './components/HeroSection';
import { BentoGrid } from './components/BentoGrid';
import {
  AboutReadMoreModal,
  ProjectDetailModal,
  AllSkillsModal,
  AllCertificationsModal,
  AllProjectsModal,
  JourneyModal,
  TelemetrySettingsModal,
  SocTriageModal,
} from './components/Modals';

interface ToastState {
  message: string;
  tone: 'success' | 'info';
  duration?: number;
}

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [aboutOpen, setAboutOpen] = useState(false);
  const [skillsOpen, setSkillsOpen] = useState(false);
  const [certsOpen, setCertsOpen] = useState(false);
  const [allProjectsOpen, setAllProjectsOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [journeyOpen, setJourneyOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [triageOpen, setTriageOpen] = useState(false);
  const [selectedKpi, setSelectedKpi] = useState<KpiMetric | null>(null);

  const [animationsEnabled, setAnimationsEnabled] = useState(true);
  const [typewriterEnabled, setTypewriterEnabled] = useState(true);
  const [ambientGlow, setAmbientGlow] = useState(true);

  const [toast, setToast] = useState<ToastState | null>(null);

  const notify = useCallback((
    message: string,
    tone: 'success' | 'info' = 'success',
    duration?: number
  ) => {
    setToast({ message, tone, duration });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), toast.duration ?? 3800);
    return () => window.clearTimeout(t);
  }, [toast]);

  // Track active navigation link while scrolling
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleDownloadResume = useCallback(async () => {
    const filename = 'Mukkesh_Rao_SOC_Analyst_Resume.pdf';
    notify('Downloading...', 'info');

    try {
      const response = await fetch(PROFILE.resumePdfPath);
      if (!response.ok) throw new Error(`Resume download failed (${response.status})`);

      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = objectUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
      notify('Downloaded ✓', 'success', 2000);
    } catch {
      notify('Resume download failed. Please try again.', 'info', 3800);
    }
  }, [notify]);

  return (
    <div className="min-h-screen bg-[#03070d] text-slate-100 flex flex-col">
      <TopBar
        activeSection={activeSection}
        onOpenSettings={() => setSettingsOpen(true)}
        onDownloadResume={handleDownloadResume}
      />

      <main className="flex-1">
        <HeroSection
          onDownloadResume={handleDownloadResume}
          onOpenTriage={(kpi) => {
            setSelectedKpi(kpi);
            setTriageOpen(true);
          }}
          typewriterEnabled={typewriterEnabled}
          ambientGlow={ambientGlow}
          animationsEnabled={animationsEnabled}
        />

        <BentoGrid
          onOpenAbout={() => setAboutOpen(true)}
          onOpenSkills={() => setSkillsOpen(true)}
          onOpenCerts={() => setCertsOpen(true)}
          onOpenAllProjects={() => setAllProjectsOpen(true)}
          onOpenProject={(project) => setSelectedProject(project)}
          onOpenJourney={() => setJourneyOpen(true)}
          onNotify={notify}
        />
      </main>

      {/* Slim exact footer */}
      <footer className="border-t border-cyan-400/10 bg-[#040912]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-5 py-2.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[10.5px] text-slate-400">
          <span>© 2024 {PROFILE.name}. All rights reserved.</span>
          <span className="text-slate-300">
            Built with <span className="text-rose-400" aria-label="love">♥</span> and passion for Cybersecurity
          </span>
          <span className="text-cyan-300/85">
            Let&apos;s secure the digital world together!
          </span>
        </div>
      </footer>

      {/* Interactive Modals */}
      <AboutReadMoreModal
        open={aboutOpen}
        onClose={() => setAboutOpen(false)}
        onDownloadResume={handleDownloadResume}
      />
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <AllSkillsModal open={skillsOpen} onClose={() => setSkillsOpen(false)} />
      <AllCertificationsModal
        open={certsOpen}
        onClose={() => setCertsOpen(false)}
      />
      <AllProjectsModal
        open={allProjectsOpen}
        onClose={() => setAllProjectsOpen(false)}
        onSelectProject={(project) => setSelectedProject(project)}
      />
      <JourneyModal open={journeyOpen} onClose={() => setJourneyOpen(false)} />
      <SocTriageModal
        open={triageOpen}
        kpi={selectedKpi}
        onClose={() => setTriageOpen(false)}
      />
      <TelemetrySettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        animationsEnabled={animationsEnabled}
        setAnimationsEnabled={setAnimationsEnabled}
        typewriterEnabled={typewriterEnabled}
        setTypewriterEnabled={setTypewriterEnabled}
        ambientGlow={ambientGlow}
        setAmbientGlow={setAmbientGlow}
      />

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-xl border shadow-2xl text-xs font-medium max-w-sm backdrop-blur-md ${
            toast.tone === 'success'
              ? 'bg-[#061816]/95 border-[#22c55e]/45 text-emerald-200'
              : 'bg-[#081526]/95 border-[#18d2ff]/45 text-cyan-100'
          }`}
        >
          {toast.tone === 'success' ? (
            <CheckCircle2 className="w-4 h-4 text-[#22c55e] shrink-0" />
          ) : (
            <Info className="w-4 h-4 text-[#18d2ff] shrink-0" />
          )}
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
