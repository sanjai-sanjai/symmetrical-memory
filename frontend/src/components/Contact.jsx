import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, Linkedin, Instagram, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { contactInfo } from '../mock';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-[#0A0A0A] via-[#0F0F0F] to-[#1A1A1A] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-40 -right-40 w-96 h-96 bg-[#0066CC] rounded-full opacity-5 blur-[120px]"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.05, 0.08, 0.05]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-[#0066CC] rounded-full opacity-5 blur-[120px]"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.05, 0.08, 0.05]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Contact for Similar Edits
          </h2>
          <p className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
            Let's turn your raw footage into a compelling story that captivates your audience
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] rounded-3xl p-8 md:p-12 border border-white/10 shadow-2xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Phone */}
            <a
              href={`tel:${contactInfo.phone}`}
              className="flex items-center gap-4 bg-[#0F0F0F] hover:bg-[#1A1A1A] border border-white/5 hover:border-[#0066CC]/30 rounded-2xl p-6 transition-all duration-300 group min-h-[80px]"
            >
              <div className="w-12 h-12 bg-[#0066CC]/10 rounded-xl flex items-center justify-center group-hover:bg-[#0066CC]/20 group-hover:scale-110 transition-all duration-300">
                <Phone className="w-6 h-6 text-[#0066CC]" />
              </div>
              <div>
                <p className="text-white/50 text-xs mb-1">Call us</p>
                <p className="text-white font-semibold group-hover:text-[#0066CC] transition-colors">
                  {contactInfo.phone}
                </p>
              </div>
            </a>

            {/* Email */}
            <a
              href={`mailto:${contactInfo.email}`}
              className="flex items-center gap-4 bg-[#0F0F0F] hover:bg-[#1A1A1A] border border-white/5 hover:border-[#0066CC]/30 rounded-2xl p-6 transition-all duration-300 group min-h-[80px]"
            >
              <div className="w-12 h-12 bg-[#0066CC]/10 rounded-xl flex items-center justify-center group-hover:bg-[#0066CC]/20 group-hover:scale-110 transition-all duration-300">
                <Mail className="w-6 h-6 text-[#0066CC]" />
              </div>
              <div>
                <p className="text-white/50 text-xs mb-1">Email us</p>
                <p className="text-white font-semibold group-hover:text-[#0066CC] transition-colors text-sm">
                  {contactInfo.email}
                </p>
              </div>
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* LinkedIn */}
            <a
              href={contactInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-[#0F0F0F] hover:bg-[#1A1A1A] border border-white/5 hover:border-[#0066CC]/30 rounded-2xl p-6 transition-all duration-300 group min-h-[80px]"
            >
              <div className="w-12 h-12 bg-[#0066CC]/10 rounded-xl flex items-center justify-center group-hover:bg-[#0066CC]/20 group-hover:scale-110 transition-all duration-300">
                <Linkedin className="w-6 h-6 text-[#0066CC]" />
              </div>
              <div className="flex-1">
                <p className="text-white/50 text-xs mb-1">Connect on</p>
                <p className="text-white font-semibold group-hover:text-[#0066CC] transition-colors">
                  LinkedIn
                </p>
              </div>
              <ArrowRight className="w-5 h-5 text-white/30 group-hover:text-[#0066CC] group-hover:translate-x-1 transition-all" />
            </a>

            {/* Instagram */}
            <a
              href={contactInfo.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-[#0F0F0F] hover:bg-[#1A1A1A] border border-white/5 hover:border-[#0066CC]/30 rounded-2xl p-6 transition-all duration-300 group min-h-[80px]"
            >
              <div className="w-12 h-12 bg-[#0066CC]/10 rounded-xl flex items-center justify-center group-hover:bg-[#0066CC]/20 group-hover:scale-110 transition-all duration-300">
                <Instagram className="w-6 h-6 text-[#0066CC]" />
              </div>
              <div className="flex-1">
                <p className="text-white/50 text-xs mb-1">Follow us on</p>
                <p className="text-white font-semibold group-hover:text-[#0066CC] transition-colors">
                  Instagram
                </p>
              </div>
              <ArrowRight className="w-5 h-5 text-white/30 group-hover:text-[#0066CC] group-hover:translate-x-1 transition-all" />
            </a>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-8 pt-8 border-t border-white/5 text-center"
          >
            <Button
              onClick={() => window.location.href = `mailto:${contactInfo.email}`}
              className="bg-[#0066CC] hover:bg-[#0052A3] text-white px-10 py-6 text-lg rounded-full min-h-[60px] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(0,102,204,0.5)] group"
            >
              Start Your Project
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;