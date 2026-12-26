import React, { useEffect } from 'react';
import {
  X,
  ExternalLink,
  CheckCircle2,
  Clock,
  Shield,
  Award,
  Download,
  Terminal,
  AlertTriangle,
  Database,
  Radar,
  ShieldAlert,
} from 'lucide-react';
import {
  PROFILE,
  BLUE_TEAM_PILLARS,
  SKILL_GROUPS,
  SKILL_ARTIFACTS,
  CERTIFICATIONS,
  PROJECTS,
  JOURNEY_ITEMS,
  SLA_TIERS,
  TRIAGE_CHECKLIST,
  CONTAINMENT_ORDER,
  L2_ESCALATION_CRITERIA,
  type KpiMetric,
  type ProjectItem,
} from '../data/portfolio';
import { AboutAnalystBanner, ProjectPreview } from './CyberArt';

interface ModalShellProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  maxWidth?: string;
  children: React.ReactNode;
}

const ModalShell: React.FC<ModalShellProps> = ({
  open,
  onClose,
  title,
  subtitle,
  maxWidth = 'max-w-2xl',
  children,
}) => {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-xs"
        onClick={onClose}
      />
      <div
        className={`relative z-10 w-full ${maxWidth} max-h-[88vh] flex flex-col rounded-2xl bg-[#07101d] border border-cyan-400/28 shadow-2xl overflow-hidden`}
      >
        <div className="flex items-start justify-between gap-4 px-5 py-4 border-b border-cyan-400/14 bg-[#050c17]">
          <div>
            <h3 className="text-base font-semibold text-white tracking-tight">
              {title}
            </h3>
            {subtitle && (
              <p className="text-xs text-slate-400 mt-0.5 font-mono">
                {subtitle}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-lg bg-[#081526] border border-cyan-400/20 text-slate-300 hover:text-white hover:border-[#18d2ff]/50 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-5 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
};

export const SocTriageModal: React.FC<{
  open: boolean;
  kpi: KpiMetric | null;
  onClose: () => void;
}> = ({ open, kpi, onClose }) => (
  <ModalShell
    open={open}
    onClose={onClose}
    title={kpi ? `${kpi.label} — Triage SOP` : 'SOC Triage Methodology & SLA Tiers'}
    subtitle={
      kpi
        ? `Default SLA: ${kpi.slaTier} · Telemetry: ${kpi.source}`
        : 'False-positive filtering, severity tiers (P1–P4), and escalation criteria'
    }
    maxWidth="max-w-2xl"
  >
    <div className="space-y-4">
      {kpi && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="rounded-xl bg-[#050d18] border border-cyan-400/18 p-3.5 space-y-1">
            <h4 className="text-xs font-semibold text-[#18d2ff] flex items-center gap-1.5">
              <Radar className="w-3.5 h-3.5" />
              False-Positive Filtering
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              {kpi.falsePositiveCheck}
            </p>
          </div>
          <div className="rounded-xl bg-[#050d18] border border-emerald-400/20 p-3.5 space-y-1">
            <h4 className="text-xs font-semibold text-[#22c55e] flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5" />
              Escalation Criteria
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              {kpi.escalationRule}
            </p>
          </div>
        </div>
      )}

      <div className="rounded-xl bg-[#050d18] border border-cyan-400/14 overflow-hidden">
        <div className="px-3.5 py-2.5 border-b border-cyan-400/12 flex items-center justify-between">
          <h4 className="text-xs font-semibold text-white">
            Severity Tiers &amp; Escalation SLA Matrix (P1–P4)
          </h4>
          <span className="font-mono text-[10px] text-slate-400">
            Simulated Lab SOP
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-cyan-400/12 text-[10.5px] font-mono text-slate-400">
                <th className="py-2 px-3">Tier</th>
                <th className="py-2 px-3 whitespace-nowrap">Ack SLA</th>
                <th className="py-2 px-3 whitespace-nowrap">Triage</th>
                <th className="py-2 px-3">Escalation Trigger</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cyan-400/10">
              {SLA_TIERS.map((row) => (
                <tr key={row.tier}>
                  <td className={`py-2.5 px-3 font-mono font-semibold whitespace-nowrap ${row.tone}`}>
                    {row.tier}
                  </td>
                  <td className="py-2.5 px-3 font-mono text-slate-200 whitespace-nowrap tabular-nums">
                    {row.response}
                  </td>
                  <td className="py-2.5 px-3 font-mono text-slate-300 whitespace-nowrap">
                    {row.triage}
                  </td>
                  <td className="py-2.5 px-3 text-slate-300 leading-snug">
                    {row.escalation}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="rounded-xl bg-[#050d18] border border-rose-400/20 p-3.5 space-y-2">
          <h4 className="text-xs font-semibold text-rose-400 flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5" />
            True-Positive Indicators
          </h4>
          <ul className="space-y-1.5 text-[11.5px] text-slate-300 leading-snug">
            {TRIAGE_CHECKLIST.truePositive.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-400 mt-1.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl bg-[#050d18] border border-emerald-400/20 p-3.5 space-y-2">
          <h4 className="text-xs font-semibold text-[#22c55e] flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5" />
            False-Positive Checklist
          </h4>
          <ul className="space-y-1.5 text-[11.5px] text-slate-300 leading-snug">
            {TRIAGE_CHECKLIST.falsePositive.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#22c55e] mt-1.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="rounded-xl bg-[#050d18] border border-cyan-400/18 p-3.5 space-y-2">
          <h4 className="text-xs font-semibold text-[#18d2ff] flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5" />
            Containment Order (1 → 5)
          </h4>
          <ol className="space-y-1.5 text-[11.5px] text-slate-300 leading-snug">
            {CONTAINMENT_ORDER.map((step, i) => (
              <li key={step} className="flex items-start gap-2">
                <span className="font-mono text-[10px] font-bold text-[#18d2ff] mt-0.5 shrink-0">
                  {i + 1}.
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="rounded-xl bg-[#050d18] border border-amber-400/20 p-3.5 space-y-2">
          <h4 className="text-xs font-semibold text-[#eab308] flex items-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5" />
            L2 Escalation Criteria
          </h4>
          <ul className="space-y-1.5 text-[11.5px] text-slate-300 leading-snug">
            {L2_ESCALATION_CRITERIA.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#eab308] mt-1.5 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  </ModalShell>
);

export const AboutReadMoreModal: React.FC<{
  open: boolean;
  onClose: () => void;
  onDownloadResume: () => void;
}> = ({ open, onClose, onDownloadResume }) => (
  <ModalShell
    open={open}
    onClose={onClose}
    title={`About ${PROFILE.name}`}
    subtitle={`${PROFILE.education} · ${PROFILE.location}`}
  >
    <div className="space-y-4">
      <AboutAnalystBanner />
      <p className="text-sm leading-relaxed text-slate-300">
        {PROFILE.extendedBio}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="rounded-xl bg-[#050d18] border border-cyan-400/14 p-3.5">
          <h4 className="text-xs font-semibold text-[#18d2ff] mb-1">
            Primary Goal
          </h4>
          <p className="text-xs text-slate-200">{PROFILE.goal}</p>
        </div>
        <div className="rounded-xl bg-[#050d18] border border-cyan-400/14 p-3.5">
          <h4 className="text-xs font-semibold text-[#18d2ff] mb-1">
            Core Focus Areas
          </h4>
          <p className="text-xs text-slate-200">{PROFILE.focus}</p>
        </div>
      </div>

      <div className="space-y-2">
        <h4 className="text-xs font-semibold text-white">
          Blue-Team Operational Principles &amp; Tooling
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {BLUE_TEAM_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-xl bg-[#050d18] border border-cyan-400/14 p-3"
            >
              <p className="text-xs font-semibold text-[#18d2ff] mb-1">
                {pillar.title}
              </p>
              <p className="text-[11.5px] text-slate-300 leading-relaxed">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 rounded-lg bg-[#0a1626] border border-slate-700 text-xs font-medium text-slate-200 hover:border-cyan-400/30 cursor-pointer"
        >
          Close
        </button>
        <button
          type="button"
          onClick={() => {
            onDownloadResume();
            onClose();
          }}
          className="px-4 py-2 rounded-lg bg-[#18d2ff] text-[#03070d] text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-cyan-300 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          Download Resume
        </button>
      </div>
    </div>
  </ModalShell>
);

export const ProjectDetailModal: React.FC<{
  project: ProjectItem | null;
  onClose: () => void;
}> = ({ project, onClose }) => (
  <ModalShell
    open={!!project}
    onClose={onClose}
    title={project?.title ?? ''}
    subtitle={
      project ? `${project.role} · ${project.timeline} · ${project.status}` : ''
    }
    maxWidth="max-w-3xl"
  >
    {project && (
      <div className="space-y-4">
        <ProjectPreview type={project.previewType} />

        <div className="rounded-xl bg-[#050d18] border border-cyan-400/14 p-3.5">
          <h4 className="text-xs font-semibold text-[#18d2ff] mb-1 flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5" />
            Problem Statement
          </h4>
          <p className="text-xs text-slate-200 leading-relaxed">
            {project.problemStatement}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="rounded-xl bg-[#050d18] border border-cyan-400/14 p-3.5">
            <h4 className="text-xs font-semibold text-white mb-2 flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5 text-[#18d2ff]" />
              Telemetry / Data Sources
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-300 leading-relaxed">
              {project.telemetrySources.map((src) => (
                <li key={src} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#18d2ff] mt-1.5 shrink-0" />
                  <span>{src}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl bg-[#050d18] border border-cyan-400/14 p-3.5">
            <h4 className="text-xs font-semibold text-white mb-2 flex items-center gap-1.5">
              <Radar className="w-3.5 h-3.5 text-[#eab308]" />
              Detection / Triage Logic
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-300 leading-relaxed">
              {project.detectionLogic.map((logic) => (
                <li key={logic} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#eab308] mt-1.5 shrink-0" />
                  <span>{logic}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="rounded-xl bg-[#050d18] border border-amber-400/20 p-3.5">
            <h4 className="text-xs font-semibold text-[#eab308] mb-1.5 flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5" />
              False-Positive Check
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              {project.falsePositiveCheck}
            </p>
          </div>

          <div className="rounded-xl bg-[#050d18] border border-emerald-400/20 p-3.5">
            <h4 className="text-xs font-semibold text-[#22c55e] mb-2 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Containment &amp; Artifacts
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-300 leading-relaxed">
              {project.containmentArtifacts.map((art) => (
                <li key={art} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#22c55e] mt-0.5 shrink-0" />
                  <span>{art}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded-xl bg-[#050d18] border border-cyan-400/14 p-3">
          <h4 className="text-[11px] font-semibold text-[#18d2ff] mb-1 flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5" />
            Pipeline / Architecture
          </h4>
          <p className="font-mono text-xs text-slate-200">
            {project.architecture}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-cyan-400/12">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded bg-[#0a1a2e] border border-cyan-400/18 font-mono text-[10.5px] text-cyan-200"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-[#0a1626] border border-slate-700 text-xs font-medium text-slate-200 hover:border-cyan-400/30 cursor-pointer"
            >
              Close
            </button>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-lg bg-[#18d2ff] text-[#03070d] text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-cyan-300"
            >
              View Repository
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    )}
  </ModalShell>
);

export const AllSkillsModal: React.FC<{
  open: boolean;
  onClose: () => void;
}> = ({ open, onClose }) => (
  <ModalShell
    open={open}
    onClose={onClose}
    title="Technical Skills & Practical Artifacts"
    subtitle="Hands-on Tier-1 SOC capabilities across detection, tooling, OS, and scripting"
    maxWidth="max-w-3xl"
  >
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
      {SKILL_GROUPS.map((group) => (
        <div
          key={group.category}
          className="rounded-xl bg-[#050d18] border border-cyan-400/14 p-4 space-y-2.5"
        >
          <h4 className="text-sm font-semibold text-white flex items-center gap-2">
            <Shield className="w-4 h-4 text-[#18d2ff]" />
            {group.category}
          </h4>
          {group.details && (
            <p className="text-xs text-slate-400 leading-relaxed">
              {group.details}
            </p>
          )}
          <ul className="space-y-2 pt-1">
            {group.items.map((item) => (
              <li
                key={item}
                className="rounded-lg bg-[#081526] border border-cyan-400/12 px-2.5 py-2"
              >
                <p className="font-mono text-[11px] font-semibold text-[#18d2ff]">
                  {item}
                </p>
                <p className="text-[11px] text-slate-300 mt-0.5 leading-snug">
                  {SKILL_ARTIFACTS[item]}
                </p>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </ModalShell>
);

export const AllCertificationsModal: React.FC<{
  open: boolean;
  onClose: () => void;
}> = ({ open, onClose }) => (
  <ModalShell
    open={open}
    onClose={onClose}
    title="Certifications & Verifiable Scope"
    subtitle="Completed badges and active Tier-1 SOC training tracks"
  >
    <div className="space-y-3">
      {CERTIFICATIONS.map((cert) => {
        const isDone = cert.status === 'Completed';
        return (
          <div
            key={cert.id}
            className="rounded-xl bg-[#050d18] border border-cyan-400/14 p-4 space-y-2.5"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Award
                  className={`w-5 h-5 shrink-0 ${
                    isDone ? 'text-[#22c55e]' : 'text-[#eab308]'
                  }`}
                />
                <div>
                  <h4 className="text-sm font-semibold text-white">
                    {cert.title}
                  </h4>
                  <p className="text-[11px] text-slate-400 font-mono">
                    {cert.issuer} · {cert.credentialCode}
                  </p>
                </div>
              </div>
              <span
                className={`font-mono text-[11px] font-medium px-2.5 py-0.5 rounded-full border shrink-0 ${
                  isDone
                    ? 'text-[#22c55e] bg-emerald-500/10 border-emerald-400/30'
                    : 'text-[#eab308] bg-yellow-500/10 border-yellow-400/30'
                }`}
              >
                {cert.status} · {cert.date}
              </span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              {cert.summary}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {cert.topics.map((t) => (
                <span
                  key={t}
                  className="px-2 py-0.5 rounded bg-[#0a1a2e] border border-cyan-400/14 font-mono text-[10px] text-slate-300"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  </ModalShell>
);

export const AllProjectsModal: React.FC<{
  open: boolean;
  onClose: () => void;
  onSelectProject: (p: ProjectItem) => void;
}> = ({ open, onClose, onSelectProject }) => (
  <ModalShell
    open={open}
    onClose={onClose}
    title="All Case Studies"
    subtitle="Click any project to inspect telemetry sources, detection logic, and containment artifacts"
    maxWidth="max-w-3xl"
  >
    <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
      {PROJECTS.map((project) => (
        <button
          type="button"
          key={project.id}
          onClick={() => {
            onClose();
            onSelectProject(project);
          }}
          className="text-left rounded-xl bg-[#050d18] hover:bg-[#09182b] border border-cyan-400/14 hover:border-[#18d2ff]/45 p-3 flex flex-col justify-between gap-2.5 transition-colors cursor-pointer"
        >
          <div className="space-y-2">
            <ProjectPreview type={project.previewType} />
            <h4 className="text-xs font-semibold text-white">
              {project.title}
            </h4>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              {project.summary}
            </p>
          </div>
          <div className="flex flex-wrap gap-1">
            {project.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-1.5 py-0.5 rounded bg-[#0a1a2e] font-mono text-[9.5px] text-cyan-200"
              >
                {tag}
              </span>
            ))}
          </div>
        </button>
      ))}
    </div>
  </ModalShell>
);

export const JourneyModal: React.FC<{
  open: boolean;
  onClose: () => void;
}> = ({ open, onClose }) => (
  <ModalShell
    open={open}
    onClose={onClose}
    title="Cybersecurity Journey"
    subtitle="Structured progression toward Tier-1 SOC Analyst readiness"
  >
    <ol className="relative space-y-3 pl-5">
      <span
        aria-hidden="true"
        className="absolute left-[7px] top-3 bottom-3 w-px bg-cyan-400/25"
      />
      {JOURNEY_ITEMS.map((item) => {
        const isDone = item.status === 'Completed';
        const isProg = item.status === 'In Progress';
        return (
          <li
            key={item.id}
            className="relative rounded-xl bg-[#050d18] border border-cyan-400/14 p-3.5"
          >
            <span
              aria-hidden="true"
              className={`absolute -left-[18px] top-5 w-3 h-3 rounded-full ring-2 ring-[#07101d] ${
                isDone
                  ? 'bg-[#22c55e]'
                  : isProg
                    ? 'bg-[#eab308]'
                    : 'bg-[#18d2ff]'
              }`}
            />
            <div className="flex items-center justify-between gap-2 mb-1">
              <h4 className="text-sm font-semibold text-white">{item.title}</h4>
              <span
                className={`font-mono text-[10.5px] font-medium ${
                  isDone
                    ? 'text-[#22c55e]'
                    : isProg
                      ? 'text-[#eab308]'
                      : 'text-[#18d2ff]'
                }`}
              >
                {item.status} · {item.date}
              </span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              {item.detail}
            </p>
          </li>
        );
      })}
    </ol>
  </ModalShell>
);

export const TelemetrySettingsModal: React.FC<{
  open: boolean;
  onClose: () => void;
  animationsEnabled: boolean;
  setAnimationsEnabled: (v: boolean) => void;
  typewriterEnabled: boolean;
  setTypewriterEnabled: (v: boolean) => void;
  ambientGlow: boolean;
  setAmbientGlow: (v: boolean) => void;
}> = ({
  open,
  onClose,
  animationsEnabled,
  setAnimationsEnabled,
  typewriterEnabled,
  setTypewriterEnabled,
  ambientGlow,
  setAmbientGlow,
}) => (
  <ModalShell
    open={open}
    onClose={onClose}
    title="Display & Telemetry Settings"
    subtitle="Customize ambient effects on this portfolio"
    maxWidth="max-w-md"
  >
    <div className="space-y-3">
      {[
        {
          label: 'Live Radar & KPI Pulse',
          desc: 'Animate radar sweep, threat map blips, and KPI ticker.',
          value: animationsEnabled,
          onToggle: () => setAnimationsEnabled(!animationsEnabled),
        },
        {
          label: 'Typewriter Specialty Cycle',
          desc: 'Cycle hero specialty text through Blue Team skills.',
          value: typewriterEnabled,
          onToggle: () => setTypewriterEnabled(!typewriterEnabled),
        },
        {
          label: 'Hero Radial Cyan Wash',
          desc: 'Subtle #061322 atmospheric radial glow behind hero.',
          value: ambientGlow,
          onToggle: () => setAmbientGlow(!ambientGlow),
        },
      ].map((setting) => (
        <div
          key={setting.label}
          className="rounded-xl bg-[#050d18] border border-cyan-400/14 p-3.5 flex items-center justify-between gap-4"
        >
          <div>
            <p className="text-xs font-semibold text-white">{setting.label}</p>
            <p className="text-[11px] text-slate-400 mt-0.5">{setting.desc}</p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={setting.value}
            onClick={setting.onToggle}
            className={`w-11 h-6 rounded-full p-0.5 transition-colors shrink-0 cursor-pointer ${
              setting.value ? 'bg-[#18d2ff]' : 'bg-slate-700'
            }`}
          >
            <span
              className={`block w-5 h-5 rounded-full bg-[#03070d] transition-transform ${
                setting.value ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      ))}

      <div className="pt-2 flex items-center gap-2 text-[11px] text-slate-400 font-mono">
        <Clock className="w-3.5 h-3.5 text-[#18d2ff]" />
        <span>SOC metrics shown are simulated lab portfolio visuals.</span>
      </div>
    </div>
  </ModalShell>
);
