import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  Droplets,
  Package,
  Leaf,
  Clock,
  UtensilsCrossed
} from 'lucide-react';
import { HONEY_PRODUCTS, HONEY_RECIPES } from '../../data/honeyData';
import InshortsVerticalDeck from '../InshortsVerticalDeck';

const HOME_CARDS = [
  { id: 'hero', navLabel: 'Home • Overview' },
  { id: 'story', navLabel: 'Honey With Nature' },
  { id: 'jars', navLabel: 'Single-Origin Honey' },
  { id: 'comb-bulk', navLabel: 'Comb & Bulk Supply' },
  { id: 'work-1', navLabel: 'Sourcing & Extraction' },
  { id: 'work-2', navLabel: 'Bottling & Dispatch' },
  { id: 'recipes', navLabel: 'Recipes & Pairings' },
  { id: 'wholesale', navLabel: 'Wholesale & Trade' }
];

export default function MobileHomeCards({ onOpenEnquiry, onReachEnd, isActivePage, gestureAxisRef, resetToken }) {
  const renderCard = (card) => {
    switch (card.id) {
      case 'hero':
        return (
          <article className="h-full w-full flex flex-col bg-[#FAF7F2]">
            <div className="relative h-[31%] min-h-[140px] max-h-[225px] w-full shrink-0 overflow-hidden bg-[#F4EEDF]">
              <img
                src="/images/honey-hero-drip.jpg"
                alt="Golden raw Australian honey dripping from wooden dipper into glass jar"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#102B23]/90 via-[#102B23]/55 to-transparent px-4 py-2 flex items-center justify-between gap-2 text-white">
                <span className="text-xs font-semibold truncate">
                  Australian Eucalyptus &amp; Wildflower
                </span>
                <span className="text-xs font-bold text-[#D49B28] bg-[#102B23] px-2.5 py-0.5 rounded shrink-0">
                  100% Pure
                </span>
              </div>
            </div>

            <div className="flex-1 min-h-0 px-4 sm:px-5 py-3.5 flex flex-col justify-between overflow-y-auto" data-card-scroll="true" style={{ touchAction: 'pan-y' }}>
              <div className="space-y-2">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#E3EADF] text-[#183D32] text-xs font-semibold">
                  100% Pure Australian Raw Honey
                </span>

                <h1 className="text-[22px] sm:text-2xl font-extrabold text-[#183D32] tracking-tight leading-[1.18]">
                  Pure Australian Honey.{' '}
                  <span className="text-[#8E620F] block">
                    Raw, Unheated &amp; Untouched.
                  </span>
                </h1>

                <p className="text-sm text-stone-700 leading-relaxed font-normal">
                  Cold-extracted under 40°C directly from pristine native eucalyptus forests and coastal wildflower sanctuaries across Australia. Never heated, never blended with syrups.
                </p>
              </div>

              <div className="space-y-2.5 pt-2">
                <div className="grid grid-cols-3 gap-2 py-2 border-y border-stone-200/90 text-center">
                  <div>
                    <div className="text-base font-extrabold text-[#183D32]">100%</div>
                    <div className="text-xs text-stone-600 font-medium">Raw &amp; Unheated</div>
                  </div>
                  <div>
                    <div className="text-base font-extrabold text-[#183D32]">&lt; 40°C</div>
                    <div className="text-xs text-stone-600 font-medium">Cold Extracted</div>
                  </div>
                  <div>
                    <div className="text-base font-extrabold text-[#183D32]">Zero</div>
                    <div className="text-xs text-stone-600 font-medium">Added Syrups</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <Link
                    to="/products"
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full bg-[#183D32] text-white hover:bg-[#102B23] text-xs font-bold tracking-wide transition-colors"
                  >
                    <span>Honey Range</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#D49B28]" aria-hidden="true" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry && onOpenEnquiry('Hero Wholesale CTA')}
                    className="inline-flex items-center justify-center py-2.5 px-3 rounded-full bg-white text-[#183D32] border border-stone-300 hover:bg-stone-100 text-xs font-bold tracking-wide transition-colors cursor-pointer"
                  >
                    Wholesale Enquiry
                  </button>
                </div>
              </div>
            </div>
          </article>
        );

      case 'story':
        return (
          <article className="h-full w-full flex flex-col bg-[#FAF7F2]">
            <div className="relative h-[34%] min-h-[150px] max-h-[240px] w-full shrink-0 overflow-hidden bg-white">
              <img
                src="/images/product-wild-forest.jpg"
                alt="Pure Raw Forest Honey Jar in natural setting"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex-1 min-h-0 px-5 py-4 flex flex-col justify-between overflow-y-auto" data-card-scroll="true" style={{ touchAction: 'pan-y' }}>
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-widest text-[#8E620F] block">
                  The Story of Honey Begins with Nature
                </span>
                <h2 className="text-2xl font-extrabold text-[#183D32] tracking-tight leading-tight">
                  HONEY WITH NATURE
                </h2>
                <p className="text-sm text-stone-700 leading-relaxed font-normal">
                  Pure honey should remain just as nature intended: raw, unpasteurised, and unblended. Sourced from Australian native eucalyptus and wildflower bushland, our honey is cold-extracted below 40°C to preserve natural pollen, enzymes, and delicate floral aromas.
                </p>
                <p className="text-sm text-stone-600 leading-relaxed font-normal">
                  Zero added sugar, zero artificial processing—simply pure nectar bottled into sustainable glass jars and food-grade commercial supply pails.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-2">
                <Link
                  to="/products"
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full bg-[#183D32] text-white hover:bg-[#102B23] text-xs font-bold tracking-wide transition-colors"
                >
                  <span>Explore Range</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#D49B28]" aria-hidden="true" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center py-2.5 px-3 rounded-full bg-white text-[#183D32] border border-stone-300 hover:bg-stone-100 text-xs font-bold tracking-wide transition-colors"
                >
                  Bulk Supply
                </Link>
              </div>
            </div>
          </article>
        );

      case 'jars':
        return (
          <article className="h-full w-full flex flex-col bg-[#FAF7F2]">
            <div className="relative h-[28%] min-h-[125px] max-h-[200px] w-full shrink-0 overflow-hidden bg-white">
              <img
                src="/images/product-eucalyptus.jpg"
                alt="Single-origin raw Australian eucalyptus honey"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex-1 min-h-0 px-4 sm:px-5 py-3.5 flex flex-col justify-between overflow-y-auto" data-card-scroll="true" style={{ touchAction: 'pan-y' }}>
              <div className="space-y-2.5">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#8E620F] block">
                    Pure Natural Harvests
                  </span>
                  <h2 className="text-xl font-extrabold text-[#183D32] tracking-tight leading-tight">
                    Our Raw Australian Honey Range
                  </h2>
                </div>

                <div className="space-y-2">
                  {HONEY_PRODUCTS.slice(0, 3).map((honey) => (
                    <Link
                      key={honey.id}
                      to={`/products/${honey.id}`}
                      className="flex items-center justify-between gap-3 p-2.5 rounded-2xl bg-white border border-stone-200/90 hover:border-[#D49B28] transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-11 h-11 rounded-xl overflow-hidden bg-[#F4EEDF] border border-stone-200/80 shrink-0">
                          <img
                            src={honey.image}
                            alt={honey.name}
                            className="w-full h-full object-cover object-center"
                          />
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-sm font-bold text-[#183D32] truncate">{honey.name}</h3>
                          <p className="text-xs text-stone-600 truncate">
                            {honey.packSizes.slice(0, 3).join(' • ')}
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#8E620F] shrink-0" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>

              <Link
                to="/products"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-5 rounded-full bg-[#183D32] text-white hover:bg-[#102B23] text-xs font-bold tracking-wide transition-colors"
              >
                <span>View Full Informational Catalogue</span>
                <ArrowRight className="w-4 h-4 text-[#D49B28]" aria-hidden="true" />
              </Link>
            </div>
          </article>
        );

      case 'comb-bulk':
        return (
          <article className="h-full w-full flex flex-col bg-[#FAF7F2]">
            <div className="relative h-[28%] min-h-[120px] max-h-[210px] w-full shrink-0 overflow-hidden bg-stone-100">
              <img
                src="/images/product-raw-comb.jpg"
                alt="100% Raw Cut Honeycomb"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex-1 min-h-0 px-4 sm:px-5 py-3.5 flex flex-col justify-between overflow-y-auto" data-card-scroll="true" style={{ touchAction: 'pan-y' }}>
              <div className="space-y-2.5">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#8E620F] block">
                    Artisan Comb &amp; Food-Service Supply
                  </span>
                  <h2 className="text-xl font-extrabold text-[#183D32] tracking-tight leading-tight">
                    Raw Honeycomb &amp; Commercial Bulk
                  </h2>
                </div>

                <div className="space-y-2">
                  {HONEY_PRODUCTS.slice(3, 5).map((honey) => (
                    <Link
                      key={honey.id}
                      to={`/products/${honey.id}`}
                      className="flex items-center gap-3 p-3 rounded-2xl bg-white border border-stone-200/90 hover:border-[#D49B28] transition-colors"
                    >
                      <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#F4EEDF] border border-stone-200/80 shrink-0">
                        <img
                          src={honey.image}
                          alt={honey.name}
                          className="w-full h-full object-cover object-center"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="text-sm font-bold text-[#183D32] truncate">{honey.name}</h3>
                          <ArrowRight className="w-4 h-4 text-[#8E620F] shrink-0" aria-hidden="true" />
                        </div>
                        <p className="text-xs font-semibold text-[#8E620F] mt-0.5 truncate">{honey.subtitle}</p>
                        <p className="text-xs text-stone-600 mt-0.5 truncate">
                          {honey.packSizes.slice(0, 3).join(' • ')}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              <Link
                to="/services"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-5 rounded-full bg-[#183D32] text-white hover:bg-[#102B23] text-xs font-bold tracking-wide transition-colors"
              >
                <span>Explore Wholesale &amp; Bulk Services</span>
                <ArrowRight className="w-4 h-4 text-[#D49B28]" aria-hidden="true" />
              </Link>
            </div>
          </article>
        );

      case 'work-1':
        return (
          <article className="h-full w-full flex flex-col bg-[#FAF7F2]">
            <div className="relative h-[26%] min-h-[115px] max-h-[200px] w-full shrink-0 overflow-hidden bg-stone-100">
              <img
                src="/images/sourcing-apiary.jpg"
                alt="Australian native eucalyptus apiaries"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex-1 min-h-0 px-5 py-3.5 flex flex-col justify-between overflow-y-auto" data-card-scroll="true" style={{ touchAction: 'pan-y' }}>
              <div className="space-y-2.5">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#8E620F] block">
                    How We Work • Stages 01–02
                  </span>
                  <h2 className="text-xl font-extrabold text-[#183D32] tracking-tight leading-tight">
                    Ethical Sourcing &amp; Cold Extraction
                  </h2>
                </div>

                <div className="space-y-2">
                  <div className="p-3 rounded-2xl bg-white border border-stone-200/90 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#8E620F]">
                        01 • Native Apiaries
                      </span>
                      <Leaf className="w-4 h-4 text-[#183D32]" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-bold text-[#183D32]">Ethical Hive Sourcing</h3>
                    <p className="text-sm text-stone-700 leading-snug">
                      Bees forage freely across protected Australian eucalyptus bushland. Hives are managed ethically with ample reserves left for colony welfare.
                    </p>
                  </div>

                  <div className="p-3 rounded-2xl bg-white border border-stone-200/90 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#8E620F]">
                        02 • Cold Extraction
                      </span>
                      <Droplets className="w-4 h-4 text-[#183D32]" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-bold text-[#183D32]">Gravity Settling &lt; 40°C</h3>
                    <p className="text-sm text-stone-700 leading-snug">
                      Extracted at natural hive temperature without artificial heating or micro-filtration, keeping living enzymes and natural pollen intact.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </article>
        );

      case 'work-2':
        return (
          <article className="h-full w-full flex flex-col bg-[#FAF7F2]">
            <div className="relative h-[24%] min-h-[105px] max-h-[190px] w-full shrink-0 overflow-hidden bg-stone-100">
              <img
                src="/images/product-bulk-pails.jpg"
                alt="Hygienic flint glass jars and commercial food-grade honey pails"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex-1 min-h-0 px-5 py-3.5 flex flex-col justify-between overflow-y-auto" data-card-scroll="true" style={{ touchAction: 'pan-y' }}>
              <div className="space-y-2">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#8E620F] block">
                    How We Work • Stages 03–04
                  </span>
                  <h2 className="text-xl font-extrabold text-[#183D32] tracking-tight leading-tight">
                    Bottling &amp; Traceable Dispatch
                  </h2>
                </div>

                <div className="space-y-2">
                  <div className="p-3 rounded-2xl bg-white border border-stone-200/90 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#8E620F]">
                        03 • Clean Packaging
                      </span>
                      <Package className="w-4 h-4 text-[#183D32]" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-bold text-[#183D32]">Hygienic Bottling</h3>
                    <p className="text-sm text-stone-700 leading-snug">
                      Poured into flint glass jars for table enjoyment and tamper-evident food-grade pails &amp; drums for commercial wholesale supply.
                    </p>
                  </div>

                  <div className="p-3 rounded-2xl bg-white border border-stone-200/90 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#8E620F]">
                        04 • Sydney Dispatch
                      </span>
                      <ShieldCheck className="w-4 h-4 text-[#183D32]" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-bold text-[#183D32]">Traceable Delivery</h3>
                    <p className="text-sm text-stone-700 leading-snug">
                      Prepared with Certificate of Analysis (COA) batch documentation available on request and dispatched from Sydney, Australia.
                    </p>
                  </div>
                </div>
              </div>

              <Link
                to="/services"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-5 rounded-full bg-[#183D32] text-white hover:bg-[#102B23] text-xs font-bold tracking-wide transition-colors"
              >
                <span>Explore Commercial Services &amp; Bulk Supply</span>
                <ArrowRight className="w-4 h-4 text-[#D49B28]" aria-hidden="true" />
              </Link>
            </div>
          </article>
        );

      case 'recipes':
        return (
          <article className="h-full w-full flex flex-col bg-[#FAF7F2]">
            <div className="relative h-[22%] min-h-[95px] max-h-[175px] w-full shrink-0 overflow-hidden bg-stone-100">
              <img
                src="/images/product-wildflower.jpg"
                alt="Raw Australian wildflower blossom honey"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex-1 min-h-0 px-5 py-3 flex flex-col justify-between overflow-y-auto" data-card-scroll="true" style={{ touchAction: 'pan-y' }}>
              <div className="space-y-2">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#8E620F] block">
                    Culinary &amp; Daily Rituals
                  </span>
                  <h2 className="text-xl font-extrabold text-[#183D32] tracking-tight leading-tight">
                    Honey Recipes &amp; Pairings
                  </h2>
                </div>

                <div className="space-y-1.5">
                  {HONEY_RECIPES.map((recipe) => (
                    <div
                      key={recipe.id}
                      className="p-2.5 rounded-2xl bg-white border border-stone-200/90 space-y-0.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-sm font-bold text-[#183D32] leading-snug truncate">
                          {recipe.title}
                        </h3>
                        <span className="text-xs font-semibold text-[#8E620F] shrink-0">
                          {recipe.tag}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-stone-600 font-medium">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3 h-3 text-[#8E620F]" aria-hidden="true" />
                          {recipe.time}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <UtensilsCrossed className="w-3 h-3 text-[#8E620F]" aria-hidden="true" />
                          {recipe.serves}
                        </span>
                      </div>
                      <p className="text-xs text-stone-700 leading-snug line-clamp-2">
                        {recipe.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <Link
                to="/quality"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-5 rounded-full bg-white text-[#183D32] border border-stone-300 hover:bg-stone-100 text-xs font-bold tracking-wide transition-colors"
              >
                <span>Read Purity &amp; Handling Guide</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        );

      case 'wholesale':
        return (
          <article className="h-full w-full flex flex-col bg-[#183D32] text-white">
            <div className="relative h-[24%] min-h-[105px] max-h-[190px] w-full shrink-0 overflow-hidden bg-[#102B23]">
              <img
                src="/images/nature-section-bg.jpg"
                alt="Pristine native Australian eucalyptus forest reserve"
                className="w-full h-full object-cover opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#183D32] via-[#183D32]/30 to-transparent" />
            </div>

            <div className="flex-1 min-h-0 px-5 py-3.5 flex flex-col justify-between overflow-y-auto" data-card-scroll="true" style={{ touchAction: 'pan-y' }}>
              <div className="space-y-2">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#D49B28]">
                  <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Wholesale &amp; Bulk Supply</span>
                </span>

                <h2 className="text-xl font-extrabold tracking-tight leading-snug text-white">
                  Supplying Retailers, Bakeries &amp; Export Partners Across Australia
                </h2>

                <p className="text-sm text-[#FAF7F2]/90 font-normal leading-relaxed">
                  From master cartons of flint glass jars to 14kg/28kg food-service pails, 300kg lined export drums, and 1,400kg IBC totes—commercial consignments are prepared from Sydney with Batch Certificate of Analysis (COA) documentation available on request (subject to company confirmation) and aligned with FSANZ Standard 2.8.2 pure honey guidelines.
                </p>
              </div>

              <div className="space-y-2 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenEnquiry && onOpenEnquiry('Mobile Wholesale Trade Card')}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-[#D49B28] hover:bg-[#E5A83B] text-[#102B23] text-xs font-bold uppercase tracking-wider shadow-sm transition-colors cursor-pointer"
                >
                  <span>Wholesale Enquiry</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <div className="grid grid-cols-2 gap-2.5">
                  <Link
                    to="/services"
                    className="inline-flex items-center justify-center py-2.5 px-3 rounded-full bg-[#102B23] hover:bg-[#1F4C3F] text-white border border-[#295F50] text-xs font-bold tracking-wide transition-colors"
                  >
                    Bulk Services
                  </Link>
                  <Link
                    to="/quality"
                    className="inline-flex items-center justify-center py-2.5 px-3 rounded-full bg-[#102B23] hover:bg-[#1F4C3F] text-white border border-[#295F50] text-xs font-bold tracking-wide transition-colors"
                  >
                    Quality &amp; Testing
                  </Link>
                </div>
              </div>
            </div>
          </article>
        );

      default:
        return null;
    }
  };

  return (
    <InshortsVerticalDeck
      cards={HOME_CARDS}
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
