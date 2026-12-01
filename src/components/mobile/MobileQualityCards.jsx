import React from 'react';
import {
  CheckCircle,
  Droplets,
  ShieldCheck,
  Leaf,
  Compass,
  FileCheck2,
  FlaskConical,
  ClipboardCheck
} from 'lucide-react';
import { RAW_VS_COMMERCIAL_COMPARISON } from '../../data/honeyData';
import InshortsVerticalDeck from '../InshortsVerticalDeck';

const QUALITY_CARDS = [
  { id: 'hero', navLabel: 'Quality & Sourcing' },
  { id: 'pillars', navLabel: 'Three Pillars of Purity' },
  { id: 'testing', navLabel: 'Batch Testing & COA' },
  { id: 'stages', navLabel: '4-Stage QA & Standards' },
  { id: 'comparison', navLabel: 'Raw vs Commercial Honey' }
];

export default function MobileQualityCards({ onOpenEnquiry, onReachEnd, isActivePage, gestureAxisRef, resetToken }) {
  const renderCard = (card) => {
    switch (card.id) {
      case 'hero':
        return (
          <article className="h-full w-full flex flex-col bg-[#FAF7F2]">
            <div className="relative h-[42%] min-h-[175px] w-full shrink-0 overflow-hidden bg-stone-900">
              <img
                src="/images/nature-section-bg.jpg"
                alt="Pristine native Australian forest reserve"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
              <div className="absolute bottom-3 left-4 right-4">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-black/50 backdrop-blur-sm text-[#FAF7F2] border border-white/30 text-xs font-semibold uppercase tracking-wider">
                  Ethical Apiculture &amp; Purity
                </span>
              </div>
            </div>

            <div className="flex-1 min-h-0 px-4 sm:px-5 py-4 flex flex-col justify-between overflow-y-auto" data-card-scroll="true" style={{ touchAction: 'pan-y' }}>
              <div className="space-y-2.5">
                <h1 className="text-2xl font-extrabold text-[#183D32] tracking-tight leading-tight">
                  Quality &amp; Sourcing
                </h1>
                <p className="text-sm text-stone-700 leading-relaxed">
                  Pure, unpasteurised honey harvested ethically from untouched Australian eucalyptus forests and wildflower meadows.
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  onOpenEnquiry &&
                  onOpenEnquiry('Batch Certificate of Analysis (COA) & Spec Pack', 'Wholesale Enquiry')
                }
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-[#183D32] hover:bg-[#102B23] text-white text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors"
              >
                <FileCheck2 className="w-4 h-4 text-[#D49B28]" aria-hidden="true" />
                <span>Request Batch COA &amp; Specs</span>
              </button>
            </div>
          </article>
        );

      case 'pillars':
        return (
          <article className="h-full w-full flex flex-col bg-[#FAF7F2] px-4 sm:px-5 py-4 overflow-y-auto" data-card-scroll="true" style={{ touchAction: 'pan-y' }}>
            <div className="space-y-2.5">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#8E620F] block">
                  Purity Standards
                </span>
                <h2 className="text-xl font-extrabold text-[#183D32]">
                  Three Pillars of Purity
                </h2>
              </div>

              <div className="bg-white p-3.5 rounded-2xl border border-stone-200/90 space-y-1">
                <div className="flex items-center gap-2 text-[#183D32]">
                  <Leaf className="w-4 h-4 text-[#8E620F] shrink-0" aria-hidden="true" />
                  <h3 className="text-sm sm:text-base font-bold">1. Pristine Native Flora</h3>
                </div>
                <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                  Our beekeeping partners harvest in remote Australian eucalyptus reserves, away from urban industrial corridors.
                </p>
              </div>

              <div className="bg-white p-3.5 rounded-2xl border border-stone-200/90 space-y-1">
                <div className="flex items-center gap-2 text-[#183D32]">
                  <Droplets className="w-4 h-4 text-[#8E620F] shrink-0" aria-hidden="true" />
                  <h3 className="text-sm sm:text-base font-bold">2. Cold Gravity Settled</h3>
                </div>
                <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                  Extracted under 40°C (matching natural hive warmth). Never flash-heated, never ultra-filtered—keeping natural pollen and enzyme character intact.
                </p>
              </div>

              <div className="bg-white p-3.5 rounded-2xl border border-stone-200/90 space-y-1">
                <div className="flex items-center gap-2 text-[#183D32]">
                  <ShieldCheck className="w-4 h-4 text-[#8E620F] shrink-0" aria-hidden="true" />
                  <h3 className="text-sm sm:text-base font-bold">3. Zero Added Syrups</h3>
                </div>
                <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
                  Pure floral honey prepared without corn syrup, rice syrup, invert sugar, or artificial flavourings. Batch analytical documentation available on request.
                </p>
              </div>
            </div>
          </article>
        );

      case 'testing':
        return (
          <article className="h-full w-full flex flex-col justify-between bg-[#FAF7F2] px-5 py-4 overflow-y-auto" data-card-scroll="true" style={{ touchAction: 'pan-y' }}>
            <div className="space-y-2.5">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#8E620F] block">
                  Verification &amp; Documentation
                </span>
                <h2 className="text-xl font-extrabold text-[#183D32]">
                  Batch Testing &amp; Food Safety Standards
                </h2>
              </div>

              <div className="bg-white rounded-2xl p-3.5 border border-stone-200/90 space-y-1.5">
                <div className="flex items-center gap-2 text-[#183D32] font-bold text-sm">
                  <FlaskConical className="w-4 h-4 text-[#8E620F]" aria-hidden="true" />
                  <span>Batch Analytical COA</span>
                </div>
                <p className="text-xs text-stone-700">
                  Target Brix &amp; moisture specs, HMF &amp; Diastase enzyme profile, and C3 / C4 sugar-purity screening (upon COA request).
                </p>
              </div>

              <div className="bg-white rounded-2xl p-3.5 border border-stone-200/90 space-y-1.5">
                <div className="flex items-center gap-2 text-[#183D32] font-bold text-sm">
                  <ClipboardCheck className="w-4 h-4 text-[#8E620F]" aria-hidden="true" />
                  <span>FSANZ &amp; Hygienic Packing</span>
                </div>
                <p className="text-xs text-stone-700">
                  Prepared in alignment with FSANZ Standard 2.8.2 guidelines in flint glass jars and virgin food-grade PP pails with tamper-evident seals.
                </p>
              </div>

              <div className="bg-white rounded-2xl p-3.5 border border-stone-200/90 space-y-1.5">
                <div className="flex items-center gap-2 text-[#183D32] font-bold text-sm">
                  <Compass className="w-4 h-4 text-[#8E620F]" aria-hidden="true" />
                  <span>Provenance &amp; Export Documentation</span>
                </div>
                <p className="text-xs text-stone-700">
                  Regional Eastern Australian floral lot coding, domestic biosecurity guidance, Certificate of Origin &amp; Phytosanitary docs (subject to confirmation).
                </p>
              </div>
            </div>
          </article>
        );

      case 'stages':
        return (
          <article className="h-full w-full flex flex-col bg-[#FAF7F2] px-5 py-4 overflow-y-auto" data-card-scroll="true" style={{ touchAction: 'pan-y' }}>
            <div className="space-y-2.5">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#8E620F] block">
                  Hive-to-Dispatch Controls
                </span>
                <h2 className="text-xl font-extrabold text-[#183D32]">
                  Four-Stage Quality Assurance
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {[
                  { stage: '01', title: 'Apiary Lot Coding', desc: 'Harvest origin & varietal recorded at extraction.' },
                  { stage: '02', title: 'Cold Settling (<40°C)', desc: 'Preserves natural pollen & enzyme character.' },
                  { stage: '03', title: 'Batch COA Prep', desc: 'Analytical COA prepared upon buyer request.' },
                  { stage: '04', title: 'Tamper-Evident', desc: 'Sealed in flint glass or food-grade pails/drums.' }
                ].map((step) => (
                  <div key={step.stage} className="bg-white rounded-2xl p-3 border border-stone-200/80 space-y-1">
                    <span className="text-xs font-mono font-bold text-[#8E620F]">STAGE {step.stage}</span>
                    <h3 className="text-sm font-bold text-[#183D32] leading-snug">{step.title}</h3>
                    <p className="text-xs text-stone-600 leading-snug">{step.desc}</p>
                  </div>
                ))}
              </div>

              <div className="bg-white rounded-2xl p-3.5 border border-[#D49B28]/40 space-y-1">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#183D32]">
                  Certification &amp; Lab Evidence Status
                </h3>
                <p className="text-xs text-stone-700 leading-relaxed">
                  Third-party B-QUAL Australia Certified Member status, HACCP certificates, Organic accreditations, and formal FSANZ audit PDFs are <strong>not claimed</strong> without company evidence. Individual batch COAs and export permits are supplied on confirmation.
                </p>
              </div>
            </div>
          </article>
        );

      case 'comparison':
        return (
          <article className="h-full w-full flex flex-col bg-[#FAF7F2] px-4 sm:px-5 py-4 overflow-y-auto" data-card-scroll="true" style={{ touchAction: 'pan-y' }}>
            <div className="space-y-2.5">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#8E620F] block">
                  The Difference You Can Taste
                </span>
                <h2 className="text-xl font-extrabold text-[#183D32]">
                  Raw Forest Honey vs. Commercial Honey
                </h2>
              </div>

              <div className="space-y-2">
                {RAW_VS_COMMERCIAL_COMPARISON.map((row, idx) => (
                  <div key={idx} className="bg-white rounded-2xl p-3 border border-stone-200/90 space-y-1.5">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#183D32]">
                      {row.feature}
                    </div>
                    <div className="flex items-start gap-2 text-xs text-[#183D32] font-medium bg-[#EEF3EB] rounded-xl px-2.5 py-1.5">
                      <CheckCircle className="w-3.5 h-3.5 text-[#8E620F] shrink-0 mt-0.5" aria-hidden="true" />
                      <span><strong>YSSP Raw:</strong> {row.raw}</span>
                    </div>
                    <div className="text-xs text-stone-600 px-2.5">
                      <strong>Commercial:</strong> {row.commercial}
                    </div>
                  </div>
                ))}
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
      cards={QUALITY_CARDS}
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
