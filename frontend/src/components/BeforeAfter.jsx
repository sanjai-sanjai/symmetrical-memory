import React from 'react';
import { motion } from 'framer-motion';
import ReactCompareImage from 'react-compare-image';
import { Play } from 'lucide-react';

const BeforeAfter = () => {
  // Placeholder images representing before/after states
  const beforeImage = 'data:image/svg+xml,%3Csvg width="400" height="711" xmlns="http://www.w3.org/2000/svg"%3E%3Crect width="400" height="711" fill="%231A1A1A"/%3E%3Ctext x="50%25" y="45%25" font-size="20" fill="%23666" text-anchor="middle" font-family="Arial"%3EBEFORE%3C/text%3E%3Ctext x="50%25" y="55%25" font-size="14" fill="%23444" text-anchor="middle" font-family="Arial"%3ERaw Footage%3C/text%3E%3C/svg%3E';
  const afterImage = 'data:image/svg+xml,%3Csvg width="400" height="711" xmlns="http://www.w3.org/2000/svg"%3E%3Cdefs%3E%3ClinearGradient id="grad" x1="0%25" y1="0%25" x2="100%25" y2="100%25"%3E%3Cstop offset="0%25" style="stop-color:%230066CC;stop-opacity:0.3" /%3E%3Cstop offset="100%25" style="stop-color:%230052A3;stop-opacity:0.3" /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width="400" height="711" fill="url(%23grad)"/%3E%3Ctext x="50%25" y="45%25" font-size="20" fill="%230066CC" text-anchor="middle" font-family="Arial" font-weight="bold"%3EAFTER%3C/text%3E%3Ctext x="50%25" y="55%25" font-size="14" fill="%230066CC" text-anchor="middle" font-family="Arial"%3EPolished Edit%3C/text%3E%3C/svg%3E';

  return (
    <section className="py-24 bg-gradient-to-b from-[#0A0A0A] via-[#0F0F0F] to-[#1A1A1A]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            See The <span className="text-[#0066CC]">Transformation</span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Drag the slider to compare raw footage with the final polished edit
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-md mx-auto"
        >
          <div className="bg-[#1A1A1A] rounded-2xl p-4 shadow-2xl">
            <div className="relative rounded-xl overflow-hidden">
              <ReactCompareImage
                leftImage={beforeImage}
                rightImage={afterImage}
                sliderLineColor="#0066CC"
                sliderLineWidth={3}
                handleSize={50}
                hover={true}
                vertical={false}
              />
              
              {/* Labels */}
              <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium">
                Before
              </div>
              <div className="absolute top-4 right-4 bg-[#0066CC]/80 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium">
                After
              </div>

              {/* Play button overlay */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <Play className="w-8 h-8 text-white/80" fill="currentColor" />
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 text-center">
              <div className="bg-[#0F0F0F] rounded-lg p-4">
                <p className="text-white/40 text-xs mb-1">Before</p>
                <p className="text-white text-sm">Unstructured raw footage with no flow</p>
              </div>
              <div className="bg-[#0066CC]/10 border border-[#0066CC]/20 rounded-lg p-4">
                <p className="text-[#0066CC] text-xs mb-1">After</p>
                <p className="text-white text-sm">Compelling story with perfect pacing</p>
              </div>
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-center text-white/50 text-sm mt-8"
          >
            Actual video comparison will be added here
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default BeforeAfter;