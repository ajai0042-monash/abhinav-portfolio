import { EnvelopeSimpleIcon, LinkedinLogoIcon, PhoneIcon } from "@phosphor-icons/react/dist/ssr";
import { Reveal } from "@/components/reveal";
import { MagneticButton } from "@/components/magnetic-button";
import { profile } from "@/lib/data";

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

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-24 md:py-32">
      <div className="border border-border-strong bg-bg-elevated p-8 md:p-14">
        <Reveal className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
            [ GET IN TOUCH ]
          </p>
          <h2 className="text-balance mt-2 font-display text-4xl font-black uppercase leading-[0.92] tracking-tight text-fg md:text-6xl">
            Let&apos;s talk
          </h2>
          <p className="text-balance mt-5 text-base leading-relaxed text-fg-muted md:text-lg">
            Open to internships and graduate mechanical engineering roles. The fastest way to
            reach me is email.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-[2px] bg-border-strong sm:grid-cols-3">
          {channels.map((channel) => {
            const Icon = channel.icon;
            return (
              <MagneticButton
                key={channel.label}
                href={channel.href}
                target={channel.label === "LinkedIn" ? "_blank" : undefined}
                rel={channel.label === "LinkedIn" ? "noopener noreferrer" : undefined}
                className="flex flex-col gap-4 bg-bg-elevated p-5 transition-colors hover:bg-accent-soft"
                strength={0.15}
              >
                <span className="flex h-9 w-9 items-center justify-center border border-border-strong text-accent">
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
    </section>
  );
}
