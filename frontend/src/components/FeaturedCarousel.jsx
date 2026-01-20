import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, EffectCoverflow } from 'swiper/modules';
import { motion } from 'framer-motion';
import { Play, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { featuredProjects } from '../mock';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/effect-coverflow';

const FeaturedCarousel = () => {
  const swiperRef = useRef(null);

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="featured-work" className="py-24 bg-gradient-to-b from-[#1A1A1A] via-[#0F0F0F] to-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Featured <span className="text-[#0066CC]">Work</span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Explore our best projects showcasing storytelling, pacing, and retention optimization
          </p>
        </motion.div>

        <div className="relative">
          <Swiper
            ref={swiperRef}
            modules={[Navigation, Pagination, Autoplay, EffectCoverflow]}
            spaceBetween={30}
            slidesPerView={1}
            centeredSlides={true}
            loop={true}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true
            }}
            effect="coverflow"
            coverflowEffect={{
              rotate: 10,
              stretch: 0,
              depth: 100,
              modifier: 1,
              slideShadows: false
            }}
            speed={700}
            pagination={{
              clickable: true,
              dynamicBullets: true
            }}
            breakpoints={{
              640: {
                slidesPerView: 1.5,
                spaceBetween: 20
              },
              1024: {
                slidesPerView: 2,
                spaceBetween: 30
              },
              1280: {
                slidesPerView: 2.5,
                spaceBetween: 40
              }
            }}
            className="featured-swiper pb-16"
          >
            {featuredProjects.map((project) => (
              <SwiperSlide key={project.id}>
                {project.isCTA ? (
                  <div className="bg-gradient-to-br from-[#0066CC] to-[#0052A3] rounded-2xl overflow-hidden shadow-2xl h-[600px] flex items-center justify-center p-8">
                    <div className="text-center">
                      <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        {project.title}
                      </h3>
                      <p className="text-lg text-white/90 mb-8">
                        {project.description}
                      </p>
                      <Button
                        onClick={scrollToContact}
                        className="bg-white text-[#0066CC] hover:bg-white/90 px-8 py-6 text-lg rounded-full transition-all duration-300 hover:scale-105 group"
                      >
                        Get in Touch
                        <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="bg-[#1A1A1A] rounded-2xl overflow-hidden shadow-2xl hover:shadow-[0_0_40px_rgba(0,102,204,0.3)] transition-all duration-300 group">
                    {/* Video Placeholder - 9:16 ratio */}
                    <div className="relative bg-gradient-to-br from-[#1F1F1F] to-[#0A0A0A] aspect-[9/16] flex items-center justify-center">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className="relative z-10 w-20 h-20 bg-[#0066CC] rounded-full flex items-center justify-center cursor-pointer shadow-[0_0_30px_rgba(0,102,204,0.6)] group-hover:shadow-[0_0_50px_rgba(0,102,204,0.8)] transition-all duration-300"
                      >
                        <Play className="w-10 h-10 text-white ml-1" fill="currentColor" />
                      </motion.div>
                      <div className="absolute bottom-6 left-6 right-6 z-10">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs text-white/60 bg-black/40 backdrop-blur-sm px-3 py-1 rounded-full">
                            {project.duration}
                          </span>
                          <span className="text-xs text-white/60 bg-black/40 backdrop-blur-sm px-3 py-1 rounded-full">
                            {project.category}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Project Info */}
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#0066CC] transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-white/60 text-sm mb-4">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag, index) => (
                          <span
                            key={index}
                            className="text-xs bg-[#0066CC]/10 text-[#0066CC] px-3 py-1 rounded-full border border-[#0066CC]/20"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation Buttons */}
          <button
            onClick={() => swiperRef.current?.swiper.slidePrev()}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/10 backdrop-blur-sm hover:bg-[#0066CC] text-white rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={() => swiperRef.current?.swiper.slideNext()}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/10 backdrop-blur-sm hover:bg-[#0066CC] text-white rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>

      <style jsx global>{`
        .featured-swiper .swiper-pagination-bullet {
          background: #fff;
          opacity: 0.3;
          width: 10px;
          height: 10px;
        }
        .featured-swiper .swiper-pagination-bullet-active {
          background: #0066CC;
          opacity: 1;
          width: 30px;
          border-radius: 5px;
        }
      `}</style>
    </section>
  );
};

export default FeaturedCarousel;