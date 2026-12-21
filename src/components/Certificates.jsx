import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { useLanguage, getLocalized } from '../context/LanguageContext';
import { useModalBehavior } from '../hooks/useModalBehavior';

export default function Certificates() {
  const { language, t } = useLanguage();
  const { certificates } = portfolioData;
  const [visibleCount, setVisibleCount] = useState(() =>
    typeof window !== 'undefined' && window.innerWidth < 1024 ? 4 : 3
  );
  const [selectedCert, setSelectedCert] = useState(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    setIsFullscreen(false);
  }, [selectedCert?.id]);

  const closeModal = useCallback(() => {
    setIsFullscreen(false);
    setSelectedCert(null);
  }, []);

  const handleEscapeOrClose = useCallback(() => {
    if (isFullscreen) {
      setIsFullscreen(false);
    } else {
      setSelectedCert(null);
    }
  }, [isFullscreen]);

  useModalBehavior(Boolean(selectedCert), handleEscapeOrClose);

  const handleShowMore = () => {
    const step = typeof window !== 'undefined' && window.innerWidth < 1024 ? 4 : 3;
    setVisibleCount((prev) => prev + step);
  };

  const handleImageKeyDown = (event, cert) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setSelectedCert(cert);
    }
  };

  return (
    <section
      id="certificates"
      className="relative py-20 md:py-28 bg-transparent bg-dot-grid overflow-hidden print:block print:py-5 print:h-auto print:overflow-visible"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        <div className="text-center mb-12 print:mb-6">
          <h2 className="text-[2.5rem] sm:text-[3.5rem] md:text-[4rem] font-black text-black leading-[1.05] tracking-tight italic">
            {t('txt_certificates')}
          </h2>
          <p className="text-gray-500 text-sm mt-4 print:mt-1 print:text-xs max-w-2xl mx-auto">
            {t('txt_certificates_subtitle')}
          </p>
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 lg:gap-8 print:grid-cols-3 print:gap-4 print:mb-4">
          {certificates?.map((cert, idx) => {
            const isHidden = idx >= visibleCount;
            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`group bg-white rounded-xl sm:rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 print:break-inside-avoid print:!opacity-100 print:!transform-none print:border-gray-200 print:shadow-none ${
                  isHidden ? 'hidden print:flex print:flex-col' : 'flex flex-col'
                }`}
              >
                {/* Certificate Image */}
                <div
                  role="button"
                  tabIndex={isHidden ? -1 : 0}
                  aria-label={`${t('btn_view_document')}: ${cert.title}`}
                  onClick={() => setSelectedCert(cert)}
                  onKeyDown={(e) => handleImageKeyDown(e, cert)}
                  className="aspect-[4/3] bg-gray-200 overflow-hidden relative border-b border-gray-100 shrink-0 cursor-pointer"
                >
                  <img
                    src={cert.image}
                    alt={cert.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center print:hidden">
                    <span className="px-3 py-1.5 sm:px-5 sm:py-2.5 bg-white text-black font-semibold text-xs sm:text-sm rounded-full scale-90 group-hover:scale-100 transition-all duration-300 shadow-xl">
                      {t('btn_view_document')}
                    </span>
                  </div>
                </div>

                {/* Certificate Details */}
                <div className="p-3 sm:p-5 md:p-6 flex-1 flex flex-col justify-between print:p-3">
                  <div>
                    <h3 className="font-bold text-black text-xs sm:text-base md:text-lg mb-1 sm:mb-2 leading-tight line-clamp-2 print:text-sm print:mb-1">
                      {cert.title}
                    </h3>
                    {cert.description && (
                      <p className="text-[11px] sm:text-sm text-gray-600 leading-snug sm:leading-relaxed line-clamp-2 sm:line-clamp-3 print:text-[10px] print:leading-tight">
                        {getLocalized(cert.description, language)}
                      </p>
                    )}
                  </div>
                  <div className="mt-3 sm:mt-5 border-t border-gray-100 pt-2.5 sm:pt-4 print:mt-2 print:pt-2 space-y-2.5 sm:space-y-3">
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="text-[11px] sm:text-sm font-semibold text-gray-800 line-clamp-1 print:text-[10px]">
                        {cert.issuer}
                      </span>
                      <span className="text-[10px] sm:text-xs font-bold text-gray-600 bg-gray-100 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full shrink-0 print:px-2 print:py-0 print:text-[9px]">
                        {cert.year}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className="w-full py-1.5 sm:py-2 rounded-lg sm:rounded-xl border border-gray-200 text-[11px] sm:text-xs font-semibold text-gray-700 hover:bg-black hover:text-white hover:border-black transition-colors print:hidden"
                    >
                      {t('btn_cert_detail')}
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Load More Button */}
        {certificates && visibleCount < certificates.length && (
          <div className="mt-14 flex justify-center print:hidden">
            <button
              type="button"
              onClick={handleShowMore}
              className="px-8 py-3.5 bg-black text-white rounded-full font-bold text-[15px] hover:bg-gray-800 transition-colors shadow-lg hover:shadow-xl active:scale-95"
            >
              {t('btn_show_more_certs')}
            </button>
          </div>
        )}
      </div>

      {/* Certificate Detail Modal */}
      <AnimatePresence>
        {selectedCert && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
              className="fixed inset-0 bg-black/75 backdrop-blur-sm cursor-pointer"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="cert-modal-title"
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative w-full max-w-2xl bg-white rounded-2xl overflow-hidden shadow-2xl z-10 max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close certificate details"
                className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-white/90 hover:bg-white flex items-center justify-center text-gray-700 hover:text-black shadow-sm transition-colors"
              >
                <X size={16} />
              </button>

              <div className="relative bg-gray-950/5 border-b border-gray-100 flex items-center justify-center">
                <img
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  onClick={() => setIsFullscreen(true)}
                  className="w-full h-auto max-h-[55vh] object-contain cursor-zoom-in"
                />
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsFullscreen(true);
                  }}
                  aria-label="View fullscreen"
                  className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-sm text-white flex items-center justify-center shadow-md transition-colors z-10"
                >
                  <Maximize2 size={15} />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <h3 id="cert-modal-title" className="text-lg sm:text-2xl font-extrabold text-black leading-snug">
                    {selectedCert.title}
                  </h3>
                  <span className="shrink-0 px-3 py-1 rounded-full bg-gray-100 text-xs font-bold text-gray-700">
                    {selectedCert.year}
                  </span>
                </div>

                <p className="text-xs sm:text-sm font-semibold text-gray-500">{selectedCert.issuer}</p>

                {selectedCert.description && (
                  <p className="text-sm sm:text-[15px] text-gray-600 leading-relaxed pt-2 border-t border-gray-100">
                    {getLocalized(selectedCert.description, language)}
                  </p>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Fullscreen Certificate Lightbox */}
      <AnimatePresence>
        {selectedCert && isFullscreen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedCert.title} preview`}
            className="fixed inset-0 z-[110] flex items-center justify-center"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFullscreen(false)}
              className="fixed inset-0 bg-black/95 backdrop-blur-md cursor-pointer"
            />

            {/* Top bar */}
            <div className="fixed top-0 left-0 right-0 z-20 flex items-center justify-between px-4 sm:px-8 py-4 pointer-events-none">
              <span className="pointer-events-auto text-white/90 text-sm font-semibold truncate max-w-[75vw]">
                {selectedCert.title}
              </span>

              <button
                type="button"
                onClick={() => setIsFullscreen(false)}
                aria-label="Close fullscreen preview"
                className="pointer-events-auto w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Image stage */}
            <div className="relative z-10 flex items-center justify-center w-full h-full px-4 sm:px-12 py-16 pointer-events-none">
              <motion.img
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.2 }}
                src={selectedCert.image}
                alt={`${selectedCert.title} fullscreen preview`}
                onClick={(e) => e.stopPropagation()}
                className="pointer-events-auto max-h-[84vh] max-w-[92vw] w-auto h-auto object-contain rounded-lg shadow-2xl select-none"
              />
            </div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
