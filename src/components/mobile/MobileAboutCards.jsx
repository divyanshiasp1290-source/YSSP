import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle } from 'lucide-react';
import InshortsVerticalDeck from '../InshortsVerticalDeck';

const ABOUT_CARDS = [
  { id: 'hero', navLabel: 'About Our Apiaries' },
  { id: 'journey', navLabel: 'Our Journey' },
  { id: 'commitments-1', navLabel: 'Commitments 01–02' },
  { id: 'commitments-2', navLabel: 'Commitments 03–04' }
];

export default function MobileAboutCards({ onReachEnd, isActivePage, gestureAxisRef, resetToken }) {
  const renderCard = (card) => {
    switch (card.id) {
      case 'hero':
        return (
          <article className="h-full w-full flex flex-col bg-[#FAF7F2]">
            <div className="relative h-[42%] min-h-[175px] w-full shrink-0 overflow-hidden bg-stone-900">
              <img
                src="/images/hero-about-valley.jpg"
                alt="Australian native apiary and lush valley"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
              <div className="absolute bottom-3 left-4 right-4">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-black/50 backdrop-blur-sm text-[#FAF7F2] border border-white/30 text-xs font-semibold uppercase tracking-wider">
                  Australian Apiculture Heritage
                </span>
              </div>
            </div>

            <div className="flex-1 min-h-0 px-4 sm:px-5 py-4 flex flex-col justify-between overflow-y-auto" data-card-scroll="true" style={{ touchAction: 'pan-y' }}>
              <div className="space-y-2.5">
                <h1 className="text-2xl font-extrabold text-[#183D32] tracking-tight leading-tight">
                  About Our Apiaries
                </h1>
                <p className="text-sm text-stone-700 leading-relaxed font-normal">
                  Honouring pure Australian forest terroir through ethical beekeeping, cold extraction below 40°C, and complete glass jar transparency.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-2">
                <div className="p-3 bg-white rounded-2xl border border-stone-200 flex items-center gap-2 text-xs font-semibold text-[#183D32]">
                  <CheckCircle className="w-4 h-4 text-[#8E620F] shrink-0" aria-hidden="true" />
                  <span>100% Australian Harvest</span>
                </div>
                <div className="p-3 bg-white rounded-2xl border border-stone-200 flex items-center gap-2 text-xs font-semibold text-[#183D32]">
                  <CheckCircle className="w-4 h-4 text-[#8E620F] shrink-0" aria-hidden="true" />
                  <span>Cold Strained &amp; Raw</span>
                </div>
              </div>
            </div>
          </article>
        );

      case 'journey':
        return (
          <article className="h-full w-full flex flex-col bg-[#FAF7F2]">
            <div className="relative h-[34%] min-h-[150px] w-full shrink-0 overflow-hidden bg-stone-100">
              <img
                src="/images/sourcing-apiary.jpg"
                alt="Australian native forest apiary"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex-1 min-h-0 px-5 py-4 flex flex-col justify-between overflow-y-auto" data-card-scroll="true" style={{ touchAction: 'pan-y' }}>
              <div className="space-y-2.5">
                <span className="text-xs font-bold uppercase tracking-widest text-[#8E620F] block">
                  Our Journey
                </span>
                <h2 className="text-2xl font-extrabold text-[#183D32] tracking-tight leading-tight">
                  Pure Honey, The Way Nature Intended.
                </h2>
                <p className="text-sm text-stone-700 leading-relaxed font-normal">
                  Australia is home to untouched native eucalyptus reserves, unpolluted coastal plains, and ancient wildflower bushland. Our bees forage freely across these protected ecosystems, gathering nectar from seasonal blossoms.
                </p>
                <p className="text-sm text-stone-600 leading-relaxed font-normal">
                  We believe honey should never be subjected to intense industrial heating, micro-filtration, or synthetic blending. By keeping our extraction temperatures below 40°C, we protect the delicate natural floral aroma, living enzymes, and native pollen grains in every jar.
                </p>
              </div>
            </div>
          </article>
        );

      case 'commitments-1':
        return (
          <article className="h-full w-full flex flex-col justify-between bg-[#FAF7F2] px-5 py-5 overflow-y-auto" data-card-scroll="true" style={{ touchAction: 'pan-y' }}>
            <div className="space-y-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#8E620F] block mb-1">
                  Guiding Principles
                </span>
                <h2 className="text-2xl font-extrabold text-[#183D32] tracking-tight">
                  Our Four Commitments
                </h2>
              </div>

              <div className="space-y-3">
                <div className="bg-white p-4 rounded-2xl border border-stone-200/90 shadow-2xs">
                  <div className="text-xl font-bold text-[#8E620F] mb-1">01</div>
                  <h3 className="text-lg font-bold text-[#183D32] mb-1.5">100% Raw Purity</h3>
                  <p className="text-sm text-stone-700 leading-relaxed">
                    Never heated above natural hive temperature, preserving all active enzymes, flavonoids, and living nutrients.
                  </p>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-stone-200/90 shadow-2xs">
                  <div className="text-xl font-bold text-[#8E620F] mb-1">02</div>
                  <h3 className="text-lg font-bold text-[#183D32] mb-1.5">Bee Colony Welfare</h3>
                  <p className="text-sm text-stone-700 leading-relaxed">
                    Hives are managed ethically. Natural honey reserves and comb stores are always left behind for queen and colony health.
                  </p>
                </div>
              </div>
            </div>
          </article>
        );

      case 'commitments-2':
        return (
          <article className="h-full w-full flex flex-col justify-between bg-[#183D32] text-white px-5 py-5 overflow-y-auto" data-card-scroll="true" style={{ touchAction: 'pan-y' }}>
            <div className="space-y-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#D49B28] block mb-1">
                  Guiding Principles (03–04)
                </span>
                <h2 className="text-2xl font-extrabold tracking-tight">
                  Traceability &amp; Clean Packaging
                </h2>
              </div>

              <div className="space-y-3">
                <div className="bg-[#102B23] p-4 rounded-2xl border border-[#295F50]">
                  <div className="text-xl font-bold text-[#D49B28] mb-1">03</div>
                  <h3 className="text-lg font-bold text-white mb-1.5">Direct Traceability</h3>
                  <p className="text-sm text-[#E3EADF]/90 leading-relaxed">
                    Batches trace back to regional Australian apiaries, seasonal floral sources, and regional beekeeping partners.
                  </p>
                </div>

                <div className="bg-[#102B23] p-4 rounded-2xl border border-[#295F50]">
                  <div className="text-xl font-bold text-[#D49B28] mb-1">04</div>
                  <h3 className="text-lg font-bold text-white mb-1.5">Glass &amp; Food-Grade Packaging</h3>
                  <p className="text-sm text-[#E3EADF]/90 leading-relaxed">
                    Bottled in reusable flint glass jars and food-grade pails to protect natural honey aroma and purity.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-3 space-y-2">
              <p className="text-xs text-[#E3EADF]/90">
                Browse our single-origin eucalyptus and wildflower harvest collection.
              </p>
              <Link
                to="/products"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 rounded-full bg-[#D49B28] hover:bg-[#E5A83B] text-[#102B23] text-sm font-bold tracking-wide transition-colors"
              >
                <span>Explore Honey Range</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        );

      default:
        return null;
    }
  };

  return (
    <InshortsVerticalDeck
      cards={ABOUT_CARDS}
      renderCard={renderCard}
      onReachEnd={onReachEnd}
      endActionLabel="View Footer & Contact"
      isActivePage={isActivePage}
      fillHeight={false}
      gestureAxisRef={gestureAxisRef}
      resetToken={resetToken}
    />
  );
}
