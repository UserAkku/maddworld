import PageTransition from '@/components/layout/PageTransition';
import ContactHero from '@/components/sections/contact/ContactHero';
import ContactForm from '@/components/sections/contact/ContactForm';

export default function ContactPage() {
  return (
    <PageTransition>
      <div className="flex flex-col w-full bg-black min-h-screen">
        <ContactHero />
        <ContactForm />
      </div>
    </PageTransition>
  );
}
