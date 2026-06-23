'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import {
  AtSign,
  BadgeCheck,
  BriefcaseBusiness,
  Check,
  CirclePlay,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { contactSchema, type ContactFormValues } from '@/lib/contact-schema';
import { Button } from '@/components/ui/Button';
import { SectionLabel } from '@/components/ui/SectionLabel';
import { cn } from '@/lib/utils';

const contacts = [
  {
    icon: Mail,
    label: 'Email',
    value: 'Development@madworldd.com',
    href: 'mailto:Development@madworldd.com',
  },
  { icon: Phone, label: 'Phone', value: '+91 84293 96923', href: 'tel:+918429396923' },
  { icon: MapPin, label: 'Location', value: 'India' },
];
const socials = [
  { label: 'Instagram', icon: AtSign },
  { label: 'LinkedIn', icon: BriefcaseBusiness },
  { label: 'YouTube', icon: CirclePlay },
  { label: 'X / Twitter', icon: BadgeCheck },
];

export function Contact() {
  const [sent, setSent] = useState(false);
  const [formError, setFormError] = useState('');
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormValues>({ resolver: zodResolver(contactSchema) });
  const submit = async (values: ContactFormValues) => {
    setFormError('');
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY,
          name: values.name,
          email: values.email,
          phone: values.phone ?? '',
          message: values.message,
          subject: `New Inquiry from ${values.name} - Maddworld Website`,
        }),
      });
      const data = await response.json();
      if (!data.success) throw new Error('Web3Forms error');
      setSent(true);
      reset();
    } catch {
      setFormError(
        'Something went wrong. Please email us directly at Development@madworldd.com',
      );
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-border py-16 md:py-24"
    >
      <div className="container-page">
        <SectionLabel>Get In Touch</SectionLabel>
        <h2 className="mt-5 whitespace-pre-line font-display text-4xl font-extrabold leading-[0.92] tracking-[-0.065em] sm:text-5xl">
          Let&apos;s Create{`\n`}Something Great.
        </h2>
        <p className="mt-6 text-text-secondary">
          Tell us about your project and we&apos;ll get back to you within 24 hours.
        </p>
        <div className="mt-14 grid gap-14 lg:grid-cols-2 lg:gap-24">
          <div>
            <h3 className="font-display text-xl font-bold">Find Us</h3>
            <div className="mt-8 space-y-6">
              {contacts.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex gap-4">
                  <Icon className="mt-1 shrink-0" size={20} strokeWidth={1.6} />
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-text-secondary">
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        className="mt-1 block font-display font-medium transition hover:text-text-secondary"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="mt-1 font-display font-medium">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="my-10 border-t border-border" />
            <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-text-secondary">
              Follow our work
            </p>
            <div className="mt-4 flex gap-3">
              {socials.map(({ label, icon: Icon }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={`Maddworld on ${label}`}
                  className="grid h-11 w-11 place-items-center rounded-xl border border-border transition hover:bg-accent hover:text-bg-primary"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
            <div className="mt-10 flex items-center gap-3">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
              <p className="text-sm text-text-secondary">
                Currently accepting new projects
              </p>
            </div>
          </div>
          <div>
            {sent ? (
              <Success onReset={() => setSent(false)} />
            ) : (
              <form noValidate onSubmit={handleSubmit(submit)}>
                <Field label="Your Name *" error={errors.name?.message}>
                  <input
                    {...register('name')}
                    autoComplete="name"
                    placeholder="Your name"
                  />
                </Field>
                <Field label="Email Address *" error={errors.email?.message}>
                  <input
                    {...register('email')}
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                  />
                </Field>
                <Field label="Phone Number (optional)" error={errors.phone?.message}>
                  <input
                    {...register('phone')}
                    type="tel"
                    autoComplete="tel"
                    placeholder="+91 00000 00000"
                  />
                </Field>
                <Field
                  label="Tell us about your project *"
                  error={errors.message?.message}
                >
                  <textarea
                    {...register('message')}
                    rows={5}
                    placeholder="What are we making together?"
                  />
                </Field>
                {formError && (
                  <p className="mt-5 rounded-lg border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-500">
                    {formError}
                  </p>
                )}
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-8 w-full py-4"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 animate-spin" size={17} />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message <Send className="ml-2" size={16} />
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="mb-7 block">
      <span className="font-mono text-[10px] uppercase tracking-[0.13em] text-text-secondary">
        {label}
      </span>
      <span className={cn('input-line mt-3 block', error && 'has-error')}>
        {children}
      </span>
      {error && <span className="mt-2 block text-xs text-red-500">{error}</span>}
    </label>
  );
}
function Success({ onReset }: { onReset: () => void }) {
  return (
    <div className="grid min-h-[360px] place-items-center rounded-2xl border border-border bg-bg-secondary p-8 text-center">
      <div>
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-accent text-bg-primary">
          <Check size={24} />
        </span>
        <h3 className="mt-6 font-display text-2xl font-bold tracking-[-0.04em]">
          Message received.
        </h3>
        <p className="mx-auto mt-3 max-w-sm leading-relaxed text-text-secondary">
          We&apos;ve received your message! Expect to hear from us within 24 hours.
        </p>
        <Button variant="secondary" onClick={onReset} className="mt-7">
          Send Another
        </Button>
      </div>
    </div>
  );
}
