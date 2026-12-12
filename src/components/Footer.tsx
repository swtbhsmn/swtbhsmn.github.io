import { Link } from 'react-router-dom';
import { Code2, Heart, Mail, MapPin, Briefcase } from 'lucide-react';
import { profileName, socialMedia } from '../constant';

const quickLinks = [
  { name: 'About', path: '/about' },
  { name: 'Projects', path: '/projects' },
  { name: 'Skills', path: '/skills' },
  { name: 'Experience', path: '/experience' },
  { name: 'Contact', path: '/contact' },
];

const Footer = () => (
  <footer className="relative overflow-hidden bg-slate-950 text-slate-300">
    <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[70%] -translate-x-1/2 rounded-full bg-primary-700/20 blur-3xl" />
    <div className="container-wide relative py-14">
      <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link to="/" className="flex items-center gap-2">
            <Code2 className="h-7 w-7 text-primary-400" strokeWidth={2.5} />
            <span className="font-display text-lg font-bold text-white">{profileName}</span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
            Full-stack and Generative AI engineer building performant web products, dependable APIs, and useful
            AI-powered experiences.
          </p>
          <div className="mt-5 flex gap-3">
            {socialMedia.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/10 transition hover:-translate-y-0.5 hover:bg-primary-600 hover:text-white"
              >
                <social.icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display font-semibold text-white">Quick Links</h4>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm md:grid-cols-1">
            {quickLinks.map((link) => (
              <li key={link.path}>
                <Link to={link.path} className="text-slate-400 transition hover:text-white">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display font-semibold text-white">Get In Touch</h4>
          <ul className="mt-4 space-y-3 text-sm text-slate-400">
            <li>
              <a href="mailto:contact@swetabh.com" className="inline-flex items-center gap-2 hover:text-white">
                <Mail className="h-4 w-4 text-primary-400" /> contact@swetabh.com
              </a>
            </li>
            <li className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary-400" /> Bangalore, India
            </li>
            <li className="flex items-center gap-2">
              <Briefcase className="h-4 w-4 text-primary-400" /> Freelance &amp; Full-time
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-sm text-slate-500 sm:flex-row">
        <p className="flex items-center">
          Made with <Heart className="mx-1 h-4 w-4 fill-red-500 text-red-500" /> by {profileName}
        </p>
        <p>© {new Date().getFullYear()} All rights reserved</p>
      </div>
    </div>
  </footer>
);

export default Footer;
