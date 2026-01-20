import React from 'react';
import { Phone, Mail, Linkedin, Instagram } from 'lucide-react';
import { contactInfo } from '../mock';

const Footer = () => {
  return (
    <footer className="bg-[#0A0A0A] border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo and tagline */}
          <div className="text-center md:text-left">
            <img
              src="/editverse-logo.jpg"
              alt="EDITVERSE"
              className="h-10 w-auto object-contain mx-auto md:mx-0 mb-3"
            />
            <p className="text-white/50 text-sm max-w-xs">
              Transforming raw footage into compelling stories
            </p>
          </div>

          {/* Contact links */}
          <div className="flex items-center gap-6">
            <a
              href={`tel:${contactInfo.phone}`}
              className="text-white/50 hover:text-[#0066CC] transition-colors"
              aria-label="Call us"
            >
              <Phone className="w-5 h-5" />
            </a>
            <a
              href={`mailto:${contactInfo.email}`}
              className="text-white/50 hover:text-[#0066CC] transition-colors"
              aria-label="Email us"
            >
              <Mail className="w-5 h-5" />
            </a>
            <a
              href={contactInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/50 hover:text-[#0066CC] transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href={contactInfo.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/50 hover:text-[#0066CC] transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-white/5 text-center">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} EDITVERSE. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;