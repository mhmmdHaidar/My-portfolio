import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { useLanguage, getLocalized } from '../context/LanguageContext';
import { useModalBehavior } from '../hooks/useModalBehavior';

export default function ProjectModal({ project, onClose }) {
  const { language, t } = useLanguage();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const images = project?.images?.length ? project.images : [project?.thumbnail].filter(Boolean);

  useEffect(() => {
    setCurrentIndex(0);
    setIsFullscreen(false);
  }, [project?.id]);

  const handleEscapeOrClose = useCallback(() => {
    if (isFullscreen) {
      setIsFullscreen(false);
    } else {
      onClose();
    }
  }, [isFullscreen, onClose]);

  useModalBehavior(Boolean(project), handleEscapeOrClose);

  const nextSlide = useCallback(
    (e) => {
      e?.stopPropagation();
      setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    },
    [images.length]
  );

  const prevSlide = useCallback(
    (e) => {
      e?.stopPropagation();
      setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
    },
    [images.length]
  );

  useEffect(() => {
    if (!project || images.length <= 1) return undefined;
    const handleArrows = (event) => {
      if (event.key === 'ArrowRight') nextSlide();
      if (event.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleArrows);
    return () => window.removeEventListener('keydown', handleArrows);
  }, [project, images.length, nextSlide, prevSlide]);

  if (!project) return null;

  const featuresList = Array.isArray(project.features)
    ? project.features
    : project.features?.[language] || project.features?.en || [];

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm cursor-pointer"
        />

        {/* Modal */}
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-3xl bg-white rounded-2xl overflow-hidden shadow-2xl z-10"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-white/90 hover:bg-white flex items-center justify-center text-gray-700 hover:text-black shadow-md transition-colors"
          >
            <X size={16} />
          </button>

          <div className="max-h-[80vh] overflow-y-auto">
            {/* Image Slider */}
            <div className="relative aspect-[16/9] bg-gray-100 group">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentIndex}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  src={images[currentIndex]}
                  alt={`${project.title} preview ${currentIndex + 1}`}
                  onClick={() => setIsFullscreen(true)}
                  className="w-full h-full object-cover cursor-zoom-in"
                />
              </AnimatePresence>

              {/* Slide Counter Pill */}
              {images.length > 1 && (
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-sm text-white text-xs font-semibold z-10 pointer-events-none">
                  {currentIndex + 1} / {images.length}
                </div>
              )}

              {/* Fullscreen Expand Button */}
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

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/90 hover:bg-white backdrop-blur flex items-center justify-center shadow-md transition-all text-black z-10"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/90 hover:bg-white backdrop-blur flex items-center justify-center shadow-md transition-all text-black z-10"
                  >
                    <ChevronRight size={20} />
                  </button>

                  {images.length <= 8 && (
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                      {images.map((_, idx) => (
                        <button
                          key={idx}
                          type="button"
                          aria-label={`Slide ${idx + 1}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            setCurrentIndex(idx);
                          }}
                          className={`h-2 rounded-full transition-all shadow-sm ${
                            currentIndex === idx ? 'bg-white w-5' : 'bg-white/60 hover:bg-white/90 w-2'
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Content */}
            <div className="p-8 space-y-6">
              <div className="flex items-start justify-between gap-4">
                <h3 id="project-modal-title" className="text-2xl font-extrabold text-black">
                  {project.title}
                </h3>
                <span className="shrink-0 px-3 py-1 rounded-full border border-gray-300 text-xs font-semibold text-gray-600">
                  {getLocalized(project.category, language)}
                </span>
              </div>

              <p className="text-[15px] text-gray-600 leading-relaxed">
                {getLocalized(project.fullDesc || project.shortDesc, language)}
              </p>

              {featuresList.length > 0 && (
                <div>
                  <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">
                    {t('txt_key_features')}
                  </h4>
                  <ul className="space-y-2">
                    {featuresList.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-gray-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-black mt-1.5 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-3">
                  {t('txt_tech_stack')}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 rounded-full bg-gray-100 text-xs font-medium text-gray-700 border border-gray-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                {project.githubUrl && project.githubUrl !== '#' && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-full border border-gray-300 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    {t('txt_source_code')}
                  </a>
                )}
                {project.liveUrl && project.liveUrl !== '#' && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 rounded-full bg-black text-white text-sm font-semibold hover:bg-gray-800 transition-colors"
                  >
                    {t('txt_live_demo')} →
                  </a>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {isFullscreen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} gallery`}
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
              <div className="flex items-center gap-3 pointer-events-auto">
                <span className="text-white/90 text-sm font-semibold truncate max-w-[60vw]">
                  {project.title}
                </span>
                {images.length > 1 && (
                  <span className="px-2.5 py-0.5 rounded-full bg-white/15 text-white text-xs font-semibold">
                    {currentIndex + 1} / {images.length}
                  </span>
                )}
              </div>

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
            <div className="relative z-10 flex items-center justify-center w-full h-full px-12 sm:px-20 py-16 pointer-events-none">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentIndex}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.2 }}
                  src={images[currentIndex]}
                  alt={`${project.title} fullscreen preview ${currentIndex + 1}`}
                  onClick={(e) => e.stopPropagation()}
                  className="pointer-events-auto max-h-[84vh] max-w-[92vw] w-auto h-auto object-contain rounded-lg shadow-2xl select-none"
                />
              </AnimatePresence>
            </div>

            {/* Left / Right Controls */}
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous image"
                  className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/15 hover:bg-white/30 text-white backdrop-blur-sm flex items-center justify-center shadow-lg transition-colors"
                >
                  <ChevronLeft size={24} />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next image"
                  className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/15 hover:bg-white/30 text-white backdrop-blur-sm flex items-center justify-center shadow-lg transition-colors"
                >
                  <ChevronRight size={24} />
                </button>
              </>
            )}
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
