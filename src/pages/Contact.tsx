import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, ChevronDown, MessageCircle, Send } from 'lucide-react';
import { contactInfo, socialMedia } from '../constant';
import { IconBadge, PageHero, SectionHeading, fadeUp, inView, stagger } from '../components/ui/section';

const services = [
  'Full-stack web development',
  'React and Node.js applications',
  'API development and integration',
  'Database design and optimization',
  'Code review and consulting',
  'Technical mentoring',
];

const faqs = [
  {
    question: 'What is your typical response time?',
    answer: 'I usually respond to emails within 24 hours during business days. For urgent matters, feel free to mention it in the subject line.',
  },
  {
    question: 'Do you work with international clients?',
    answer: "Yes! I work with clients from all over the world. I'm flexible with time zones and communication preferences.",
  },
  {
    question: 'What are your rates?',
    answer: "My rates vary depending on the project scope, timeline, and requirements. I'm happy to discuss pricing after understanding your specific needs.",
  },
  {
    question: 'Do you provide ongoing support?',
    answer: "Yes, I offer maintenance and support packages for projects I've worked on. We can discuss the details based on your needs.",
  },
];

const inputClass =
  'w-full rounded-xl border border-slate-200 bg-white/90 px-4 py-3 text-slate-900 placeholder:text-slate-400 transition focus:border-primary-500 focus:outline-none focus:ring-4 focus:ring-primary-500/15 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500';
const labelClass = 'mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(formData.subject);
    const body = encodeURIComponent(`Hi Swetabh,\n\n${formData.message}\n\nFrom: ${formData.name}\nEmail: ${formData.email}`);
    window.location.href = `mailto:contact@swetabh.com?subject=${subject}&body=${body}`;
  };



  return (
    <div className="overflow-hidden">
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let’s build something <span className="gradient-text">amazing together</span>
          </>
        }
        description="I'm always interested in new opportunities, collaborations, and interesting projects. Whether you have a question, want to work together, or just want to say hello, I'd love to hear from you."
      />

      <section className="section-padding pb-20">
        <div className="container-max grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-10">
          {/* Form */}
          <motion.div {...inView} variants={fadeUp} className="card p-6 hover:translate-y-0 sm:p-8">
            <div className="mb-6 flex items-center gap-4">
              <IconBadge icon={MessageCircle} />
              <div>
                <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">Send a Message</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">Opens a pre-filled draft in your email app.</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label htmlFor="name" className={labelClass}>Name *</label>
                  <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required className={inputClass} placeholder="Your name" />
                </div>
                <div>
                  <label htmlFor="email" className={labelClass}>Email *</label>
                  <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className={inputClass} placeholder="your.email@example.com" />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className={labelClass}>Subject *</label>
                <input type="text" id="subject" name="subject" value={formData.subject} onChange={handleChange} required className={inputClass} placeholder="What's this about?" />
              </div>
              <div>
                <label htmlFor="message" className={labelClass}>Message *</label>
                <textarea id="message" name="message" value={formData.message} onChange={handleChange} required rows={6} className={`${inputClass} resize-none`} placeholder="Tell me about your project or just say hello..." />
              </div>
              <button type="submit" className="btn-primary flex w-full items-center justify-center">
                <Send className="mr-2 h-5 w-5" />
                Open Email Draft
              </button>
            </form>
          </motion.div>

          {/* Info */}
          <motion.div {...inView} variants={stagger} className="space-y-5">
            {contactInfo.map((info) => (
              <motion.a
                key={info.title}
                variants={fadeUp}
                href={info.href}
                target={info.href.startsWith('http') ? '_blank' : undefined}
                rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="card group flex items-center gap-4 p-5"
              >
                <IconBadge icon={info.icon} />
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-slate-500 dark:text-slate-400">{info.title}</p>
                  <p className="truncate font-semibold text-slate-900 dark:text-white">{info.value}</p>
                </div>
                <ArrowUpRight className="h-5 w-5 text-slate-300 transition group-hover:text-primary-600 dark:text-slate-600" />
              </motion.a>
            ))}

            <motion.div variants={fadeUp} className="flex gap-3">
              {socialMedia.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="icon-tile h-12 w-12 text-slate-600 hover:text-primary-600 dark:text-slate-300 dark:hover:text-primary-300"
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-700 via-primary-800 to-indigo-950 p-6 text-white shadow-xl shadow-primary-900/20"
            >
              <div aria-hidden className="absolute -bottom-20 -right-12 h-48 w-48 rounded-full bg-sky-400/30 blur-2xl" />
              <h3 className="relative font-display text-xl font-bold">Let’s Work Together</h3>
              <p className="relative mt-2 text-sm text-primary-100/90">
                Available for freelance projects and full-time opportunities. Here’s what I can help with:
              </p>
              <ul className="relative mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {services.map((s) => (
                  <li key={s} className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 shrink-0 text-sky-300" /> {s}
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding pb-24">
        <div className="container-max max-w-3xl">
          <SectionHeading eyebrow="FAQ" title="Frequently Asked Questions" description="Quick answers to common questions about working with me." />
          <motion.div {...inView} variants={stagger} className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.details
                key={faq.question}
                variants={fadeUp}
                open={i === 0}
                className="group rounded-2xl border border-slate-100 bg-white/90 p-5 shadow-sm transition open:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display font-semibold text-slate-900 dark:text-white [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <ChevronDown className="h-5 w-5 shrink-0 text-primary-600 transition-transform group-open:rotate-180 dark:text-primary-400" />
                </summary>
                <p className="mt-3 text-slate-600 dark:text-slate-400">{faq.answer}</p>
              </motion.details>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
