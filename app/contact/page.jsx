import ContactHero from '../src/components/contact/ContactHero';
import ContactFormSection from '../src/components/contact/ContactFormSection';
import ContactFaq from '../src/components/contact/ContactFaq';
import ContactCta from '../src/components/contact/ContactCta';

export const metadata = {
  title: 'Contact | WholCure MedHIPPA — Get in Touch',
  description: 'Contact WholCure MedHIPPA for medical billing, RCM, and healthcare IT solutions. Located in Karachi. Free consultation available.',
};

export default function ContactPage() {
  return (
    <main>
      <ContactHero />
      <ContactFormSection />
      <ContactFaq />
      <ContactCta />
    </main>
  );
}