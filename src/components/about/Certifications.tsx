import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { certifications } from "@/content/profile";

export function Certifications() {
  return (
    <Section id="certifications">
      <Reveal>
        <div className="flex items-center gap-2.5">
          <span className="squircle squircle-md">
            <svg viewBox="0 0 24 24" fill="none" className="h-4.5 w-4.5" aria-hidden>
              <path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4v1a3 3 0 0 0 4 3M16 6h4v1a3 3 0 0 1-4 3M12 13v4M8 20h8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="text-[14px] font-semibold uppercase tracking-[.06em] text-[var(--text-secondary)]">Certifications</span>
        </div>
        <h2
          className="mt-[14px] font-bold"
          style={{ fontSize: "clamp(32px, 8.5vw, 56px)", letterSpacing: "-0.03em", lineHeight: 1.07 }}
        >
          What I&apos;m certified in.
        </h2>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="mt-9 glass overflow-hidden" style={{ borderRadius: "var(--radius-inner)" }}>
          {certifications.map((cert) => (
            <div key={cert.credentialId} className="settings-row">
              <span className="squircle squircle-sm" style={{ background: "linear-gradient(145deg,#5c5c63,#1d1d1f)" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4v1a3 3 0 0 0 4 3M16 6h4v1a3 3 0 0 1-4 3M12 13v4M8 20h8" /></svg>
              </span>
              <span className="flex-1" style={{ minWidth: 0 }}>
                <span className="block text-[13px] text-[var(--text-secondary)]">{cert.org} · {cert.date}</span>
                <span className="block text-[17px]">{cert.title}</span>
                {cert.detail && (
                  <span className="mt-1 block text-[14px] text-[var(--text-secondary)]">{cert.detail}</span>
                )}
                <span className="mt-1 block text-[13px] text-[var(--text-tertiary)]">Credential ID {cert.credentialId}</span>
              </span>
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
