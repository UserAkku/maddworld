'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { CONTACT } from '@/lib/constants';
import { useCursorStore } from '@/store/useCursorStore';
import { cn } from '@/lib/utils';
import { Mail, ArrowRight, ArrowUpRight } from 'lucide-react';

type FormData = {
  name: string;
  email: string;
  company?: string;
  serviceInterest: string;
  projectBrief: string;
  budgetRange?: string;
};

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { setCursorType } = useCursorStore();

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    // Simulate API call
    console.log('Form data:', data);
    // TODO: Connect to Resend API at /api/contact
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const inputClasses = "w-full bg-transparent border-none outline-none text-white font-body text-lg py-2 placeholder-[#333] transition-colors focus:border-white";
  const labelClasses = "block font-body text-[10px] tracking-[0.3em] text-g3 uppercase mb-2";
  const errorClasses = "font-body text-xs text-red-400 mt-2 absolute -bottom-5 left-0";

  return (
    <section className="w-full bg-black py-16 md:py-24 border-t border-g1">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-[60%_40%] gap-16 lg:gap-24">
        
        {/* LEFT: FORM */}
        <div className="flex flex-col">
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-10">
            
            {/* Name */}
            <div className="relative border-b border-g1 focus-within:border-white transition-colors">
              <label className={labelClasses}>Name*</label>
              <input 
                {...register("name", { required: "Name is required" })}
                type="text" 
                placeholder="Your name" 
                className={inputClasses}
              />
              {errors.name && <span className={errorClasses}>{errors.name.message}</span>}
            </div>

            {/* Email */}
            <div className="relative border-b border-g1 focus-within:border-white transition-colors">
              <label className={labelClasses}>Email*</label>
              <input 
                {...register("email", { 
                  required: "Email is required",
                  pattern: { value: /^\S+@\S+$/i, message: "Invalid email address" }
                })}
                type="email" 
                placeholder="your@email.com" 
                className={inputClasses}
              />
              {errors.email && <span className={errorClasses}>{errors.email.message}</span>}
            </div>

            {/* Company */}
            <div className="relative border-b border-g1 focus-within:border-white transition-colors">
              <label className={labelClasses}>Company/Brand</label>
              <input 
                {...register("company")}
                type="text" 
                placeholder="Company name (optional)" 
                className={inputClasses}
              />
            </div>

            {/* Service Interest */}
            <div className="relative border-b border-g1 focus-within:border-white transition-colors">
              <label className={labelClasses}>Service Interest*</label>
              <select 
                {...register("serviceInterest", { required: "Please select a service" })}
                className={cn(inputClasses, "appearance-none bg-black cursor-pointer")}
                defaultValue=""
              >
                <option value="" disabled className="text-[#333]">Select a service</option>
                <option value="marketing">Marketing Services</option>
                <option value="development">Development Services</option>
                <option value="both">Both</option>
              </select>
              {errors.serviceInterest && <span className={errorClasses}>{errors.serviceInterest.message}</span>}
              <div className="absolute right-0 top-8 pointer-events-none text-white">↓</div>
            </div>

            {/* Project Brief */}
            <div className="relative border-b border-g1 focus-within:border-white transition-colors">
              <label className={labelClasses}>Project Brief*</label>
              <textarea 
                {...register("projectBrief", { required: "Project brief is required" })}
                rows={4} 
                placeholder="Tell us about your project..." 
                className={cn(inputClasses, "resize-y min-h-[100px]")}
              />
              {errors.projectBrief && <span className={errorClasses}>{errors.projectBrief.message}</span>}
            </div>

            {/* Budget */}
            <div className="relative border-b border-g1 focus-within:border-white transition-colors">
              <label className={labelClasses}>Budget Range</label>
              <select 
                {...register("budgetRange")}
                className={cn(inputClasses, "appearance-none bg-black cursor-pointer")}
                defaultValue=""
              >
                <option value="" disabled className="text-[#333]">Select a range</option>
                <option value="under-1l">Under ₹1 Lakh</option>
                <option value="1l-5l">₹1L – ₹5L</option>
                <option value="5l-10l">₹5L – ₹10L</option>
                <option value="10l-plus">₹10L+</option>
                <option value="discuss">Let&apos;s discuss</option>
              </select>
              <div className="absolute right-0 top-8 pointer-events-none text-white">↓</div>
            </div>

            {/* Submit Button */}
            <div className="mt-8">
              <AnimatePresence mode="wait">
                {isSuccess ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full h-14 bg-white text-black flex items-center justify-center font-body font-bold text-sm tracking-widest uppercase"
                  >
                    ✓ SIGNAL SENT. WE&apos;LL BE IN TOUCH WITHIN 24 HOURS.
                  </motion.div>
                ) : (
                  <motion.button
                    key="submit"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-14 bg-white text-black font-body font-bold text-sm tracking-widest uppercase relative overflow-hidden group"
                    onMouseEnter={() => setCursorType('hover')}
                    onMouseLeave={() => setCursorType('default')}
                  >
                    <span className={cn(
                      "absolute inset-0 flex items-center justify-center transition-transform duration-300",
                      isSubmitting ? "-translate-y-full" : "group-hover:-translate-y-full"
                    )}>
                      SEND THE SIGNAL
                    </span>
                    <span className={cn(
                      "absolute inset-0 flex items-center justify-center translate-y-full transition-transform duration-300 gap-2",
                      isSubmitting ? "translate-y-0" : "group-hover:translate-y-0"
                    )}>
                      {isSubmitting ? (
                        <span className="flex items-center gap-1">
                          <span className="w-1.5 h-1.5 bg-black rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                          <span className="w-1.5 h-1.5 bg-black rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                          <span className="w-1.5 h-1.5 bg-black rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                        </span>
                      ) : (
                        <>WE&apos;LL FIND YOU <ArrowRight size={16} /></>
                      )}
                    </span>
                  </motion.button>
                )}
              </AnimatePresence>
            </div>

          </form>
        </div>

        {/* RIGHT: CONTACT INFO */}
        <div className="flex flex-col relative">
          <div className="sticky top-32 flex flex-col">
            <h3 className="font-heading text-xl md:text-2xl text-white mb-8">
              REACH US DIRECTLY
            </h3>

            {/* Email */}
            <a 
              href={`mailto:${CONTACT.email}`}
              className="flex items-center gap-4 text-g4 hover:text-white transition-colors group mb-6"
              onMouseEnter={() => setCursorType('hover')}
              onMouseLeave={() => setCursorType('default')}
            >
              <Mail size={20} className="shrink-0" />
              <span className="font-body text-base md:text-lg border-b border-transparent group-hover:border-white transition-colors pb-1">
                {CONTACT.email}
              </span>
            </a>

            {/* WhatsApp */}
            <a 
              href={CONTACT.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 text-g4 hover:text-white transition-colors group"
              onMouseEnter={() => setCursorType('hover')}
              onMouseLeave={() => setCursorType('default')}
            >
              <ArrowUpRight size={20} className="shrink-0" />
              <span className="font-body text-base md:text-lg border-b border-transparent group-hover:border-white transition-colors pb-1">
                Chat on WhatsApp
              </span>
            </a>

            <div className="w-full h-[1px] bg-g1 my-8" />

            <div className="font-body text-[10px] tracking-[0.3em] text-g3 uppercase mb-6">
              FOLLOW US
            </div>

            <div className="flex flex-col gap-4">
              <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-g4 hover:text-white transition-colors" onMouseEnter={() => setCursorType('hover')} onMouseLeave={() => setCursorType('default')}>
                <span className="font-body text-sm uppercase tracking-widest">Instagram</span>
              </a>
              <a href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-g4 hover:text-white transition-colors" onMouseEnter={() => setCursorType('hover')} onMouseLeave={() => setCursorType('default')}>
                <span className="font-body text-sm uppercase tracking-widest">LinkedIn</span>
              </a>
              <a href={CONTACT.twitter} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-g4 hover:text-white transition-colors" onMouseEnter={() => setCursorType('hover')} onMouseLeave={() => setCursorType('default')}>
                <span className="font-body text-sm uppercase tracking-widest">Twitter</span>
              </a>
            </div>

            <div className="w-full h-[1px] bg-g1 my-8" />

            <p className="font-body text-g3 text-sm md:text-base leading-relaxed">
              BASED IN INDIA.<br />
              BUILT FOR THE WORLD.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
