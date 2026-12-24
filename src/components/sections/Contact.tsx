import { ContactLinks } from "@/components/contact/ContactLinks";
import { Section } from "./Section";
import type { Dictionary } from "@/i18n/dictionaries";

export function Contact({ t }: { t: Dictionary }) {
  return (
    <Section id="contact" heading={t.contact.heading}>
      <p className="mb-5 max-w-2xl">{t.contact.body}</p>
      <ContactLinks t={t} />
    </Section>
  );
}
