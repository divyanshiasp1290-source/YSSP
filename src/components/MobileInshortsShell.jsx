import React, { useState, useRef, useEffect, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowUp, ChevronLeft, ChevronRight } from 'lucide-react';
import MobileHomeCards from './mobile/MobileHomeCards';
import MobileAboutCards from './mobile/MobileAboutCards';
import MobileProductsCards from './mobile/MobileProductsCards';
import MobileServicesCards from './mobile/MobileServicesCards';
import MobileQualityCards from './mobile/MobileQualityCards';
import MobileContactCards from './mobile/MobileContactCards';

const PAGES = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/products', label: 'Products' },
  { path: '/services', label: 'Services' },
  { path: '/quality', label: 'Quality' },
  { path: '/contact', label: 'Contact' }
];

export default function MobileInshortsShell({ onOpenEnquiry }) {
  const location = useLocation();
  const navigate = useNavigate();

  const routeIndex = Math.max(
    0,
    PAGES.findIndex((p) => p.path === location.pathname)
  );

  const [currentIndex, setCurrentIndex] = useState(routeIndex);
  const [dragX, setDragX] = useState(0);
  const [hTransition, setHTransition] = useState(null);
  const [shellHeight, setShellHeight] = useState(null);
  const [resetTokens, setResetTokens] = useState(() => PAGES.map(() => 0));

  const wrapperRef = useRef(null);
  const stageRef = useRef(null);
  const tabRefs = useRef([]);
  const gestureAxisRef = useRef(null); // Shared lock: null | 'x' | 'y'
  const isBusyRef = useRef(false);
  const timerRef = useRef(null);
  const rafRef = useRef(null);
  const lastTouchTimeRef = useRef(0);
  const expectedPathRef = useRef(null);

  const gestureRef = useRef({
    active: false,
    source: null,
    startX: 0,
    startY: 0,
    startTime: 0,
    lastDeltaX: 0
  });

  isBusyRef.current = Boolean(hTransition);

  // Measure full viewport height below site header
  useEffect(() => {
    const updateHeight = () => {
      if (!wrapperRef.current) return;
      const rect = wrapperRef.current.getBoundingClientRect();
      const top = Math.max(0, rect.top);
      setShellHeight(Math.max(460, Math.floor(window.innerHeight - top)));
    };
    updateHeight();

    let ro;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(updateHeight);
      const header = document.querySelector('header');
      if (header) ro.observe(header);
      if (header?.previousElementSibling) ro.observe(header.previousElementSibling);
    }
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(updateHeight).catch(() => {});
    }

    window.addEventListener('resize', updateHeight, { passive: true });
    window.addEventListener('orientationchange', updateHeight, { passive: true });
    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener('resize', updateHeight);
      window.removeEventListener('orientationchange', updateHeight);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Scroll active tab pill smoothly into view
  useEffect(() => {
    const activeTab = tabRefs.current[currentIndex];
    if (activeTab && typeof activeTab.scrollIntoView === 'function') {
      activeTab.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [currentIndex]);

  const runHorizontalTransition = useCallback(
    (fromIndex, toIndex, startOffsetPx = 0, syncRoute = true) => {
      if (
        toIndex < 0 ||
        toIndex >= PAGES.length ||
        fromIndex === toIndex ||
        isBusyRef.current
      ) {
        return;
      }

      const dir = toIndex > fromIndex ? 'next' : 'prev';
      const targetPath = PAGES[toIndex].path;
      if (syncRoute) {
        expectedPathRef.current = targetPath;
      }

      // Reset the destination page to its first card before sliding it into view
      setResetTokens((prev) => prev.map((val, idx) => (idx === toIndex ? val + 1 : val)));
      setDragX(0);
      setHTransition({ from: fromIndex, to: toIndex, dir, phase: 'start', startOffsetPx });

      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = window.requestAnimationFrame(() => {
          setHTransition((prev) => (prev ? { ...prev, phase: 'end' } : null));
        });
      });

      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => {
        setCurrentIndex(toIndex);
        setHTransition(null);
        if (syncRoute && location.pathname !== targetPath) {
          navigate(targetPath);
        } else {
          expectedPathRef.current = null;
        }
      }, 330);
    },
    [location.pathname, navigate]
  );

  // Sync when URL changes externally (Navbar mobile menu, in-card Link, or browser Back/Forward)
  useEffect(() => {
    if (expectedPathRef.current) {
      if (location.pathname === expectedPathRef.current) {
        expectedPathRef.current = null;
      }
      return;
    }
    if (routeIndex !== currentIndex && !isBusyRef.current) {
      runHorizontalTransition(currentIndex, routeIndex, 0, false);
    }
  }, [location.pathname, routeIndex, currentIndex, runHorizontalTransition]);

  const finishHorizontalGesture = useCallback(
    (dx, elapsedMs) => {
      const velocity = Math.abs(dx) / Math.max(1, elapsedMs);
      const isQuickFlick = velocity > 0.35 && Math.abs(dx) > 25;
      const passedDistance = Math.abs(dx) >= 60;

      if ((passedDistance || isQuickFlick) && dx < 0 && currentIndex < PAGES.length - 1) {
        runHorizontalTransition(currentIndex, currentIndex + 1, dx, true);
      } else if ((passedDistance || isQuickFlick) && dx > 0 && currentIndex > 0) {
        runHorizontalTransition(currentIndex, currentIndex - 1, dx, true);
      } else {
        setDragX(0);
      }
    },
    [currentIndex, runHorizontalTransition]
  );

  // Native touch listeners coordinated with child InshortsVerticalDeck via gestureAxisRef
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const onTouchStart = (e) => {
      lastTouchTimeRef.current = Date.now();
      gestureAxisRef.current = null;
      if (isBusyRef.current || !e.touches || e.touches.length !== 1) return;
      if (e.target.closest('input, textarea, select, option, [data-no-swipe="true"]')) return;
      const t = e.touches[0];
      gestureRef.current = {
        active: true,
        source: 'touch',
        startX: t.clientX,
        startY: t.clientY,
        startTime: performance.now(),
        lastDeltaX: 0
      };
    };

    const onTouchMove = (e) => {
      if (!gestureRef.current.active || gestureRef.current.source !== 'touch' || !e.touches || e.touches.length !== 1) {
        return;
      }
      const t = e.touches[0];
      const dx = t.clientX - gestureRef.current.startX;
      const dy = t.clientY - gestureRef.current.startY;

      if (!gestureAxisRef.current) {
        if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
        gestureAxisRef.current = Math.abs(dx) > Math.abs(dy) * 1.15 ? 'x' : 'y';
      }

      if (gestureAxisRef.current !== 'x') {
        gestureRef.current.lastDeltaX = 0;
        setDragX(0);
        return;
      }

      if (e.cancelable) e.preventDefault();

      const atLeftBoundary = currentIndex === 0 && dx > 0;
      const atRightBoundary = currentIndex === PAGES.length - 1 && dx < 0;

      if (atLeftBoundary || atRightBoundary) {
        const damped = Math.max(-36, Math.min(36, dx * 0.25));
        gestureRef.current.lastDeltaX = damped;
        setDragX(damped);
        return;
      }

      gestureRef.current.lastDeltaX = dx;
      setDragX(dx);
    };

    const onTouchEnd = () => {
      const lockedAxis = gestureAxisRef.current;
      gestureAxisRef.current = null;
      if (!gestureRef.current.active || gestureRef.current.source !== 'touch') return;
      const dx = gestureRef.current.lastDeltaX;
      const elapsed = performance.now() - gestureRef.current.startTime;
      gestureRef.current.active = false;
      gestureRef.current.source = null;
      gestureRef.current.lastDeltaX = 0;

      if (lockedAxis !== 'x' || Math.abs(dx) < 10) {
        setDragX(0);
        return;
      }
      finishHorizontalGesture(dx, elapsed);
    };

    const onTouchCancel = () => {
      gestureAxisRef.current = null;
      gestureRef.current.active = false;
      gestureRef.current.source = null;
      gestureRef.current.lastDeltaX = 0;
      setDragX(0);
    };

    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchmove', onTouchMove, { passive: false });
    el.addEventListener('touchend', onTouchEnd, { passive: true });
    el.addEventListener('touchcancel', onTouchCancel, { passive: true });

    return () => {
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
      el.removeEventListener('touchend', onTouchEnd);
      el.removeEventListener('touchcancel', onTouchCancel);
    };
  }, [currentIndex, finishHorizontalGesture]);

  // Mouse drag support coordinated via gestureAxisRef
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const onMouseDown = (e) => {
      if (Date.now() - lastTouchTimeRef.current < 500) return;
      gestureAxisRef.current = null;
      if (e.button !== 0 || isBusyRef.current) return;
      if (e.target.closest('a, button, input, select, textarea, label')) return;

      gestureRef.current = {
        active: true,
        source: 'mouse',
        startX: e.clientX,
        startY: e.clientY,
        startTime: performance.now(),
        lastDeltaX: 0
      };
    };

    const onMouseMove = (e) => {
      if (!gestureRef.current.active || gestureRef.current.source !== 'mouse') return;
      const dx = e.clientX - gestureRef.current.startX;
      const dy = e.clientY - gestureRef.current.startY;

      if (!gestureAxisRef.current) {
        if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
        gestureAxisRef.current = Math.abs(dx) > Math.abs(dy) * 1.15 ? 'x' : 'y';
      }

      if (gestureAxisRef.current !== 'x') {
        gestureRef.current.lastDeltaX = 0;
        setDragX(0);
        return;
      }

      const atLeftBoundary = currentIndex === 0 && dx > 0;
      const atRightBoundary = currentIndex === PAGES.length - 1 && dx < 0;

      if (atLeftBoundary || atRightBoundary) {
        const damped = Math.max(-36, Math.min(36, dx * 0.25));
        gestureRef.current.lastDeltaX = damped;
        setDragX(damped);
        return;
      }

      gestureRef.current.lastDeltaX = dx;
      setDragX(dx);
    };

    const onMouseUp = () => {
      const lockedAxis = gestureAxisRef.current;
      gestureAxisRef.current = null;
      if (!gestureRef.current.active || gestureRef.current.source !== 'mouse') return;
      const dx = gestureRef.current.lastDeltaX;
      const elapsed = performance.now() - gestureRef.current.startTime;
      gestureRef.current.active = false;
      gestureRef.current.source = null;
      gestureRef.current.lastDeltaX = 0;

      if (lockedAxis !== 'x' || Math.abs(dx) < 10) {
        setDragX(0);
        return;
      }
      finishHorizontalGesture(dx, elapsed);
    };

    el.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    return () => {
      el.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, [currentIndex, finishHorizontalGesture]);

  const scrollToFooter = () => {
    const footer = document.querySelector('footer');
    if (footer) footer.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollBackToCards = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPageByIndex = (idx, isActive) => {
    const sharedProps = {
      onReachEnd: scrollToFooter,
      isActivePage: isActive,
      gestureAxisRef,
      resetToken: resetTokens[idx]
    };

    switch (PAGES[idx].path) {
      case '/':
        return <MobileHomeCards onOpenEnquiry={onOpenEnquiry} {...sharedProps} />;
      case '/about':
        return <MobileAboutCards {...sharedProps} />;
      case '/products':
        return <MobileProductsCards onOpenEnquiry={onOpenEnquiry} {...sharedProps} />;
      case '/services':
        return <MobileServicesCards {...sharedProps} />;
      case '/quality':
        return <MobileQualityCards onOpenEnquiry={onOpenEnquiry} {...sharedProps} />;
      case '/contact':
        return <MobileContactCards {...sharedProps} />;
      default:
        return null;
    }
  };

  const displayIndex = hTransition ? hTransition.to : currentIndex;

  const getPageTransform = (idx) => {
    if (hTransition) {
      const { from, to, dir, phase, startOffsetPx } = hTransition;
      const isEnd = phase === 'end';

      if (idx === from) {
        if (isEnd) {
          return dir === 'next' ? 'translateX(-100%)' : 'translateX(100%)';
        }
        return startOffsetPx ? `translateX(${startOffsetPx}px)` : 'translateX(0%)';
      }

      if (idx === to) {
        if (isEnd) return 'translateX(0%)';
        if (startOffsetPx) {
          return dir === 'next'
            ? `translateX(calc(100% + ${startOffsetPx}px))`
            : `translateX(calc(-100% + ${startOffsetPx}px))`;
        }
        return dir === 'next' ? 'translateX(100%)' : 'translateX(-100%)';
      }

      return idx < to ? 'translateX(-100%)' : 'translateX(100%)';
    }

    if (dragX !== 0) {
      if (idx === currentIndex) return `translateX(${dragX}px)`;
      if (dragX < 0 && idx === currentIndex + 1) return `translateX(calc(100% + ${dragX}px))`;
      if (dragX > 0 && idx === currentIndex - 1) return `translateX(calc(-100% + ${dragX}px))`;
    }

    if (idx === currentIndex) return 'translateX(0%)';
    return idx < currentIndex ? 'translateX(-100%)' : 'translateX(100%)';
  };

  const isAnimatingSlide = Boolean(hTransition) && hTransition.phase === 'end';

  return (
    <div>
      <div
        ref={wrapperRef}
        style={{ height: shellHeight ? `${shellHeight}px` : 'calc(100dvh - 70px)' }}
        className="relative w-full flex flex-col bg-[#FAF7F2] overflow-hidden"
      >
        {/* Top Horizontal Page Bar */}
        <div
          className="shrink-0 bg-[#102B23] text-white border-b border-[#295F50]/60 px-1.5 py-1.5 flex items-center gap-1"
          role="tablist"
          aria-label="Website pages"
        >
          <button
            type="button"
            onClick={() => runHorizontalTransition(currentIndex, currentIndex - 1, 0, true)}
            disabled={displayIndex === 0}
            className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
              displayIndex === 0 ? 'opacity-25 cursor-not-allowed' : 'text-[#D49B28] hover:bg-[#183D32] cursor-pointer'
            }`}
            aria-label="Previous page"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>

          <div className="flex-1 flex items-center gap-1 overflow-x-auto no-scrollbar px-0.5">
            {PAGES.map((page, idx) => {
              const isActive = idx === displayIndex;
              return (
                <button
                  key={page.path}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => runHorizontalTransition(currentIndex, idx, 0, true)}
                  className={`px-2.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#D49B28] text-[#102B23] font-bold shadow-2xs'
                      : 'text-[#E3EADF] hover:bg-[#183D32]'
                  }`}
                >
                  {page.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => runHorizontalTransition(currentIndex, currentIndex + 1, 0, true)}
            disabled={displayIndex === PAGES.length - 1}
            className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
              displayIndex === PAGES.length - 1
                ? 'opacity-25 cursor-not-allowed'
                : 'text-[#D49B28] hover:bg-[#183D32] cursor-pointer'
            }`}
            aria-label="Next page"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Full-Screen Horizontal Page Stage */}
        <div
          ref={stageRef}
          onDragStart={(e) => e.preventDefault()}
          className="relative flex-1 w-full overflow-hidden"
          style={{ touchAction: 'none', overscrollBehaviorX: 'contain' }}
        >
          {PAGES.map((page, idx) => {
            const isVisible =
              idx === currentIndex ||
              (hTransition && (idx === hTransition.from || idx === hTransition.to)) ||
              (dragX < 0 && idx === currentIndex + 1) ||
              (dragX > 0 && idx === currentIndex - 1);

            return (
              <div
                key={page.path}
                aria-hidden={idx !== displayIndex}
                className={`absolute inset-0 w-full h-full will-change-transform ${
                  isAnimatingSlide ? 'transition-transform duration-[280ms] ease-out' : ''
                }`}
                style={{
                  transform: getPageTransform(idx),
                  visibility: isVisible ? 'visible' : 'hidden',
                  pointerEvents: idx === currentIndex && !hTransition ? 'auto' : 'none',
                  zIndex: idx === displayIndex ? 2 : 1
                }}
              >
                {renderPageByIndex(idx, idx === currentIndex && !hTransition)}
              </div>
            );
          })}
        </div>
      </div>

      {/* Quick Return Bar Above Footer */}
      <div className="bg-[#183D32] border-t border-[#295F50] px-4 py-3 flex items-center justify-between">
        <span className="text-xs text-[#E3EADF] font-medium">
          Swipe sideways for pages • Swipe up for cards
        </span>
        <button
          type="button"
          onClick={scrollBackToCards}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#D49B28] text-[#102B23] text-xs font-bold cursor-pointer shrink-0"
        >
          <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to Cards</span>
        </button>
      </div>
    </div>
  );
}
