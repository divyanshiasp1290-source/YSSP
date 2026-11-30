import React, { useRef, useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * HorizontalSwipeCarousel
 * Mobile-optimised horizontal swipe carousel with peek of the next card,
 * smooth snap alignment, drag/swipe gestures, and accessible navigation arrows.
 */
export default function HorizontalSwipeCarousel({
  items = [],
  renderItem,
  cardWidthClass = 'w-[84vw] sm:w-[360px] md:w-[380px]',
  title,
  subtitle
}) {
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(items.length > 1);
  const [activeIndex, setActiveIndex] = useState(0);

  const checkScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);

    const children = Array.from(el.children);
    if (children.length === 0) return;

    let closestIndex = 0;
    let minDist = Infinity;
    children.forEach((child, idx) => {
      const dist = Math.abs(child.offsetLeft - scrollLeft);
      if (dist < minDist) {
        minDist = dist;
        closestIndex = idx;
      }
    });
    setActiveIndex(closestIndex);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll, { passive: true });
    checkScroll();
    return () => {
      el.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, [items.length, checkScroll]);

  const scrollToIndex = (index) => {
    const el = scrollRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(items.length - 1, index));
    const target = el.children[clamped];
    if (target) {
      el.scrollTo({ left: target.offsetLeft, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative w-full">
      {/* Top Controls if title/subtitle provided */}
      {(title || subtitle) && (
        <div className="flex items-end justify-between gap-3 mb-5 px-0.5">
          <div>
            {subtitle && (
              <p className="text-xs font-bold uppercase tracking-widest text-[#8E620F] mb-1">
                {subtitle}
              </p>
            )}
            {title && (
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#183D32] tracking-tight leading-tight">
                {title}
              </h2>
            )}
          </div>

          {/* Prev / Next Arrow Controls */}
          {items.length > 1 && (
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => scrollToIndex(activeIndex - 1)}
                disabled={!canScrollLeft}
                className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D32] ${
                  canScrollLeft
                    ? 'border-[#183D32] bg-[#183D32] text-white hover:bg-[#102B23] cursor-pointer shadow-xs'
                    : 'border-stone-300 text-stone-400 bg-white/60 cursor-not-allowed'
                }`}
                aria-label="Previous item"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => scrollToIndex(activeIndex + 1)}
                disabled={!canScrollRight}
                className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D32] ${
                  canScrollRight
                    ? 'border-[#183D32] bg-[#183D32] text-white hover:bg-[#102B23] cursor-pointer shadow-xs'
                    : 'border-stone-300 text-stone-400 bg-white/60 cursor-not-allowed'
                }`}
                aria-label="Next item"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* Swipeable Track */}
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-4 pt-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#183D32] rounded-2xl"
        style={{ WebkitOverflowScrolling: 'touch', touchAction: 'pan-x pan-y' }}
        tabIndex={0}
        aria-label={title ? `${title} carousel` : 'Swipeable items carousel'}
      >
        {items.map((item, idx) => (
          <div
            key={item.id || idx}
            className={`shrink-0 snap-start ${cardWidthClass}`}
          >
            {renderItem ? renderItem(item, idx) : null}
          </div>
        ))}
      </div>

      {/* Bottom Pagination Dots & Subtle Swipe Tip */}
      {items.length > 1 && (
        <div className="flex items-center justify-between px-1 pt-1 text-xs text-stone-600">
          <span className="text-xs sm:hidden text-stone-600 font-medium">
            Swipe sideways to browse ({activeIndex + 1}/{items.length})
          </span>

          <div className="flex items-center gap-1.5 ml-auto sm:ml-0">
            {items.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => scrollToIndex(i)}
                className={`h-2 rounded-full transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D32] ${
                  i === activeIndex
                    ? 'w-6 bg-[#D49B28]'
                    : 'w-2 bg-stone-300 hover:bg-stone-400'
                }`}
                aria-label={`View item ${i + 1}`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
