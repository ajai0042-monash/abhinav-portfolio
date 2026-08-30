import type { Metadata } from "next";
import { EnvelopeSimpleIcon, LinkedinLogoIcon, PhoneIcon } from "@phosphor-icons/react/dist/ssr";
import { PageHeader } from "@/components/page-header";
import { MagneticButton } from "@/components/magnetic-button";
import { profile } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description: "Open to internships and graduate mechanical engineering roles.",
};

const channels = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: EnvelopeSimpleIcon,
  },
  {
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s+/g, "")}`,
    icon: PhoneIcon,
  },
  {
    label: "LinkedIn",
    value: profile.linkedinLabel,
    href: profile.linkedin,
    icon: LinkedinLogoIcon,
  },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <div className="hud-corners border border-border-strong bg-bg-elevated p-8 md:p-14">
        <PageHeader eyebrow="Get in touch" title="Let's talk">
          Open to internships and graduate mechanical engineering roles. The fastest way to
          reach me is email.
        </PageHeader>

        <div className="mt-10 grid grid-cols-1 gap-[2px] bg-border sm:grid-cols-3">
          {channels.map((channel) => {
            const Icon = channel.icon;
            return (
              <MagneticButton
                key={channel.label}
                href={channel.href}
                target={channel.label === "LinkedIn" ? "_blank" : undefined}
                rel={channel.label === "LinkedIn" ? "noopener noreferrer" : undefined}
                className="flex flex-col gap-4 bg-bg-elevated p-5 transition-colors hover:bg-bg-inset"
                strength={0.15}
              >
                <span className="clip-chamfer flex h-9 w-9 items-center justify-center border border-accent text-accent-text">
                  <Icon size={17} weight="bold" />
                </span>
                <span>
                  <span className="block font-mono text-[10.5px] uppercase tracking-[0.08em] text-fg-subtle">
                    {channel.label}
                  </span>
                  <span className="mt-1 block break-words text-sm font-medium text-fg">
                    {channel.value}
                  </span>
                </span>
              </MagneticButton>
            );
          })}
        </div>
      </div>
    </div>
  );
}
