import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  Globe,
  Cloud,
  Mail,
  MapPin,
  Phone,
  Shield,
  ShieldCheck,
  Terminal,
  User,
  Lock,
  Search,
  Activity,
  FileCode,
  Cpu,
  HardDrive,
  Briefcase,
  Target,
  Copy,
  Check,
} from 'lucide-react';
import {
  PROFILE,
  SKILL_GROUPS,
  SKILL_ARTIFACTS,
  CERTIFICATIONS,
  PROJECTS,
  JOURNEY_ITEMS,
  ACHIEVEMENTS,
  type ProjectItem,
} from '../data/portfolio';
import {
  AboutAnalystSideArt,
  ProjectPreview,
  GlowingPadlockArt,
} from './CyberArt';

interface BentoGridProps {
  onOpenAbout: () => void;
  onOpenSkills: () => void;
  onOpenCerts: () => void;
  onOpenAllProjects: () => void;
  onOpenProject: (project: ProjectItem) => void;
  onOpenJourney: () => void;
  onNotify: (message: string, tone?: 'success' | 'info') => void;
}

const ITEM_ICON = (name: string) => {
  const lower = name.toLowerCase();
  if (lower.includes('threat') || lower.includes('forensics'))
    return <ShieldCheck className="w-3 h-3 text-[#18d2ff] shrink-0" />;
  if (lower.includes('incident') || lower.includes('wireshark'))
    return <Activity className="w-3 h-3 text-[#38bdf8] shrink-0" />;
  if (lower.includes('log') || lower.includes('splunk') || lower.includes('elk'))
    return <Search className="w-3 h-3 text-[#eab308] shrink-0" />;
  if (lower.includes('nmap') || lower.includes('burp') || lower.includes('wazuh'))
    return <Lock className="w-3 h-3 text-[#a855f7] shrink-0" />;
  if (lower.includes('ubuntu') || lower.includes('windows'))
    return <HardDrive className="w-3 h-3 text-[#f97316] shrink-0" />;
  if (lower.includes('python') || lower.includes('javascript') || lower.includes('sql'))
    return <FileCode className="w-3 h-3 text-[#18d2ff] shrink-0" />;
  return <Cpu className="w-3 h-3 text-slate-400 shrink-0" />;
};

const CERT_LOGO = (id: string) => {
  if (id === 'cisco-cyber') {
    return (
      <div className="flex flex-col items-center gap-0.5">
        <div className="w-10 h-10 rounded-xl bg-[#071f36] border border-[#18d2ff]/40 flex items-center justify-center shadow-[0_0_14px_rgba(24,210,255,0.18)]">
          <ShieldCheck className="w-5 h-5 text-[#18d2ff]" />
        </div>
        <span className="font-mono text-[9px] font-bold tracking-[0.18em] text-[#18d2ff]">
          CISCO
        </span>
      </div>
    );
  }
  if (id === 'networking-fundamentals') {
    return (
      <div className="w-11 h-11 rounded-xl bg-[#071f36] border border-cyan-400/35 flex items-center justify-center mx-auto shadow-[0_0_14px_rgba(24,210,255,0.14)]">
        <Globe className="w-5 h-5 text-[#38bdf8]" />
      </div>
    );
  }
  return (
    <div className="flex flex-col items-center gap-0.5">
      <div className="w-10 h-10 rounded-xl bg-[#0a1d30] border border-slate-300/30 flex items-center justify-center">
        <Cloud className="w-5 h-5 text-slate-100" />
      </div>
      <span className="font-mono text-[8.5px] font-bold tracking-wider text-slate-200">
        TryHM
      </span>
    </div>
  );
};

const JOURNEY_ICON = (index: number) => {
  if (index === 0) return <ShieldCheck className="w-2.5 h-2.5 text-[#18d2ff]" />;
  if (index === 1) return <Terminal className="w-2.5 h-2.5 text-[#22c55e]" />;
  if (index === 2) return <Globe className="w-2.5 h-2.5 text-[#eab308]" />;
  if (index === 3) return <Activity className="w-2.5 h-2.5 text-[#eab308]" />;
  return <Target className="w-2.5 h-2.5 text-[#f59e0b]" />;
};

export const BentoGrid: React.FC<BentoGridProps> = ({
  onOpenAbout,
  onOpenSkills,
  onOpenCerts,
  onOpenAllProjects,
  onOpenProject,
  onOpenJourney,
  onNotify,
}) => {
  const [selectedSkill, setSelectedSkill] = useState<string>('Wireshark');
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const temp = document.createElement('textarea');
      temp.value = PROFILE.email;
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
    }
    setCopiedEmail(true);
    onNotify(`Email copied: ${PROFILE.email}`, 'success');
    window.setTimeout(() => setCopiedEmail(false), 1800);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      onNotify('Please fill in your name, email, and message before sending.', 'info');
      return;
    }
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      onNotify(
        `Message sent! Thanks ${formState.name.trim()}, ${PROFILE.name} will respond soon.`,
        'success'
      );
      setFormState({ name: '', email: '', subject: '', message: '' });
    }, 450);
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-5 space-y-3.5 pb-4">
      {/* Row 1: 12-Column Bento Row (About Me 4 / Skills 5 / Certifications 3) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch">
        {/* About Me */}
        <article
          id="about"
          className="lg:col-span-4 cyber-card cyber-card-hover rounded-xl p-4 relative overflow-hidden flex flex-col justify-between min-h-[208px] min-w-0"
        >
          <div className="absolute right-0 top-0 bottom-0 w-[44%] pointer-events-none opacity-90 hidden sm:block">
            <AboutAnalystSideArt />
          </div>

          <div className="relative z-10 sm:w-[74%] flex flex-col justify-between gap-2 flex-1">
            <div>
              <div className="flex items-center gap-1.5 mb-1.5">
                <User className="w-3.5 h-3.5 text-[#18d2ff]" />
                <h2 className="text-[14px] font-semibold text-white tracking-tight">
                  About Me
                </h2>
              </div>
              <p className="text-[11px] leading-[1.48] text-slate-300/95">
                {PROFILE.aboutSummary}
              </p>
            </div>

            <dl className="space-y-1 text-[10.5px] pt-1">
              <div className="flex items-baseline gap-1.5">
                <dt className="text-slate-400 shrink-0 w-16">Education</dt>
                <dd className="text-slate-200 leading-snug">
                  <span className="font-medium text-white">{PROFILE.education}</span>
                  <span className="block text-[9.5px] text-slate-400">
                    {PROFILE.college}
                  </span>
                </dd>
              </div>
              <div className="flex items-baseline gap-1.5">
                <dt className="text-slate-400 shrink-0 w-16">Goal</dt>
                <dd className="text-slate-100 font-medium truncate">{PROFILE.goal}</dd>
              </div>
              <div className="flex items-baseline gap-1.5">
                <dt className="text-slate-400 shrink-0 w-16">Focus</dt>
                <dd className="text-slate-200 leading-snug">{PROFILE.focus}</dd>
              </div>
            </dl>

            <div className="pt-1">
              <button
                type="button"
                onClick={onOpenAbout}
                className="inline-flex items-center gap-1 px-3 py-1 rounded bg-[#0c1d33] hover:bg-[#142c4a] border border-cyan-400/30 text-[10.5px] font-medium text-cyan-200 transition-colors cursor-pointer"
              >
                Read More
              </button>
            </div>
          </div>
        </article>

        {/* Skills (4 columns) */}
        <article
          id="skills"
          className="lg:col-span-5 cyber-card cyber-card-hover rounded-xl p-4 flex flex-col justify-between gap-2.5 min-w-0"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-[#18d2ff]" />
              <h2 className="text-[14px] font-semibold text-white tracking-tight">
                Skills
              </h2>
            </div>
            <button
              type="button"
              onClick={onOpenSkills}
              className="inline-flex items-center gap-0.5 text-[10.5px] font-medium text-slate-300 hover:text-[#18d2ff] transition-colors cursor-pointer whitespace-nowrap"
            >
              View All
              <ArrowRight className="w-2.5 h-2.5" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 flex-1">
            {SKILL_GROUPS.map((group) => (
              <div key={group.category} className="min-w-0">
                <h3 className="text-[10px] font-semibold text-white mb-1.5 leading-tight truncate">
                  {group.category}
                </h3>
                <ul className="space-y-0.5">
                  {group.items.map((item) => {
                    const isSelected = selectedSkill === item;
                    return (
                      <li key={item} className="min-w-0">
                        <button
                          type="button"
                          onClick={() => setSelectedSkill(item)}
                          title={SKILL_ARTIFACTS[item] ?? item}
                          className={`w-full text-left text-[10px] leading-tight flex items-center gap-1.5 px-1 py-0.5 rounded transition-colors cursor-pointer truncate ${
                            isSelected
                              ? 'bg-[#18d2ff]/12 text-[#18d2ff]'
                              : 'text-slate-300 hover:text-white hover:bg-white/[0.04]'
                          }`}
                        >
                          {ITEM_ICON(item)}
                          <span className="truncate">{item}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          <div className="pt-1.5 border-t border-cyan-400/12 text-[9.5px] leading-snug text-slate-300 truncate">
            <span className="font-mono text-[#18d2ff] font-medium">
              {selectedSkill}:
            </span>{' '}
            {SKILL_ARTIFACTS[selectedSkill]}
          </div>
        </article>

        {/* Certifications (3 badge tiles) */}
        <article
          id="certifications"
          className="lg:col-span-3 cyber-card cyber-card-hover rounded-xl p-4 flex flex-col gap-2.5 min-w-0"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-[#18d2ff]" />
              <h2 className="text-[14px] font-semibold text-white tracking-tight">
                Certifications
              </h2>
            </div>
            <button
              type="button"
              onClick={onOpenCerts}
              className="inline-flex items-center gap-0.5 text-[10.5px] font-medium text-slate-300 hover:text-[#18d2ff] transition-colors cursor-pointer whitespace-nowrap"
            >
              View All
              <ArrowRight className="w-2.5 h-2.5" />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2 flex-1">
            {CERTIFICATIONS.map((cert) => {
              const isDone = cert.status === 'Completed';
              return (
                <button
                  type="button"
                  key={cert.id}
                  onClick={onOpenCerts}
                  className="relative overflow-hidden rounded-lg bg-gradient-to-b from-[#0a182b]/95 to-[#050d18]/95 border border-cyan-400/16 hover:border-[#18d2ff]/45 hover:shadow-[0_0_18px_rgba(24,210,255,0.14)] p-2.5 flex flex-col items-center justify-between text-center gap-1.5 transition-all duration-300 cursor-pointer min-w-0"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-[2px] ${
                      isDone
                        ? 'bg-gradient-to-r from-transparent via-[#18d2ff] to-transparent shadow-[0_0_10px_#18d2ff]'
                        : 'bg-gradient-to-r from-transparent via-[#eab308] to-transparent shadow-[0_0_10px_#eab308]'
                    }`}
                  />
                  <div className="pt-1">{CERT_LOGO(cert.id)}</div>
                  <h3 className="text-[10.5px] font-semibold text-slate-100 leading-tight line-clamp-3">
                    {cert.title}
                  </h3>
                  <div className="space-y-1 w-full">
                    <span
                      className={`inline-block px-2 py-0.5 rounded font-mono text-[8.5px] font-medium border ${
                        isDone
                          ? 'text-[#22c55e] bg-emerald-500/10 border-emerald-400/35'
                          : 'text-[#eab308] bg-yellow-500/10 border-yellow-400/35'
                      }`}
                    >
                      {cert.status}
                    </span>
                    <p className="text-[9px] text-slate-400 font-mono">
                      {cert.date}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </article>
      </div>

      {/* Row 2: 12-Column Bottom Bento Row (Projects 4 / Cybersecurity Journey 4 / Contact Me 4) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch">
        {/* Card 1: Projects (3 compact cards side-by-side) */}
        <article
          id="projects"
          className="lg:col-span-4 cyber-card cyber-card-hover rounded-xl p-4 flex flex-col gap-2.5 min-w-0"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5 text-[#18d2ff]" />
              <h2 className="text-[14px] font-semibold text-white tracking-tight">
                Projects
              </h2>
            </div>
            <button
              type="button"
              onClick={onOpenAllProjects}
              className="inline-flex items-center gap-0.5 text-[10.5px] font-medium text-slate-300 hover:text-[#18d2ff] transition-colors cursor-pointer whitespace-nowrap"
            >
              View All Projects
              <ArrowRight className="w-2.5 h-2.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 flex-1">
            {PROJECTS.map((project) => (
              <button
                type="button"
                key={project.id}
                onClick={() => onOpenProject(project)}
                className="group text-left rounded-lg bg-[#050d18] hover:bg-[#09182b] border border-cyan-400/14 hover:border-[#18d2ff]/45 p-2 flex flex-col justify-between gap-1.5 transition-all cursor-pointer min-w-0"
              >
                <div className="space-y-1.5 min-w-0">
                  <ProjectPreview type={project.previewType} compact />
                  <h3 className="text-[10px] font-semibold text-white group-hover:text-[#18d2ff] transition-colors leading-snug line-clamp-3">
                    {project.title}
                  </h3>
                  <p className="text-[9px] text-slate-400 leading-snug line-clamp-3">
                    {project.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1 pt-1 border-t border-cyan-400/10">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="px-1 py-0.5 rounded bg-[#0a1a2e] border border-cyan-400/14 font-mono text-[7.5px] text-cyan-200/90 leading-none"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 4 && (
                    <span className="px-1 py-0.5 rounded bg-[#0a1a2e] border border-cyan-400/14 font-mono text-[7.5px] text-slate-300 leading-none">
                      {project.tags[4]}
                    </span>
                  )}
                </div>
              </button>
            ))}
          </div>
        </article>

        {/* Card 2: Cybersecurity Journey + 4 Stat Tiles (Achievements) */}
        <article
          id="journey"
          className="lg:col-span-4 cyber-card cyber-card-hover rounded-xl p-4 flex flex-col gap-2.5 min-w-0"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-[#18d2ff]" />
              <h2 className="text-[14px] font-semibold text-white tracking-tight">
                Cybersecurity Journey
              </h2>
            </div>
            <button
              type="button"
              onClick={onOpenJourney}
              className="inline-flex items-center gap-0.5 text-[10.5px] font-medium text-slate-300 hover:text-[#18d2ff] transition-colors cursor-pointer whitespace-nowrap"
            >
              View Journey
              <ArrowRight className="w-2.5 h-2.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 flex-1 items-stretch">
            {/* Left 5 milestone rows */}
            <ol className="sm:col-span-7 relative flex flex-col justify-between gap-1.5 min-w-0">
              <span
                aria-hidden="true"
                className="absolute left-[9px] top-3 bottom-3 w-px border-l border-dashed border-cyan-400/25"
              />
              {JOURNEY_ITEMS.map((item, idx) => {
                const statusColor =
                  item.status === 'Completed'
                    ? 'text-[#22c55e]'
                    : item.status === 'In Progress'
                      ? 'text-[#eab308]'
                      : 'text-amber-300';
                const dotColor =
                  item.status === 'Completed'
                    ? 'bg-[#22c55e]'
                    : item.status === 'In Progress'
                      ? 'bg-[#eab308]'
                      : 'bg-amber-300';

                return (
                  <li
                    key={item.id}
                    className="relative flex items-center justify-between gap-1.5 min-w-0"
                  >
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="relative z-10 w-[18px] h-[18px] rounded-full bg-[#071526] border border-cyan-400/28 flex items-center justify-center shrink-0">
                        {JOURNEY_ICON(idx)}
                      </span>
                      <span className="text-[9.5px] font-medium text-slate-200 truncate">
                        {item.title}
                      </span>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 font-mono text-[8.5px] font-medium whitespace-nowrap shrink-0 ${statusColor}`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />
                      {item.status}
                    </span>
                  </li>
                );
              })}
            </ol>

            {/* Right 2x2 Achievements stat tiles */}
            <div
              id="achievements"
              className="sm:col-span-5 grid grid-cols-2 gap-1.5 content-stretch"
            >
              {ACHIEVEMENTS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-lg bg-[#050d18] border border-cyan-400/14 p-2 flex flex-col items-center justify-center text-center min-w-0"
                >
                  <span className="font-mono text-[17px] xl:text-[19px] font-bold text-[#18d2ff] tabular-nums leading-none">
                    {stat.value}
                  </span>
                  <span className="mt-1 text-[8.5px] font-medium text-slate-300 leading-tight">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </article>

        {/* Card 3: Contact Me (info + compact form + glowing shield padlock) */}
        <article
          id="contact"
          className="lg:col-span-4 relative overflow-hidden cyber-card cyber-card-hover rounded-xl p-4 flex flex-col gap-2 min-w-0"
        >
          <div
            aria-hidden="true"
            className="absolute -right-8 top-1/2 -translate-y-1/2 w-[220px] h-[200px] rounded-full bg-[#18d2ff]/12 blur-[90px] pointer-events-none"
          />

          <div className="relative z-10 flex items-center gap-1.5">
            <User className="w-3.5 h-3.5 text-[#18d2ff]" />
            <h2 className="text-[14px] font-semibold text-white tracking-tight">
              Contact Me
            </h2>
          </div>

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-12 gap-2.5 flex-1 items-stretch">
            {/* Left contact details */}
            <div className="sm:col-span-4 flex flex-col justify-between gap-2 min-w-0">
              <p className="text-[9.5px] text-slate-300/90 leading-snug">
                Feel free to reach out! I&apos;m open to opportunities, collaborations and interesting projects.
              </p>

              <div className="space-y-1.5 text-[9.5px]">
                <div className="flex items-center justify-between gap-1.5 min-w-0">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <Mail className="w-3 h-3 text-[#18d2ff] shrink-0" />
                    <span className="text-slate-200 truncate">{PROFILE.email}</span>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    title="Copy Email"
                    className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#071a30] hover:bg-[#0d2847] border border-cyan-400/25 hover:border-[#18d2ff]/55 text-[8.5px] font-mono text-cyan-200 transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18d2ff]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-2.5 h-2.5 text-[#22c55e]" />
                        <span className="text-[#22c55e]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-2.5 h-2.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="flex items-center gap-1.5 min-w-0">
                  <Phone className="w-3 h-3 text-[#22c55e] shrink-0" />
                  <span className="text-slate-200 font-mono tabular-nums truncate">
                    {PROFILE.phone}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 min-w-0">
                  <MapPin className="w-3 h-3 text-[#18d2ff] shrink-0" />
                  <span className="text-slate-200 truncate">{PROFILE.location}</span>
                </div>
              </div>
            </div>

            {/* Middle compact form */}
            <form
              onSubmit={handleContactSubmit}
              className="sm:col-span-5 flex flex-col justify-between gap-1.5 min-w-0"
              noValidate
            >
              <div className="grid grid-cols-2 gap-1">
                <input
                  type="text"
                  placeholder="Your Name"
                  aria-label="Your Name"
                  value={formState.name}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, name: e.target.value }))
                  }
                  className="w-full px-2 py-1 rounded bg-[#050d18] border border-cyan-400/18 focus:border-[#18d2ff] focus:outline-none text-[10px] text-slate-100 placeholder:text-slate-500 transition-colors"
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  aria-label="Your Email"
                  value={formState.email}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, email: e.target.value }))
                  }
                  className="w-full px-2 py-1 rounded bg-[#050d18] border border-cyan-400/18 focus:border-[#18d2ff] focus:outline-none text-[10px] text-slate-100 placeholder:text-slate-500 transition-colors"
                />
              </div>

              <input
                type="text"
                placeholder="Subject"
                aria-label="Subject"
                value={formState.subject}
                onChange={(e) =>
                  setFormState((s) => ({ ...s, subject: e.target.value }))
                }
                className="w-full px-2 py-1 rounded bg-[#050d18] border border-cyan-400/18 focus:border-[#18d2ff] focus:outline-none text-[10px] text-slate-100 placeholder:text-slate-500 transition-colors"
              />

              <textarea
                rows={2}
                placeholder="Message"
                aria-label="Message"
                value={formState.message}
                onChange={(e) =>
                  setFormState((s) => ({ ...s, message: e.target.value }))
                }
                className="w-full flex-1 min-h-[42px] resize-none px-2 py-1 rounded bg-[#050d18] border border-cyan-400/18 focus:border-[#18d2ff] focus:outline-none text-[10px] text-slate-100 placeholder:text-slate-500 transition-colors"
              />

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-1.5 px-2.5 rounded bg-[#18d2ff] hover:bg-cyan-300 disabled:opacity-70 text-[#03070d] font-semibold text-[10.5px] flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-[0_0_20px_rgba(24,210,255,0.35)] hover:shadow-[0_0_28px_rgba(24,210,255,0.55)]"
              >
                {submitting ? 'Sending...' : 'Send Message'}
                <Mail className="w-3 h-3" />
              </button>
            </form>

            {/* Right glowing shield padlock graphic */}
            <div className="sm:col-span-3 hidden sm:flex items-center justify-center">
              <GlowingPadlockArt />
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};
