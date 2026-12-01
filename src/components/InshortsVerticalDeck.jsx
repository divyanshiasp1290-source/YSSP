import React, { useState, useRef, useCallback, useEffect } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';

/**
 * InshortsVerticalDeck
 * Full-screen Inshorts-inspired vertical swipe card deck for mobile viewports.
 * - Renders a single card at a time in the full stage area.
 * - Cooperates with a shared `gestureAxisRef` when embedded inside a horizontal pager so a
 *   single gesture can never trigger both vertical card and horizontal page navigation.
 * - Supports internal scroll boundaries on taller cards (such as enquiry forms).
 * - Resets to card 0 whenever `resetToken` increments.
 */
export default function InshortsVerticalDeck({
  cards = [],
  renderCard,
  onCardChange,
  onReachEnd,
  endActionLabel = 'Footer & Contact',
  jumpRequest = null,
  isActivePage = true,
  fillHeight = true,
  gestureAxisRef = null,
  resetToken = 0
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [dragY, setDragY] = useState(0);
  const [transition, setTransition] = useState(null);
  const [stageHeight, setStageHeight] = useState(null);

  const wrapperRef = useRef(null);
  const stageRef = useRef(null);
  const localAxisRef = useRef(null);
  const isBusyRef = useRef(false);
  const transitionTimerRef = useRef(null);
  const rafRef = useRef(null);

  const gestureRef = useRef({
    active: false,
    source: null,
    startX: 0,
    startY: 0,
    startTime: 0,
    lastDeltaY: 0,
    scrollableEl: null
  });
  const lastTouchTimeRef = useRef(0);

  const totalCards = cards.length;
  isBusyRef.current = Boolean(transition);

  // Reset to first card when navigating into this page
  useEffect(() => {
    if (resetToken === 0) return;
    if (transitionTimerRef.current) window.clearTimeout(transitionTimerRef.current);
    if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    setTransition(null);
    setDragY(0);
    setCurrentIndex(0);
  }, [resetToken]);

  // Clamp currentIndex if filtered card list shrinks
  useEffect(() => {
    if (totalCards > 0 && currentIndex >= totalCards) {
      setCurrentIndex(totalCards - 1);
    }
  }, [totalCards, currentIndex]);

  useEffect(() => {
    if (!fillHeight) return;
    const updateHeight = () => {
      if (!wrapperRef.current) return;
      const rect = wrapperRef.current.getBoundingClientRect();
      const top = Math.max(0, rect.top);
      const available = Math.max(420, Math.floor(window.innerHeight - top));
      setStageHeight(available);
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
  }, [fillHeight]);

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current) window.clearTimeout(transitionTimerRef.current);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const runTransition = useCallback(
    (fromIndex, toIndex, startOffsetPx = 0) => {
      if (
        toIndex < 0 ||
        toIndex >= totalCards ||
        fromIndex === toIndex ||
        isBusyRef.current
      ) {
        return;
      }

      const dir = toIndex > fromIndex ? 'next' : 'prev';
      setDragY(0);
      setTransition({ from: fromIndex, to: toIndex, dir, phase: 'start', startOffsetPx });

      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = window.requestAnimationFrame(() => {
          setTransition((prev) => (prev ? { ...prev, phase: 'end' } : null));
        });
      });

      if (transitionTimerRef.current) window.clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = window.setTimeout(() => {
        setCurrentIndex(toIndex);
        setTransition(null);
        if (onCardChange) onCardChange(toIndex);
      }, 330);
    },
    [totalCards, onCardChange]
  );

  useEffect(() => {
    if (!jumpRequest || typeof jumpRequest.index !== 'number') return;
    const target = Math.max(0, Math.min(totalCards - 1, jumpRequest.index));
    if (target !== currentIndex) {
      runTransition(currentIndex, target, 0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [jumpRequest?.key]);

  const goToNext = useCallback(
    (startOffsetPx = 0) => {
      if (isBusyRef.current) return;
      if (currentIndex < totalCards - 1) {
        runTransition(currentIndex, currentIndex + 1, startOffsetPx);
      } else if (onReachEnd) {
        setDragY(0);
        onReachEnd();
      }
    },
    [currentIndex, totalCards, runTransition, onReachEnd]
  );

  const goToPrev = useCallback(
    (startOffsetPx = 0) => {
      if (isBusyRef.current) return;
      if (currentIndex > 0) {
        runTransition(currentIndex, currentIndex - 1, startOffsetPx);
      }
    },
    [currentIndex, runTransition]
  );

  const goToIndex = useCallback(
    (targetIndex) => {
      if (isBusyRef.current || targetIndex === currentIndex) return;
      runTransition(currentIndex, targetIndex, 0);
    },
    [currentIndex, runTransition]
  );

  const finishGesture = useCallback(
    (dy, elapsedMs) => {
      const velocity = Math.abs(dy) / Math.max(1, elapsedMs);
      const isQuickFlick = velocity > 0.35 && Math.abs(dy) > 22;
      const passedDistance = Math.abs(dy) >= 50;

      if ((passedDistance || isQuickFlick) && dy < 0) {
        if (currentIndex < totalCards - 1) {
          goToNext(dy);
        } else {
          setDragY(0);
          if (onReachEnd) onReachEnd();
        }
      } else if ((passedDistance || isQuickFlick) && dy > 0 && currentIndex > 0) {
        goToPrev(dy);
      } else {
        setDragY(0);
      }
    },
    [currentIndex, totalCards, goToNext, goToPrev, onReachEnd]
  );

  const findScrollableAncestor = (target, stopAt) => {
    let node = target;
    while (node && node !== stopAt) {
      if (node.dataset && node.dataset.cardScroll === 'true') {
        return node;
      }
      node = node.parentElement;
    }
    return null;
  };

  // Native touch listeners with shared gestureAxisRef coordination
  useEffect(() => {
    const el = stageRef.current;
    if (!el || !isActivePage) return;

    const axisRef = gestureAxisRef || localAxisRef;

    const onTouchStart = (e) => {
      lastTouchTimeRef.current = Date.now();
      if (isBusyRef.current || !e.touches || e.touches.length !== 1) return;
      if (e.target.closest('input, textarea, select, option, [data-no-swipe="true"]')) return;
      if (!gestureAxisRef) axisRef.current = null;
      const t = e.touches[0];
      gestureRef.current = {
        active: true,
        source: 'touch',
        startX: t.clientX,
        startY: t.clientY,
        startTime: performance.now(),
        lastDeltaY: 0,
        scrollableEl: findScrollableAncestor(e.target, el)
      };
    };

    const onTouchMove = (e) => {
      if (!gestureRef.current.active || gestureRef.current.source !== 'touch' || !e.touches || e.touches.length !== 1) {
        return;
      }
      const t = e.touches[0];
      const dx = t.clientX - gestureRef.current.startX;
      const dy = t.clientY - gestureRef.current.startY;

      if (!axisRef.current) {
        if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
        axisRef.current = Math.abs(dx) > Math.abs(dy) * 1.15 ? 'x' : 'y';
      }

      if (axisRef.current !== 'y') {
        gestureRef.current.lastDeltaY = 0;
        setDragY(0);
        return;
      }

      const scroller = gestureRef.current.scrollableEl;
      if (scroller && scroller.scrollHeight > scroller.clientHeight + 4) {
        const atTop = scroller.scrollTop <= 2;
        const atBottom = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 2;
        if ((dy < 0 && !atBottom) || (dy > 0 && !atTop)) {
          gestureRef.current.lastDeltaY = 0;
          setDragY(0);
          return;
        }
      }

      const atTopBoundary = currentIndex === 0 && dy > 0;
      const atBottomBoundary = currentIndex === totalCards - 1 && dy < 0;

      if (atTopBoundary) {
        if (e.cancelable) e.preventDefault();
        const damped = Math.min(34, dy * 0.25);
        gestureRef.current.lastDeltaY = damped;
        setDragY(damped);
        return;
      }

      if (atBottomBoundary) {
        if (e.cancelable) e.preventDefault();
        gestureRef.current.lastDeltaY = dy;
        setDragY(Math.max(-56, dy * 0.35));
        return;
      }

      if (e.cancelable) e.preventDefault();
      gestureRef.current.lastDeltaY = dy;
      setDragY(dy);
    };

    const onTouchEnd = () => {
      if (!gestureRef.current.active || gestureRef.current.source !== 'touch') return;
      const lockedAxis = axisRef.current;
      const dy = gestureRef.current.lastDeltaY;
      const elapsed = performance.now() - gestureRef.current.startTime;
      gestureRef.current.active = false;
      gestureRef.current.source = null;
      gestureRef.current.lastDeltaY = 0;
      gestureRef.current.scrollableEl = null;
      if (!gestureAxisRef) axisRef.current = null;

      if (lockedAxis !== 'y' || Math.abs(dy) < 10) {
        setDragY(0);
        return;
      }
      finishGesture(dy, elapsed);
    };

    const onTouchCancel = () => {
      gestureRef.current.active = false;
      gestureRef.current.source = null;
      gestureRef.current.lastDeltaY = 0;
      gestureRef.current.scrollableEl = null;
      if (!gestureAxisRef) axisRef.current = null;
      setDragY(0);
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
  }, [currentIndex, totalCards, isActivePage, gestureAxisRef, finishGesture]);

  // Mouse drag support with shared gestureAxisRef coordination
  useEffect(() => {
    const el = stageRef.current;
    if (!el || !isActivePage) return;

    const axisRef = gestureAxisRef || localAxisRef;

    const onMouseDown = (e) => {
      if (Date.now() - lastTouchTimeRef.current < 500) return;
      if (e.button !== 0 || isBusyRef.current) return;
      if (e.target.closest('a, button, input, select, textarea, label')) return;
      if (!gestureAxisRef) axisRef.current = null;

      gestureRef.current = {
        active: true,
        source: 'mouse',
        startX: e.clientX,
        startY: e.clientY,
        startTime: performance.now(),
        lastDeltaY: 0,
        scrollableEl: findScrollableAncestor(e.target, el)
      };
    };

    const onMouseMove = (e) => {
      if (!gestureRef.current.active || gestureRef.current.source !== 'mouse') return;
      const dx = e.clientX - gestureRef.current.startX;
      const dy = e.clientY - gestureRef.current.startY;

      if (!axisRef.current) {
        if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
        axisRef.current = Math.abs(dx) > Math.abs(dy) * 1.15 ? 'x' : 'y';
      }
      if (axisRef.current !== 'y') {
        gestureRef.current.lastDeltaY = 0;
        setDragY(0);
        return;
      }

      const scroller = gestureRef.current.scrollableEl;
      if (scroller && scroller.scrollHeight > scroller.clientHeight + 4) {
        const atTop = scroller.scrollTop <= 2;
        const atBottom = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 2;
        if ((dy < 0 && !atBottom) || (dy > 0 && !atTop)) {
          gestureRef.current.lastDeltaY = 0;
          setDragY(0);
          return;
        }
      }

      if (currentIndex === 0 && dy > 0) {
        const damped = Math.min(34, dy * 0.25);
        gestureRef.current.lastDeltaY = damped;
        setDragY(damped);
        return;
      }
      if (currentIndex === totalCards - 1 && dy < 0) {
        gestureRef.current.lastDeltaY = dy;
        setDragY(Math.max(-56, dy * 0.35));
        return;
      }

      gestureRef.current.lastDeltaY = dy;
      setDragY(dy);
    };

    const onMouseUp = () => {
      if (!gestureRef.current.active || gestureRef.current.source !== 'mouse') return;
      const lockedAxis = axisRef.current;
      const dy = gestureRef.current.lastDeltaY;
      const elapsed = performance.now() - gestureRef.current.startTime;
      gestureRef.current.active = false;
      gestureRef.current.source = null;
      gestureRef.current.lastDeltaY = 0;
      gestureRef.current.scrollableEl = null;
      if (!gestureAxisRef) axisRef.current = null;

      if (lockedAxis !== 'y' || Math.abs(dy) < 10) {
        setDragY(0);
        return;
      }
      finishGesture(dy, elapsed);
    };

    el.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    return () => {
      el.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };
  }, [currentIndex, totalCards, isActivePage, gestureAxisRef, finishGesture]);

  const handleKeyDown = (e) => {
    if (e.target.closest('input, textarea, select')) return;
    if (e.key === 'ArrowDown' || e.key === 'PageDown') {
      e.preventDefault();
      goToNext();
    } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
      e.preventDefault();
      goToPrev();
    } else if (e.key === 'Home') {
      e.preventDefault();
      goToIndex(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      goToIndex(totalCards - 1);
    }
  };

  if (!totalCards) return null;

  const safeIndex = Math.min(currentIndex, totalCards - 1);
  const displayIndex = transition ? Math.min(transition.to, totalCards - 1) : safeIndex;
  const progressPercent = ((displayIndex + 1) / totalCards) * 100;

  const renderStageCards = () => {
    if (transition) {
      const { from, to, dir, phase, startOffsetPx } = transition;
      if (!cards[from] || !cards[to]) return null;
      const isEnd = phase === 'end';

      if (dir === 'next') {
        const startTransform = startOffsetPx ? `translateY(${startOffsetPx}px)` : 'translateY(0%)';
        return (
          <>
            <div
              key={cards[to].id || to}
              className="absolute inset-0 z-10 w-full h-full will-change-transform transition-transform duration-[280ms] ease-out"
              style={{ transform: isEnd ? 'scale(1)' : 'scale(0.97)' }}
            >
              {renderCard(cards[to], to, totalCards)}
            </div>
            <div
              key={cards[from].id || from}
              className="absolute inset-0 z-20 w-full h-full will-change-transform transition-transform duration-[280ms] ease-out shadow-2xl"
              style={{ transform: isEnd ? 'translateY(-100%)' : startTransform }}
            >
              {renderCard(cards[from], from, totalCards)}
            </div>
          </>
        );
      }

      const startTransform = startOffsetPx
        ? `translateY(calc(-100% + ${startOffsetPx}px))`
        : 'translateY(-100%)';
      return (
        <>
          <div
            key={cards[from].id || from}
            className="absolute inset-0 z-10 w-full h-full will-change-transform transition-transform duration-[280ms] ease-out"
            style={{ transform: isEnd ? 'scale(0.97)' : 'scale(1)' }}
          >
            {renderCard(cards[from], from, totalCards)}
          </div>
          <div
            key={cards[to].id || to}
            className="absolute inset-0 z-20 w-full h-full will-change-transform transition-transform duration-[280ms] ease-out shadow-2xl"
            style={{ transform: isEnd ? 'translateY(0%)' : startTransform }}
          >
            {renderCard(cards[to], to, totalCards)}
          </div>
        </>
      );
    }

    if (dragY < 0 && safeIndex < totalCards - 1) {
      const nextIdx = safeIndex + 1;
      const ratio = Math.min(1, Math.abs(dragY) / 360);
      return (
        <>
          <div
            key={cards[nextIdx].id || nextIdx}
            className="absolute inset-0 z-10 w-full h-full will-change-transform"
            style={{ transform: `scale(${0.97 + 0.03 * ratio})` }}
          >
            {renderCard(cards[nextIdx], nextIdx, totalCards)}
          </div>
          <div
            key={cards[safeIndex].id || safeIndex}
            className="absolute inset-0 z-20 w-full h-full will-change-transform shadow-2xl"
            style={{ transform: `translateY(${dragY}px)` }}
          >
            {renderCard(cards[safeIndex], safeIndex, totalCards)}
          </div>
        </>
      );
    }

    if (dragY > 0 && safeIndex > 0) {
      const prevIdx = safeIndex - 1;
      const ratio = Math.min(1, Math.abs(dragY) / 360);
      return (
        <>
          <div
            key={cards[safeIndex].id || safeIndex}
            className="absolute inset-0 z-10 w-full h-full will-change-transform"
            style={{ transform: `scale(${1 - 0.03 * ratio})` }}
          >
            {renderCard(cards[safeIndex], safeIndex, totalCards)}
          </div>
          <div
            key={cards[prevIdx].id || prevIdx}
            className="absolute inset-0 z-20 w-full h-full will-change-transform shadow-2xl"
            style={{ transform: `translateY(calc(-100% + ${dragY}px))` }}
          >
            {renderCard(cards[prevIdx], prevIdx, totalCards)}
          </div>
        </>
      );
    }

    return (
      <div
        key={cards[safeIndex].id || safeIndex}
        className="absolute inset-0 z-20 w-full h-full will-change-transform"
        style={{
          transform: dragY !== 0 ? `translateY(${dragY}px)` : 'translateY(0px)',
          transition: dragY === 0 ? 'transform 200ms ease-out' : 'none'
        }}
      >
        {renderCard(cards[safeIndex], safeIndex, totalCards)}
      </div>
    );
  };

  return (
    <div
      ref={wrapperRef}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      style={
        fillHeight
          ? { height: stageHeight ? `${stageHeight}px` : 'calc(100dvh - 70px)' }
          : undefined
      }
      className={`relative w-full flex flex-col bg-[#FAF7F2] overflow-hidden select-none focus:outline-none ${
        fillHeight ? '' : 'h-full'
      }`}
      role="region"
      aria-roledescription="full-screen swipeable card feed"
      aria-label="Vertical card reader"
    >
      {/* Slim Gold Progress Bar */}
      <div className="shrink-0 w-full h-1 bg-stone-200/80" aria-hidden="true">
        <div
          className="h-full bg-[#D49B28] transition-all duration-300 ease-out"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Compact Card Header Strip */}
      <div className="shrink-0 flex items-center justify-between px-4 py-1.5 bg-[#FAF7F2] border-b border-stone-200/70">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-xs font-bold text-[#183D32] tabular-nums shrink-0" aria-live="polite">
            {displayIndex + 1} / {totalCards}
          </span>
          <span className="text-stone-300 shrink-0" aria-hidden="true">•</span>
          <span className="text-xs font-medium text-stone-600 truncate">
            {cards[displayIndex]?.navLabel || 'YSSP Raw Honey'}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => goToPrev()}
            disabled={displayIndex === 0}
            className={`w-7 h-7 rounded-full border flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-[#183D32] ${
              displayIndex === 0
                ? 'border-stone-200 text-stone-300 bg-white/50 cursor-not-allowed'
                : 'border-stone-300 bg-white text-[#183D32] hover:bg-[#183D32] hover:text-white cursor-pointer'
            }`}
            aria-label="Previous card"
          >
            <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => goToNext()}
            className="w-7 h-7 rounded-full border border-[#183D32] bg-[#183D32] text-white hover:bg-[#102B23] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#183D32]"
            aria-label={displayIndex === totalCards - 1 ? 'Continue to footer' : 'Next card'}
          >
            <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Full-Screen Card Stage */}
      <div
        ref={stageRef}
        onDragStart={(e) => e.preventDefault()}
        className="relative flex-1 w-full overflow-hidden"
        style={{ touchAction: 'none', overscrollBehaviorX: 'contain' }}
      >
        {renderStageCards()}
      </div>

      {/* Subtle Bottom Swipe Cue */}
      <div className="shrink-0 flex items-center justify-between gap-2 px-4 py-2 bg-[#FAF7F2] border-t border-stone-200/70">
        {displayIndex < totalCards - 1 ? (
          <span className="text-[11px] font-medium text-stone-600 inline-flex items-center gap-1 whitespace-nowrap">
            <ChevronUp className="w-3.5 h-3.5 text-[#8E620F] shrink-0" aria-hidden="true" />
            <span>Swipe up for next</span>
          </span>
        ) : (
          <button
            type="button"
            onClick={() => onReachEnd && onReachEnd()}
            className="text-xs font-bold text-[#183D32] hover:text-[#8E620F] inline-flex items-center gap-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#183D32] rounded whitespace-nowrap"
          >
            <span>{endActionLabel}</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#8E620F] shrink-0" aria-hidden="true" />
          </button>
        )}

        <div className="flex items-center gap-1.5" role="tablist" aria-label="Card progress">
          {cards.map((c, i) => {
            const isActive = i === displayIndex;
            return (
              <button
                key={c.id || i}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => goToIndex(i)}
                className="py-1.5 px-0.5 flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#183D32] rounded"
                aria-label={`Go to card ${i + 1}`}
              >
                <span
                  className={`block h-1.5 rounded-full transition-all ${
                    isActive ? 'w-5 bg-[#D49B28]' : 'w-1.5 bg-stone-300 hover:bg-stone-400'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
