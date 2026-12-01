import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Droplets, Package, SlidersHorizontal } from 'lucide-react';
import { HONEY_PRODUCTS } from '../../data/honeyData';
import InshortsVerticalDeck from '../InshortsVerticalDeck';

const REGIONAL_ORIGINS_SUMMARY = [
  {
    region: 'Eastern Australia',
    fullOrigin: 'Native Forest Reserves, Eastern Australia',
    productId: 'wild-forest-honey',
    suggestedUse: 'Full-bodied raw table & culinary honey (seasonal harvest calendar awaiting company confirmation).'
  },
  {
    region: 'Riverina Basin',
    fullOrigin: 'Riverina Basin & Western Slopes, Australia',
    productId: 'pure-eucalyptus-honey',
    suggestedUse: 'Gourmet kitchens, daily tea service, and hospitality chefs (smooth flow resisting crystallisation).'
  },
  {
    region: 'Coastal Valleys NSW',
    fullOrigin: 'Coastal Valleys, New South Wales',
    productId: 'wildflower-blossom-honey',
    suggestedUse: 'Daily breakfast, fruit bowls, and herbal teas.'
  }
];

const CATEGORIES = [
  { id: 'all', label: 'All Varieties' },
  { id: 'wild-forest', label: 'Wild Forest' },
  { id: 'eucalyptus', label: 'Single-Origin Eucalyptus' },
  { id: 'wildflower', label: 'Wildflower Blossom' },
  { id: 'comb', label: 'Raw Honeycomb' },
  { id: 'bulk', label: 'Commercial Bulk' }
];

export default function MobileProductsCards({ onOpenEnquiry, onReachEnd, isActivePage, gestureAxisRef, resetToken }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [jumpRequest, setJumpRequest] = useState(null);

  useEffect(() => {
    if (resetToken) setJumpRequest(null);
  }, [resetToken]);

  const filteredProducts = useMemo(
    () =>
      activeCategory === 'all'
        ? HONEY_PRODUCTS
        : HONEY_PRODUCTS.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  const cards = useMemo(() => {
    const productCards = filteredProducts.map((p) => ({
      id: `product-${p.id}`,
      type: 'product',
      product: p,
      navLabel: p.name
    }));

    return [
      { id: 'overview', type: 'overview', navLabel: 'Our Pure Honey Range' },
      ...productCards,
      { id: 'origins', type: 'origins', navLabel: 'Regional Floral Origins' },
      { id: 'guidance', type: 'guidance', navLabel: 'Storage & Format Guidance' }
    ];
  }, [filteredProducts]);

  const handleSelectCategory = (catId) => {
    setActiveCategory(catId);
    // Jump straight to the first filtered product card when picking a specific category
    if (catId !== 'all') {
      setJumpRequest({ index: 1, key: Date.now() });
    }
  };

  const renderCard = (card) => {
    if (card.type === 'overview') {
      return (
        <article className="h-full w-full flex flex-col bg-[#FAF7F2]">
          <div className="relative h-[34%] min-h-[150px] w-full shrink-0 overflow-hidden bg-stone-900">
            <img
              src="/images/hero-products-bg.jpg"
              alt="Australian raw honey harvest and honeycomb jars"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
            <div className="absolute bottom-3 left-4 right-4">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-black/50 backdrop-blur-sm text-[#FAF7F2] border border-white/30 text-xs font-semibold uppercase tracking-wider">
                100% Raw Australian Harvests
              </span>
            </div>
          </div>

          <div className="flex-1 min-h-0 px-4 sm:px-5 py-4 flex flex-col justify-between overflow-y-auto" data-card-scroll="true" style={{ touchAction: 'pan-y' }}>
            <div className="space-y-2.5">
              <h1 className="text-2xl font-extrabold text-[#183D32] tracking-tight leading-tight">
                Our Pure Honey Range
              </h1>
              <p className="text-sm text-stone-700 leading-relaxed">
                Unpasteurised single-origin eucalyptus, dark forest nectars, and fresh raw cut honeycomb. Available in artisan glass jars and commercial food service pails.
              </p>

              <div className="pt-1 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#183D32]">
                  <SlidersHorizontal className="w-4 h-4 text-[#8E620F]" aria-hidden="true" />
                  <span>Filter Varieties ({filteredProducts.length}):</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {CATEGORIES.map((cat) => {
                    const count =
                      cat.id === 'all'
                        ? HONEY_PRODUCTS.length
                        : HONEY_PRODUCTS.filter((p) => p.category === cat.id).length;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => handleSelectCategory(cat.id)}
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                          activeCategory === cat.id
                            ? 'bg-[#183D32] text-white shadow-2xs'
                            : 'bg-white text-stone-700 border border-stone-300 hover:bg-stone-100'
                        }`}
                      >
                        {cat.label} ({count})
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setJumpRequest({ index: 1, key: Date.now() })}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-5 rounded-full bg-[#183D32] hover:bg-[#102B23] text-white text-xs font-bold tracking-wide cursor-pointer transition-colors"
            >
              <span>Browse Honey Cards</span>
              <ArrowRight className="w-4 h-4 text-[#D49B28]" aria-hidden="true" />
            </button>
          </div>
        </article>
      );
    }

    if (card.type === 'product') {
      const product = card.product;
      return (
        <article className="h-full w-full flex flex-col bg-[#FAF7F2]">
          <div className="relative h-[34%] min-h-[148px] max-h-[220px] w-full shrink-0 overflow-hidden bg-[#F4EEDF]">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/15 pointer-events-none" />
            <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide bg-white/95 text-[#183D32] border border-stone-200/90 shadow-xs">
              {product.categoryLabel}
            </span>
          </div>

          <div className="flex-1 min-h-0 px-4 sm:px-5 py-3.5 flex flex-col justify-between overflow-y-auto" data-card-scroll="true" style={{ touchAction: 'pan-y' }}>
            <div className="space-y-2">
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#183D32] tracking-tight leading-tight">
                  {product.name}
                </h2>
                <p className="text-xs sm:text-sm font-semibold text-[#8E620F] mt-0.5">{product.subtitle}</p>
              </div>
              <p className="text-sm text-stone-700 leading-relaxed line-clamp-3">{product.description}</p>
              <div className="p-3 rounded-2xl bg-white border border-stone-200/90 text-xs text-stone-700 divide-y divide-stone-100">
                <div className="pb-1.5 flex items-baseline gap-2">
                  <span className="font-bold text-[#183D32] shrink-0">Origin:</span>
                  <span className="truncate">{product.origin}</span>
                </div>
                <div className="pt-1.5">
                  <span className="font-bold text-[#183D32]">Formats: </span>
                  <span>{product.packSizes.join(' • ')}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-2.5">
              <Link
                to={`/products/${product.id}`}
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full bg-[#183D32] text-white hover:bg-[#102B23] text-xs font-bold tracking-wide transition-colors"
              >
                <span>View Details</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#D49B28]" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={() => onOpenEnquiry && onOpenEnquiry(`${product.name} (${product.packSizes[0]})`)}
                className="inline-flex items-center justify-center py-2.5 px-3 rounded-full bg-[#D49B28] hover:bg-[#E5A83B] text-[#102B23] text-xs font-bold tracking-wide transition-colors cursor-pointer"
              >
                Enquire
              </button>
            </div>
          </div>
        </article>
      );
    }

    if (card.type === 'origins') {
      return (
        <article className="h-full w-full flex flex-col justify-between bg-[#FAF7F2] px-5 py-4 overflow-y-auto" data-card-scroll="true" style={{ touchAction: 'pan-y' }}>
          <div className="space-y-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#8E620F] block mb-1">
                Australian Terroir
              </span>
              <h2 className="text-2xl font-extrabold text-[#183D32]">
                Regional Floral Origins Overview
              </h2>
            </div>

            <div className="space-y-2.5">
              {REGIONAL_ORIGINS_SUMMARY.map((entry) => {
                const product = HONEY_PRODUCTS.find((p) => p.id === entry.productId);
                if (!product) return null;
                return (
                  <Link
                    key={entry.region}
                    to={`/products/${product.id}`}
                    className="block bg-white rounded-2xl p-3.5 border border-stone-200/90 hover:border-[#D49B28] transition-colors space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#8E620F]">
                        <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{entry.region}</span>
                      </span>
                      <span className="text-xs font-semibold text-[#183D32]">{product.color}</span>
                    </div>
                    <h3 className="text-sm font-bold text-[#183D32]">{entry.fullOrigin}</h3>
                    <p className="text-xs text-stone-600">{product.floralSource}</p>
                  </Link>
                );
              })}
            </div>

            <p className="text-xs text-stone-600">
              Note: Exact harvest seasons, flowering calendars, seasonal availability windows, and specific apiary coordinates are not published and await company confirmation.
            </p>
          </div>
        </article>
      );
    }

    return (
      <article className="h-full w-full flex flex-col justify-between bg-[#FAF7F2] px-5 py-4 overflow-y-auto" data-card-scroll="true" style={{ touchAction: 'pan-y' }}>
        <div className="space-y-3">
          <div className="bg-white rounded-2xl p-4 border border-stone-200/90 flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FAF7F2] border border-[#D49B28]/40 flex items-center justify-center shrink-0">
              <Droplets className="w-5 h-5 text-[#8E620F]" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <h2 className="text-base font-bold text-[#183D32]">
                Natural Crystallisation &amp; Raw Care
              </h2>
              <p className="text-xs text-stone-600 leading-relaxed">
                Unheated, raw honey may naturally crystallise over time—a hallmark of intact natural glucose and bee pollen. Store sealed at ambient room temperature away from direct sunlight; gently stand the jar in warm water below 40°C if liquid flow is preferred.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 border border-stone-200/90 flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FAF7F2] border border-[#D49B28]/40 flex items-center justify-center shrink-0">
              <Package className="w-5 h-5 text-[#8E620F]" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <h2 className="text-base font-bold text-[#183D32]">
                Retail Jars vs. Commercial Bulk &amp; Biosecurity
              </h2>
              <p className="text-xs text-stone-600 leading-relaxed">
                Varieties are offered in recyclable flint glass jars (225g–1kg) where listed, and food-grade 14kg/28kg pails or 300kg export drums for commercial buyers. Dispatches from Sydney are prepared in alignment with FSANZ Standard 2.8.2 pure honey guidelines.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-[#183D32] text-white rounded-2xl p-4 space-y-2.5">
          <h3 className="text-base font-bold">
            Looking for Bulk Food Service Pails or Private Label?
          </h3>
          <Link
            to="/services"
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-5 rounded-full bg-[#D49B28] hover:bg-[#E5A83B] text-[#102B23] font-bold text-xs uppercase tracking-wider"
          >
            <span>Explore Wholesale &amp; Bulk Formats</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </article>
    );
  };

  return (
    <InshortsVerticalDeck
      cards={cards}
      renderCard={renderCard}
      onReachEnd={onReachEnd}
      endActionLabel="View Footer & Contact"
      jumpRequest={jumpRequest}
      isActivePage={isActivePage}
      fillHeight={false}
      gestureAxisRef={gestureAxisRef}
      resetToken={resetToken}
    />
  );
}
