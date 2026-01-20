import React from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { clientProjects } from '../mock';

const ProjectsGrid = () => {
  return (
    <section id="projects" className="py-24 bg-gradient-to-b from-[#1A1A1A] via-[#0F0F0F] to-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Client <span className="text-[#0066CC]">Projects</span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Diverse projects showcasing versatility across different content types and platforms
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {clientProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="bg-[#1A1A1A] rounded-2xl overflow-hidden shadow-xl hover:shadow-[0_0_40px_rgba(0,102,204,0.2)] transition-all duration-300 group cursor-pointer"
            >
              {/* Video Placeholder - 9:16 ratio */}
              <div className="relative bg-gradient-to-br from-[#1F1F1F] to-[#0A0A0A] aspect-[9/16] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                
                {/* Play button */}
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className="relative z-10 w-16 h-16 bg-[#0066CC]/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(0,102,204,0.4)] group-hover:bg-[#0066CC] group-hover:shadow-[0_0_50px_rgba(0,102,204,0.6)] transition-all duration-300"
                >
                  <Play className="w-8 h-8 text-white ml-1" fill="currentColor" />
                </motion.div>

                {/* Service badge */}
                <div className="absolute bottom-4 left-4 right-4 z-10">
                  <span className="inline-block text-xs text-white bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/10">
                    {project.service}
                  </span>
                </div>
              </div>

              {/* Project Info */}
              <div className="p-6">
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#0066CC] transition-colors">
                  {project.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsGrid;