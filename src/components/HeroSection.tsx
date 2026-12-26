import React, { useEffect, useState } from 'react';
import {
  Github,
  Linkedin,
  Mail,
  Download,
  FolderKanban,
  ArrowDown,
  ShieldCheck,
  Target,
  Rocket,
} from 'lucide-react';
import {
  PROFILE,
  TYPEWRITER_SPECIALTIES,
  HERO_STATUS_CHIPS,
  SOC_KPIS,
  ATTACK_TYPES,
  THREAT_NODES,
  type KpiMetric,
  type ThreatNode,
} from '../data/portfolio';
import { HeroNetworkMesh, HeroRadarAnalyst, MiniSparkline, ThreatWorldMap } from './CyberArt';

interface HeroSectionProps {
  onDownloadResume: () => void;
  onOpenTriage: (kpi: KpiMetric | null) => void;
  typewriterEnabled: boolean;
  ambientGlow: boolean;
  animationsEnabled: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onDownloadResume,
  onOpenTriage,
  typewriterEnabled,
  ambientGlow,
  animationsEnabled,
}) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState(TYPEWRITER_SPECIALTIES[0]);
  const [isDeleting, setIsDeleting] = useState(false);
  const [kpiOffsets, setKpiOffsets] = useState<number[]>([0, 0, 0, 0]);
  const [selectedNode, setSelectedNode] = useState<ThreatNode | null>(
    THREAT_NODES.find((n) => n.primary) ?? null
  );

  useEffect(() => {
    if (!typewriterEnabled) {
      setDisplayText(TYPEWRITER_SPECIALTIES[0]);
      return;
    }

    const currentWord = TYPEWRITER_SPECIALTIES[roleIndex];
    const typingSpeed = isDeleting ? 45 : 80;
    const pauseMs = 1700;

    if (!isDeleting && displayText === currentWord) {
      const pauseTimer = window.setTimeout(() => setIsDeleting(true), pauseMs);
      return () => window.clearTimeout(pauseTimer);
    }

    if (isDeleting && displayText === '') {
      const nextTimer = window.setTimeout(() => {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % TYPEWRITER_SPECIALTIES.length);
      }, 220);
      return () => window.clearTimeout(nextTimer);
    }

    const timer = window.setTimeout(() => {
      setDisplayText((prev) =>
        isDeleting
          ? currentWord.slice(0, Math.max(0, prev.length - 1))
          : currentWord.slice(0, prev.length + 1)
      );
    }, typingSpeed);

    return () => window.clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex, typewriterEnabled]);

  useEffect(() => {
    if (!animationsEnabled) {
      setKpiOffsets([0, 0, 0, 0]);
      return;
    }
    const interval = window.setInterval(() => {
      setKpiOffsets([
        Math.random() > 0.65 ? 1 : 0,
        0,
        Math.random() > 0.55 ? Math.floor(Math.random() * 3) : 0,
        0,
      ]);
    }, 4200);
    return () => window.clearInterval(interval);
  }, [animationsEnabled]);

  return (
    <section id="home" className="relative w-full pt-3 pb-3 overflow-hidden">
      {ambientGlow && (
        <>
          <div
            aria-hidden="true"
            className="absolute inset-0 hero-radial-wash pointer-events-none"
          />
          <HeroNetworkMesh />
          <div
            aria-hidden="true"
            className="absolute left-[38%] top-[10%] w-[360px] h-[360px] rounded-full bg-[#18d2ff]/12 blur-[120px] pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute right-[6%] top-[6%] w-[420px] h-[320px] rounded-full bg-sky-500/12 blur-[120px] pointer-events-none"
          />
        </>
      )}

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-5">
        {/* Horizontal 3-zone row on lg+ via 12-column grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-center">
          {/* Far-left vertical icon rail */}
          <aside
            aria-label="Social links"
            className="hidden lg:flex lg:col-span-1 flex-col items-center justify-center self-center"
          >
            <div className="flex flex-col items-center gap-2.5 py-2.5 px-1.5 rounded-full bg-[#08111e]/95 border border-cyan-400/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="w-7 h-7 rounded-md text-slate-300 hover:text-[#18d2ff] hover:bg-cyan-400/10 flex items-center justify-center transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="w-7 h-7 rounded-md text-slate-300 hover:text-[#18d2ff] hover:bg-cyan-400/10 flex items-center justify-center transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
              <a
                href="#contact"
                aria-label="Jump to contact form"
                className="w-7 h-7 rounded-md text-slate-300 hover:text-[#18d2ff] hover:bg-cyan-400/10 flex items-center justify-center transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
              </a>
            </div>
          </aside>

          {/* Left Bio column */}
          <div className="lg:col-span-4 min-w-0 flex flex-col justify-center">
            <div className="flex items-center gap-1.5 text-[12.5px] text-cyan-200 font-semibold mb-0.5">
              <span>Hi, I&apos;m</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#18d2ff] shadow-[0_0_6px_#18d2ff]" />
            </div>

            <h1 className="text-4xl lg:text-[42px] xl:text-5xl font-extrabold text-white tracking-tight leading-[1.06] whitespace-nowrap">
              {PROFILE.name}
            </h1>

            <p className="mt-1 text-xl xl:text-2xl font-bold text-white tracking-tight">
              {PROFILE.rolePrefix}{' '}
              <span className="text-[#18d2ff]">{PROFILE.roleHighlight}</span>
            </p>

            {/* Bordered typewriter box matching screenshot */}
            <div className="mt-2.5 flex flex-col gap-1">
              <span className="text-[11px] text-slate-400">I specialize in</span>
              <div
                className={`inline-flex items-center px-3 py-1.5 rounded-md bg-[#060f1c]/95 border border-cyan-400/35 w-fit min-w-[215px] ${
                  animationsEnabled ? 'animate-border-pulse-cyan' : ''
                }`}
              >
                <span className="font-mono text-[13px] xl:text-[14px] font-medium text-[#18d2ff] whitespace-nowrap">
                  {displayText}
                  <span className="inline-block w-[1.5px] h-[14px] bg-[#18d2ff] ml-0.5 align-middle animate-blink-cursor" />
                </span>
              </div>
            </div>

            <p className="mt-2.5 text-[11.5px] xl:text-[12.5px] leading-[1.5] text-slate-300/90 max-w-md">
              {PROFILE.bio}
            </p>

            {/* 3 CTA buttons in ONE horizontal row */}
            <div className="mt-3 flex items-center gap-1.5 xl:gap-2 flex-wrap sm:flex-nowrap">
              <button
                type="button"
                onClick={onDownloadResume}
                className="px-2.5 xl:px-3 py-1.5 rounded-md bg-[#18d2ff] hover:bg-cyan-300 text-[#03070d] font-semibold text-[11px] xl:text-[11.5px] flex items-center gap-1.5 transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-[0_0_20px_rgba(24,210,255,0.35)] hover:shadow-[0_0_28px_rgba(24,210,255,0.55)]"
              >
                <Download className="w-3.5 h-3.5" />
                Download Resume
              </button>
              <a
                href="#projects"
                className="px-2.5 xl:px-3 py-1.5 rounded-md bg-[#08111e] hover:bg-[#0d1c31] border border-cyan-400/28 text-slate-100 font-medium text-[11px] xl:text-[11.5px] flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
              >
                <FolderKanban className="w-3.5 h-3.5 text-[#18d2ff]" />
                View Projects
              </a>
              <a
                href="#contact"
                className="px-2.5 xl:px-3 py-1.5 rounded-md bg-transparent hover:bg-[#08111e] border border-slate-600/80 hover:border-cyan-400/40 text-slate-200 font-medium text-[11px] xl:text-[11.5px] flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
              >
                <Mail className="w-3.5 h-3.5 text-slate-300" />
                Contact Me
              </a>
            </div>

            {/* 3 compact status items below */}
            <div className="mt-3 flex items-center gap-4 flex-wrap xl:flex-nowrap">
              {HERO_STATUS_CHIPS.map((chip) => {
                const icon =
                  chip.tone === 'cyan' ? (
                    <ShieldCheck className="w-4 h-4 text-[#18d2ff] shrink-0" />
                  ) : chip.tone === 'yellow' ? (
                    <Target className="w-4 h-4 text-[#18d2ff] shrink-0" />
                  ) : (
                    <Rocket className="w-4 h-4 text-[#18d2ff] shrink-0" />
                  );
                return (
                  <div
                    key={chip.title}
                    className="flex items-center gap-1.5 min-w-0 shrink-0"
                  >
                    <span className="w-6 h-6 rounded-full bg-[#071f36] border border-cyan-400/28 flex items-center justify-center shrink-0">
                      {icon}
                    </span>
                    <div className="leading-tight">
                      <p className="text-[10.5px] font-semibold text-slate-100 whitespace-nowrap">
                        {chip.title}
                      </p>
                      {chip.subtitle && (
                        <p className="text-[9.5px] text-slate-400 whitespace-nowrap">
                          {chip.subtitle}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Center Radar Focal Art */}
          <div className="lg:col-span-3 flex flex-col items-center justify-center py-1 min-w-0">
            <HeroRadarAnalyst animated={animationsEnabled} />

            {/* Available green pill below circle */}
            <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#061816]/95 border border-[#22c55e]/50 shadow-[0_0_18px_rgba(34,197,94,0.24)]">
              <span className="relative flex h-2 w-2 items-center justify-center">
                {animationsEnabled && (
                  <span className="absolute inline-flex h-full w-full rounded-full bg-[#22c55e] opacity-75 animate-ping" />
                )}
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#22c55e] shadow-[0_0_6px_#22c55e]" />
              </span>
              <span className="font-mono text-[10px] font-medium text-emerald-300 whitespace-nowrap">
                {PROFILE.availability}
              </span>
            </div>

            {/* Scroll Down mouse icon below */}
            <a
              href="#about"
              className="mt-2 inline-flex flex-col items-center gap-0.5 text-slate-400 hover:text-[#18d2ff] transition-colors group"
            >
              <span className="w-4 h-6 rounded-full border border-cyan-400/45 flex items-center justify-center">
                <ArrowDown className="w-2.5 h-2.5 text-[#18d2ff] animate-scroll-wheel" />
              </span>
              <span className="text-[9.5px] font-medium text-slate-400 group-hover:text-cyan-300">
                Scroll Down
              </span>
            </a>
          </div>

          {/* Far-right SOC Dashboard panel (INSIDE same hero row!) */}
          <div className="lg:col-span-4 cyber-card cyber-card-hover rounded-xl p-3 xl:p-3.5 flex flex-col gap-2.5 h-full justify-between min-w-0">
            {/* Header */}
            <div className="flex items-center justify-between gap-2 pb-1.5 border-b border-cyan-400/12">
              <div className="flex items-center gap-2">
                <h2 className="text-[12.5px] font-semibold text-white tracking-tight">
                  SOC Dashboard
                </h2>
                <button
                  type="button"
                  onClick={() => onOpenTriage(null)}
                  className="font-mono text-[9px] px-1.5 py-0.5 rounded bg-[#071f36] border border-cyan-400/25 text-cyan-300 hover:text-white hover:border-[#18d2ff]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18d2ff] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Alert Triage SOP
                </button>
              </div>
              <button
                type="button"
                onClick={() => onOpenTriage(null)}
                className="inline-flex items-center gap-1.5 text-[10px] font-mono text-emerald-400 hover:text-emerald-300 transition-colors cursor-pointer"
                title="View SOC Triage Methodology & SLA Tiers"
              >
                <span>Live Overview</span>
                <span className="relative flex h-2 w-2 items-center justify-center">
                  {animationsEnabled && (
                    <span className="absolute inline-flex h-full w-full rounded-full bg-[#22c55e] opacity-75 animate-ping" />
                  )}
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#22c55e] shadow-[0_0_6px_#22c55e]" />
                </span>
              </button>
            </div>

            {/* 4-card KPI strip side-by-side (clickable for triage note) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {SOC_KPIS.map((kpi, idx) => (
                <button
                  type="button"
                  key={kpi.id}
                  onClick={() => onOpenTriage(kpi)}
                  className="text-left rounded-lg bg-[#050d18] hover:bg-[#09182b] border border-cyan-400/12 hover:border-[#18d2ff]/45 p-1.5 xl:p-2 flex flex-col justify-between gap-1 min-w-0 transition-colors cursor-pointer"
                  title={`Open triage SOP for ${kpi.label}`}
                >
                  <span className="text-[8.5px] xl:text-[9px] text-slate-400 leading-tight truncate">
                    {kpi.label}
                  </span>
                  <div className="flex items-baseline justify-between gap-1">
                    <span className="font-mono text-[14px] xl:text-[16px] font-bold text-white tabular-nums leading-none">
                      {kpi.value + (kpiOffsets[idx] ?? 0)}
                    </span>
                    <span className="font-mono text-[8.5px] xl:text-[9px] font-medium text-[#22c55e] tabular-nums">
                      {kpi.delta}
                    </span>
                  </div>
                  <MiniSparkline data={kpi.sparkline} color={kpi.accent} id={kpi.id} />
                </button>
              ))}
            </div>

            {/* Bottom 2-column split: Interactive Threat Map + Top Attack Types */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 flex-1">
              <div className="sm:col-span-6 rounded-lg bg-[#050d18] border border-cyan-400/12 p-2 flex flex-col min-w-0">
                <div className="flex items-center justify-between gap-1 mb-0.5">
                  <span className="text-[10px] font-semibold text-slate-200">
                    Threat Map
                  </span>
                  <span className="font-mono text-[8.5px] text-cyan-300/80">
                    Hover node
                  </span>
                </div>
                <div className="flex-1 min-h-[82px] flex items-center justify-center">
                  <ThreatWorldMap
                    animated={animationsEnabled}
                    activeNodeId={selectedNode?.id ?? null}
                    onSelectNode={(node) => setSelectedNode(node)}
                  />
                </div>
                {selectedNode && (
                  <div className="mt-1 rounded bg-[#071627] border border-cyan-400/20 px-2 py-1 text-[9px] leading-snug">
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-semibold text-white truncate">
                        {selectedNode.region}
                      </span>
                      <span className="font-mono text-[8px] text-[#18d2ff] shrink-0">
                        {selectedNode.mitre}
                      </span>
                    </div>
                    <p className="text-slate-400 truncate font-mono text-[8.5px]">
                      {selectedNode.asn} · {selectedNode.vector}
                    </p>
                    <p className="text-emerald-300/90 truncate text-[8.5px]">
                      Action: {selectedNode.containment}
                    </p>
                  </div>
                )}
              </div>

              <div className="sm:col-span-6 rounded-lg bg-[#050d18] border border-cyan-400/12 p-2.5 flex flex-col justify-between min-w-0">
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span className="text-[10px] font-semibold text-slate-200">
                    Top Attack Types
                  </span>
                  <span className="font-mono text-[8.5px] text-slate-400">
                    MITRE ATT&amp;CK
                  </span>
                </div>
                <div className="space-y-2 flex-1 flex flex-col justify-center">
                  {ATTACK_TYPES.map((atk) => (
                    <div key={atk.name} className="space-y-0.5">
                      <div className="flex items-center justify-between gap-1 text-[10px]">
                        <span className="text-slate-200 truncate">
                          {atk.name}{' '}
                          <span className="font-mono text-[8.5px] text-slate-400">
                            {atk.mitre}
                          </span>
                        </span>
                        <span className="font-mono text-slate-200 tabular-nums shrink-0">
                          {atk.percent}%
                        </span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-[#0e1f35] overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${atk.percent}%`,
                            backgroundColor: atk.color,
                            boxShadow: `0 0 10px ${atk.color}88`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
