import React from 'react';
import { motion } from 'framer-motion';
import { tools } from '../mock';

const Tools = () => {
  return (
    <section id="tools" className="py-24 bg-gradient-to-b from-[#1A1A1A] via-[#0F0F0F] to-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Professional <span className="text-[#0066CC]">Tools</span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Industry-standard software for exceptional results
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {tools.map((tool, index) => (
            <motion.div
              key={tool.id}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
              className="bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] rounded-2xl p-6 border border-white/5 hover:border-[#0066CC]/30 transition-all duration-300 group text-center"
            >
              <div className="w-16 h-16 mx-auto bg-[#0066CC]/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#0066CC]/20 group-hover:scale-110 transition-all duration-300">
                <div className="text-2xl font-bold text-[#0066CC]">
                  {tool.name.substring(0, 2)}
                </div>
              </div>
              <h3 className="text-sm font-semibold text-white mb-1 group-hover:text-[#0066CC] transition-colors">
                {tool.name}
              </h3>
              <p className="text-xs text-white/40">
                {tool.category}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center"
        >
          <p className="text-white/50 text-sm">
            Always learning and adapting to the latest editing technologies
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Tools;