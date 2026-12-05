import { ArrowUpRight } from "lucide-react";
import { siteConfig, type SocialChannel } from "@/lib/config/features";
import { cn } from "@/lib/cn";
import { Card } from "./Card";
import { CardTitle, MetaText } from "./Typography";

export function SocialIcon({
  id,
  className = "h-5 w-5",
}: {
  id: SocialChannel["id"];
  className?: string;
}) {
  if (id === "instagram") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
        <rect
          x="2.5"
          y="2.5"
          width="19"
          height="19"
          rx="5.5"
          stroke="currentColor"
          strokeWidth="1.9"
        />
        <circle cx="12" cy="12" r="4.3" stroke="currentColor" strokeWidth="1.9" />
        <circle cx="17.6" cy="6.4" r="1.2" fill="currentColor" />
      </svg>
    );
  }

  if (id === "tiktok") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V8.94a6.33 6.33 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 10.86 4.46 6.28 6.28 0 0 0 1.82-4.46V8.7a8.26 8.26 0 0 0 4.77 1.52V6.78a4.85 4.85 0 0 1-1.01-.09Z" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.55A3.02 3.02 0 0 0 .5 6.19 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.12 2.14c1.88.55 9.38.55 9.38.55s7.5 0 9.38-.55a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.81ZM9.6 15.6V8.4l6.24 3.6-6.24 3.6Z" />
    </svg>
  );
}

export function SocialIconBar({
  channels = siteConfig.socials,
  className,
}: {
  channels?: SocialChannel[];
  className?: string;
}) {
  return (
    <div className={cn("inline-flex items-center gap-1.5", className)} aria-label="Redes sociais">
      {channels.map((channel) => (
        <a
          key={channel.id}
          href={channel.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${channel.name} — ${channel.handle}`}
          title={`${channel.name} (${channel.handle})`}
          className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 text-[var(--text-muted)] transition-[border-color,color,background-color,transform] duration-[150ms] ease-out hover:-translate-y-0.5 hover:border-[var(--accent-gold)] hover:bg-[var(--bg-surface-elevated)] hover:text-[var(--accent-gold)]"
        >
          <SocialIcon id={channel.id} className="h-[18px] w-[18px]" />
        </a>
      ))}
    </div>
  );
}

export function SocialChannelCards({
  channels = siteConfig.socials,
  className,
}: {
  channels?: SocialChannel[];
  className?: string;
}) {
  return (
    <div className={cn("grid gap-4 md:grid-cols-3", className)}>
      {channels.map((channel) => (
        <a
          key={channel.id}
          href={channel.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group block text-left no-underline"
        >
          <Card interactive padding="lg" className="flex h-full flex-col justify-between gap-5">
            <div className="flex items-start justify-between gap-4">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-[var(--radius-md)] border border-[var(--border-ornate)] bg-[var(--bg-void)] text-[var(--accent-gold)] transition-[border-color,background-color] duration-[150ms] group-hover:border-[var(--accent-gold)] group-hover:bg-[var(--accent-gold-subtle)]">
                <SocialIcon id={channel.id} className="h-5 w-5" />
              </div>
              <ArrowUpRight
                aria-hidden="true"
                className="h-5 w-5 text-[var(--text-muted)] transition-[transform,color] duration-[150ms] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-gold)]"
              />
            </div>

            <div>
              <CardTitle>{channel.name}</CardTitle>
              <MetaText tone="gold" className="mt-0.5">
                {channel.handle}
              </MetaText>
              <MetaText className="mt-2">{channel.description}</MetaText>
            </div>
          </Card>
        </a>
      ))}
    </div>
  );
}
