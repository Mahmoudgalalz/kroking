import { useState } from "react";
import { profile } from "@/data/profile";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  function copy() {
    navigator.clipboard?.writeText(profile.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  }

  return (
    <div className="grid gap-3 sm:grid-cols-[1fr_1.2fr]">
      <div className="space-y-3">
        <p className="text-xs leading-relaxed text-white/55">
          Open to senior backend / platform roles — remote across US, EU and the Gulf — plus
          contract architecture work. I answer everything that isn't a recruiter template.
        </p>
        <a
          href={profile.links.resume}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-md bg-amber-400/15 px-3 py-1.5 text-xs text-amber-200 transition-colors duration-150 hover:bg-amber-400/25"
        >
          Resume <span aria-hidden="true">↗</span>
        </a>
      </div>

      <div className="space-y-1.5 text-[11px]">
        <button
          onClick={copy}
          className="flex w-full items-center justify-between rounded-lg border border-white/[0.07] bg-white/[0.02] px-2.5 py-2 text-left transition-colors duration-150 hover:border-amber-400/25"
        >
          <span className="text-white/70">{profile.email}</span>
          <span className="text-[10px] text-amber-400/60">{copied ? "copied" : "copy"}</span>
        </button>
        {(
          [
            ["GitHub", profile.links.github],
            ["LinkedIn", profile.links.linkedin],
            ["X", profile.links.x],
          ] as const
        ).map(([label, href]) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-white/[0.02] px-2.5 py-2 transition-colors duration-150 hover:border-amber-400/25"
          >
            <span className="text-white/70">{label}</span>
            <span className="text-[10px] text-white/25">↗</span>
          </a>
        ))}
      </div>
    </div>
  );
}
