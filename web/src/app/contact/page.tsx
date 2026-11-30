import type { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { Container, Eyebrow, Reveal } from "@/components/ui";
import { officeLines, officeMapUrl, SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Contact", description: `Start a project with ${SITE.name}. We reply within one working day.`, alternates: { canonical: "/contact/" } };

export default function ContactPage() {
  const channels = [
    { icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
    { icon: Phone, label: "Phone", value: SITE.phone, href: SITE.phoneHref },
    { icon: MessageCircle, label: "WhatsApp", value: "Chat with us", href: SITE.whatsapp },
  ];
  return (
    <section className="relative overflow-hidden pb-24 pt-14 sm:pt-20">
      <div aria-hidden className="grid-bg mask-fade-b pointer-events-none absolute inset-x-0 top-0 h-[520px]" />
      <Container className="relative grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <Reveal><Eyebrow>Contact</Eyebrow></Reveal>
          <Reveal delay={0.05}><h1 className="mt-5 text-[40px] font-extrabold leading-[1.04] tracking-[-0.035em] text-ink sm:text-[56px]">Let&apos;s find your <span className="text-red">true north.</span></h1></Reveal>
          <Reveal delay={0.1}><p className="mt-6 text-[18px] leading-relaxed text-ink-2">Tell us what you are building or fixing. We read every message and reply within one working day.</p></Reveal>
          <ul className="mt-10 grid gap-3">
            {channels.map((c, n) => {
              const Icon = c.icon;
              const inner = (
                <>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-red-soft text-red"><Icon size={19} aria-hidden /></span>
                  <span><span className="block text-[12.5px] font-bold uppercase tracking-[0.14em] text-ink-3">{c.label}</span><span className="block text-[16px] font-semibold text-ink">{c.value}</span></span>
                </>
              );
              return (
                <Reveal as="li" key={c.label} delay={0.12 + 0.04 * n}>
                  {c.href ? <a href={c.href} className="flex items-center gap-4 rounded-2xl bg-card p-4 ring-1 ring-line transition-all hover:ring-red/40">{inner}</a> : <div className="flex items-center gap-4 rounded-2xl bg-card p-4 ring-1 ring-line">{inner}</div>}
                </Reveal>
              );
            })}
          </ul>
          <Reveal delay={0.28}><h2 className="mt-10 text-[12.5px] font-bold uppercase tracking-[0.14em] text-ink-3">Our Offices</h2></Reveal>
          <ul className="mt-3 grid gap-3">
            {SITE.offices.map((office, n) => {
              const lines = officeLines(office);
              return (
                <Reveal as="li" key={office.city} delay={0.3 + 0.04 * n}>
                  <div className="flex items-start gap-4 rounded-2xl bg-card p-4 ring-1 ring-line">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-red-soft text-red"><MapPin size={19} aria-hidden /></span>
                    <div className="min-w-0">
                      <p className="text-[16px] font-semibold text-ink">{office.city}</p>
                      {lines.length ? (
                        <>
                          <address className="mt-1 text-[14.5px] not-italic leading-relaxed text-ink-2">{lines.map((line) => <span key={line} className="block">{line}</span>)}</address>
                          <a href={officeMapUrl(office)} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-[14px] font-semibold text-red hover:underline">Get Directions <ArrowUpRight size={15} aria-hidden /></a>
                        </>
                      ) : (
                        <p className="mt-1 text-[14.5px] text-ink-2">Tamil Nadu</p>
                      )}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </ul>
        </div>
        <Reveal delay={0.1}><ContactForm /></Reveal>
      </Container>
    </section>
  );
}
