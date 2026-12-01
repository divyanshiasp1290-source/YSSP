import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle,
  ShieldCheck,
  Droplets,
  FileCheck2,
  Boxes,
  Send,
  AlertCircle,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import {
  SERVICES_DATA,
  COMMERCIAL_CAPABILITIES,
  PACKAGING_MATRIX
} from '../../data/servicesData';
import { BRAND_INFO, FAQS_SIMPLE } from '../../data/honeyData';
import { validateAbnOrAcn } from '../../utils/abnValidation';
import InshortsVerticalDeck from '../InshortsVerticalDeck';

const SERVICES_CARDS = [
  { id: 'hero', navLabel: 'Commercial B2B & Wholesale' },
  { id: 'divisions', navLabel: 'Primary Honey Services' },
  { id: 'matrix', navLabel: 'Packaging & Supply Matrix' },
  { id: 'export', navLabel: 'Export Terms & Container Loads' },
  { id: 'journey', navLabel: 'How We Partner' },
  { id: 'form', navLabel: 'Wholesale Account & Enquiry' },
  { id: 'faq', navLabel: 'Trade Ordering FAQ' }
];

export default function MobileServicesCards({ onReachEnd, isActivePage, gestureAxisRef, resetToken }) {
  const [jumpRequest, setJumpRequest] = useState(null);

  useEffect(() => {
    if (resetToken) setJumpRequest(null);
  }, [resetToken]);
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    abnAcn: '',
    businessSector: 'Retail Stockist',
    email: '',
    phone: '',
    honeyVariety: 'Raw Wild Forest Honey',
    packagingFormat: 'Food Service Pails',
    estimatedQuantity: '1 to 2 Pallets (~1–2T)',
    orderCadence: 'Monthly / Standing Supply',
    requestSample: false,
    message: ''
  });
  const [formErrors, setFormErrors] = useState({});
  const [errorSummary, setErrorSummary] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submissionRef, setSubmissionRef] = useState('');
  const [openTradeFaq, setOpenTradeFaq] = useState(0);

  const primaryServices = SERVICES_DATA.filter((s) =>
    ['wholesale-honey-supply', 'bulk-honey-supply', 'honey-export'].includes(s.id)
  );

  const jumpToCard = (index) => {
    setJumpRequest({ index, key: Date.now() });
  };

  const handleSelectFormatFromMatrix = (row) => {
    let defaultQty = '1 to 2 Pallets (~1–2T)';
    if (row.format === 'Retail Glass Jars') {
      defaultQty = 'Master Cartons (6 to 24 units)';
    }
    const formatSizes = row.sizes ? ` (${row.sizes})` : '';
    const packagingType = row.packagingType ? ` [Packaging: ${row.packagingType}]` : '';
    const minOrderText = row.minOrder ? ` [Standard Min Order: ${row.minOrder}]` : '';

    setFormData((prev) => ({
      ...prev,
      packagingFormat: row.format,
      estimatedQuantity: defaultQty,
      message: `Enquiring for ${row.format}${formatSizes}.${packagingType}${minOrderText}.\nDelivery destination city & required lead time: `
    }));
    jumpToCard(5);
  };

  const validateForm = () => {
    const errs = {};
    if (!formData.fullName.trim()) errs.fullName = 'Full name is required';
    const abnResult = validateAbnOrAcn(formData.abnAcn);
    if (!abnResult.valid) errs.abnAcn = abnResult.error;
    if (!formData.email.trim()) {
      errs.email = 'Business email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please enter a valid email address';
    }
    if (!formData.phone.trim()) errs.phone = 'Phone number is required';
    if (!formData.message.trim()) errs.message = 'Please provide details on your supply requirements';
    setFormErrors(errs);
    const count = Object.keys(errs).length;
    setErrorSummary(
      count > 0
        ? `Please correct the ${count} highlighted field${count > 1 ? 's' : ''} below.`
        : ''
    );
    return count === 0;
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      const ref = `YSSP-B2B-${Math.floor(100000 + Math.random() * 900000)}`;
      setSubmissionRef(ref);
      setIsSubmitted(true);
    }
  };

  const renderCard = (card) => {
    switch (card.id) {
      case 'hero':
        return (
          <article className="h-full w-full flex flex-col bg-[#FAF7F2]">
            <div className="relative h-[32%] min-h-[140px] w-full shrink-0 overflow-hidden bg-stone-900">
              <img
                src="/images/sourcing-apiary.jpg"
                alt="Australian commercial apiaries and native eucalyptus forest"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
              <div className="absolute bottom-3 left-4 right-4">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-black/50 backdrop-blur-sm text-[#FAF7F2] border border-white/30 text-xs font-semibold uppercase tracking-wider">
                  Commercial B2B &amp; Wholesale Supply
                </span>
              </div>
            </div>

            <div className="flex-1 min-h-0 px-5 py-4 flex flex-col justify-between overflow-y-auto" data-card-scroll="true" style={{ touchAction: 'pan-y' }}>
              <div className="space-y-2.5">
                <h1 className="text-2xl font-extrabold text-[#183D32] tracking-tight leading-tight">
                  Wholesale, Bulk Supply &amp; Export Services
                </h1>
                <p className="text-sm text-stone-700 leading-relaxed">
                  Supplying 100% pure, unpasteurised Australian raw honey to specialty grocers, commercial food manufacturers, culinary kitchens, and export distributors.
                </p>
                <div className="grid grid-cols-2 gap-2 pt-1">
                  {COMMERCIAL_CAPABILITIES.map((cap, idx) => (
                    <div key={idx} className="p-2.5 rounded-xl bg-white border border-stone-200/90 flex items-center gap-2">
                      {idx === 0 && <ShieldCheck className="w-4 h-4 text-[#183D32] shrink-0" aria-hidden="true" />}
                      {idx === 1 && <Droplets className="w-4 h-4 text-[#8E620F] shrink-0" aria-hidden="true" />}
                      {idx === 2 && <FileCheck2 className="w-4 h-4 text-[#183D32] shrink-0" aria-hidden="true" />}
                      {idx === 3 && <Boxes className="w-4 h-4 text-[#8E620F] shrink-0" aria-hidden="true" />}
                      <span className="text-xs font-bold text-[#183D32] leading-snug">{cap.title}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => jumpToCard(1)}
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full bg-[#D49B28] text-[#102B23] text-xs font-bold uppercase tracking-wider cursor-pointer"
                >
                  <span>Services</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => jumpToCard(5)}
                  className="inline-flex items-center justify-center gap-1 py-2.5 px-3 rounded-full bg-[#183D32] text-white text-xs font-bold tracking-wide cursor-pointer"
                >
                  <span>Quote Form</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#D49B28]" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        );

      case 'divisions':
        return (
          <article className="h-full w-full flex flex-col justify-between bg-[#FAF7F2] px-5 py-4 overflow-y-auto" data-card-scroll="true" style={{ touchAction: 'pan-y' }}>
            <div className="space-y-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#8E620F] block">
                  Commercial Divisions
                </span>
                <h2 className="text-2xl font-extrabold text-[#183D32]">
                  Our Primary Honey Services
                </h2>
              </div>

              <div className="space-y-2.5">
                {primaryServices.map((service) => (
                  <Link
                    key={service.id}
                    to={`/services/${service.id}`}
                    className="block bg-white rounded-2xl p-3.5 border border-stone-200/90 hover:border-[#D49B28] transition-colors space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#8E620F]">
                        {service.categoryLabel}
                      </span>
                      <ArrowRight className="w-4 h-4 text-[#183D32]" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-bold text-[#183D32]">{service.title}</h3>
                    <p className="text-xs text-stone-600 line-clamp-2">{service.shortOverview}</p>
                  </Link>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-2">
              <Link
                to="/services/private-label-contract-packing"
                className="py-2.5 px-3 rounded-full bg-white text-[#183D32] border border-stone-300 text-xs font-bold text-center"
              >
                Private Label
              </Link>
              <Link
                to="/services/custom-honey-supply-solutions"
                className="py-2.5 px-3 rounded-full bg-white text-[#183D32] border border-stone-300 text-xs font-bold text-center"
              >
                Custom Solutions
              </Link>
            </div>
          </article>
        );

      case 'matrix':
        return (
          <article className="h-full w-full flex flex-col bg-[#FAF7F2] px-5 py-4 overflow-y-auto" data-card-scroll="true" style={{ touchAction: 'pan-y' }}>
            <div className="space-y-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#8E620F] block">
                  Supply Specifications
                </span>
                <h2 className="text-2xl font-extrabold text-[#183D32]">
                  Packaging &amp; Supply Matrix
                </h2>
              </div>

              <div className="space-y-2.5">
                {PACKAGING_MATRIX.map((row, idx) => {
                  const isSelected = formData.packagingFormat === row.format;
                  return (
                    <div
                      key={idx}
                      className={`p-3.5 rounded-2xl border bg-white space-y-1.5 ${
                        isSelected ? 'border-[#D49B28] ring-1 ring-[#D49B28]/40' : 'border-stone-200/90'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-sm font-bold text-[#183D32]">{row.format}</h3>
                        <button
                          type="button"
                          onClick={() => handleSelectFormatFromMatrix(row)}
                          className={`px-3 py-1 rounded-full text-xs font-bold cursor-pointer shrink-0 ${
                            isSelected
                              ? 'bg-[#D49B28] text-[#102B23]'
                              : 'bg-[#183D32] text-white'
                          }`}
                        >
                          {isSelected ? 'Selected' : 'Select Format'}
                        </button>
                      </div>
                      <p className="text-xs font-medium text-stone-800">{row.sizes}</p>
                      <p className="text-xs text-stone-600">Min Order: <strong className="text-[#183D32]">{row.minOrder}</strong></p>
                    </div>
                  );
                })}
              </div>
            </div>
          </article>
        );

      case 'export':
        return (
          <article className="h-full w-full flex flex-col justify-between bg-[#FAF7F2] px-5 py-4 overflow-y-auto" data-card-scroll="true" style={{ touchAction: 'pan-y' }}>
            <div className="space-y-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#8E620F] block">
                  International Trade Summary
                </span>
                <h2 className="text-2xl font-extrabold text-[#183D32]">
                  Export Terms &amp; Container Loads
                </h2>
              </div>

              <div className="space-y-2.5 text-xs text-stone-700">
                <div className="bg-white rounded-2xl p-3.5 border border-stone-200/90 space-y-1">
                  <h3 className="font-bold text-[#183D32] text-sm">Incoterms (Case-by-Case)</h3>
                  <p className="leading-relaxed">
                    Export consignments predominantly trade under <strong>FOB (Port Botany, Sydney)</strong>, <strong>CFR</strong>, or <strong>CIF</strong> terms depending on buyer freight-forwarding arrangements.
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-3.5 border border-stone-200/90 space-y-1">
                  <h3 className="font-bold text-[#183D32] text-sm">Container Loads &amp; Dispatch</h3>
                  <p className="leading-relaxed">
                    Dispatched via <strong>Port Botany, Sydney</strong>: 20ft FCL loads (~19.2–22.4 MT net in 300kg steel drums or 1,400kg IBC totes, or 10–12 retail pallets).
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-3.5 border border-stone-200/90 space-y-1">
                  <h3 className="font-bold text-[#183D32] text-sm">Export Documentation</h3>
                  <p className="leading-relaxed">
                    Certificate of Analysis (COA), Certificate of Origin, Phytosanitary certificates, and Bills of Lading coordinated per consignment.
                  </p>
                </div>
              </div>
            </div>

            <Link
              to="/services/honey-export"
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-[#183D32] text-white text-xs font-bold uppercase tracking-wider"
            >
              <span>Full Export Specifications</span>
              <ArrowRight className="w-4 h-4 text-[#D49B28]" aria-hidden="true" />
            </Link>
          </article>
        );

      case 'journey':
        return (
          <article className="h-full w-full flex flex-col justify-between bg-[#FAF7F2] px-5 py-4 overflow-y-auto" data-card-scroll="true" style={{ touchAction: 'pan-y' }}>
            <div className="space-y-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#8E620F] block">
                  Operational Journey
                </span>
                <h2 className="text-2xl font-extrabold text-[#183D32]">
                  How We Partner With Commercial Clients
                </h2>
              </div>

              <div className="space-y-2">
                {[
                  {
                    step: '01',
                    title: 'Requirement & Spec Alignment',
                    desc: 'We assess your required volume, preferred floral varietal, container format, and delivery timeline.'
                  },
                  {
                    step: '02',
                    title: 'Batch COA & Sample Coordination',
                    desc: 'We coordinate available batch COA specifications and evaluation bench samples upon request.'
                  },
                  {
                    step: '03',
                    title: 'Clean Batch Packing & Labeling',
                    desc: 'Cold gravity settling below 40°C, tamper-evident sealing, lot coding, and reinforced pallet strapping.'
                  },
                  {
                    step: '04',
                    title: 'Sydney Dispatch Coordination',
                    desc: 'Coordinated from Sydney with shipping paperwork and carrier tracking.'
                  }
                ].map((item) => (
                  <div key={item.step} className="bg-white rounded-2xl p-3 border border-stone-200/90 flex items-start gap-3">
                    <span className="font-mono text-lg font-extrabold text-[#8E620F] shrink-0">{item.step}</span>
                    <div>
                      <h3 className="text-sm font-bold text-[#183D32]">{item.title}</h3>
                      <p className="text-xs text-stone-600 leading-snug mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </article>
        );

      case 'form':
        return (
          <article className="h-full w-full flex flex-col bg-[#FAF7F2] px-4 sm:px-5 py-4 overflow-y-auto" data-card-scroll="true" style={{ touchAction: 'pan-y' }}>
            <div className="mb-3">
              <span className="text-xs font-bold uppercase tracking-widest text-[#8E620F] block">
                Wholesale Account &amp; Direct Trade Enquiry
              </span>
              <h2 className="text-xl font-extrabold text-[#183D32]">
                Apply or Request Bulk Pricing
              </h2>
            </div>

            {isSubmitted ? (
              <div className="bg-white rounded-2xl p-5 border border-stone-200 text-center space-y-3 my-auto">
                <CheckCircle className="w-10 h-10 text-[#183D32] mx-auto" aria-hidden="true" />
                <span className="inline-block px-3 py-1 bg-[#183D32] text-[#D49B28] text-xs font-mono font-bold rounded-full">
                  Local Reference: {submissionRef}
                </span>
                <h3 className="text-lg font-bold text-[#183D32]">
                  Commercial Enquiry Summary Recorded Locally
                </h3>
                <p className="text-xs text-stone-700 leading-relaxed">
                  Thank you, <strong>{formData.fullName}</strong>. Email{' '}
                  <a href={`mailto:${BRAND_INFO.emails.wholesale}?subject=${encodeURIComponent(`Commercial Enquiry ${submissionRef}`)}`} className="font-bold text-[#183D32] underline">
                    {BRAND_INFO.emails.wholesale}
                  </a>{' '}
                  with reference <strong>{submissionRef}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setIsSubmitted(false);
                    setErrorSummary('');
                  }}
                  className="px-5 py-2.5 rounded-full bg-[#183D32] text-white text-xs font-bold uppercase tracking-wider cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D32]"
                >
                  Prepare Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-3 pb-4" noValidate>
                <div aria-live="polite" className="sr-only">
                  {errorSummary}
                </div>

                {errorSummary && (
                  <div role="alert" className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{errorSummary}</span>
                  </div>
                )}

                <div>
                  <label htmlFor="msrv-fullName" className="block text-xs font-bold uppercase tracking-wider text-[#183D32] mb-1">
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="msrv-fullName"
                    type="text"
                    required
                    aria-invalid={Boolean(formErrors.fullName)}
                    aria-describedby={formErrors.fullName ? 'msrv-fullName-err' : undefined}
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="e.g. Liam Turner"
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-white border text-base sm:text-sm text-stone-800 focus-visible:outline-2 focus-visible:outline-[#183D32] ${
                      formErrors.fullName ? 'border-red-500' : 'border-stone-300'
                    }`}
                  />
                  {formErrors.fullName && (
                    <p id="msrv-fullName-err" role="alert" className="text-xs text-red-700 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{formErrors.fullName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="msrv-company" className="block text-xs font-bold uppercase tracking-wider text-[#183D32] mb-1">
                    Company / Trading Name <span className="text-stone-500 font-normal normal-case">(Optional)</span>
                  </label>
                  <input
                    id="msrv-company"
                    type="text"
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    placeholder="Trading name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone-300 text-base sm:text-sm text-stone-800 focus-visible:outline-2 focus-visible:outline-[#183D32]"
                  />
                </div>

                <div>
                  <label htmlFor="msrv-abn" className="block text-xs font-bold uppercase tracking-wider text-[#183D32] mb-1">
                    ABN / ACN <span className="text-stone-500 font-normal normal-case">(Optional)</span>
                  </label>
                  <input
                    id="msrv-abn"
                    type="text"
                    inputMode="numeric"
                    aria-invalid={Boolean(formErrors.abnAcn)}
                    aria-describedby={formErrors.abnAcn ? 'msrv-abn-err' : undefined}
                    value={formData.abnAcn}
                    onChange={(e) => setFormData({ ...formData, abnAcn: e.target.value })}
                    placeholder="e.g. 51 824 753 556"
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-white border text-base sm:text-sm text-stone-800 focus-visible:outline-2 focus-visible:outline-[#183D32] ${
                      formErrors.abnAcn ? 'border-red-500' : 'border-stone-300'
                    }`}
                  />
                  {formErrors.abnAcn && (
                    <p id="msrv-abn-err" role="alert" className="text-xs text-red-700 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{formErrors.abnAcn}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="msrv-email" className="block text-xs font-bold uppercase tracking-wider text-[#183D32] mb-1">
                    Business Email <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="msrv-email"
                    type="email"
                    required
                    aria-invalid={Boolean(formErrors.email)}
                    aria-describedby={formErrors.email ? 'msrv-email-err' : undefined}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="name@company.com"
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-white border text-base sm:text-sm text-stone-800 focus-visible:outline-2 focus-visible:outline-[#183D32] ${
                      formErrors.email ? 'border-red-500' : 'border-stone-300'
                    }`}
                  />
                  {formErrors.email && (
                    <p id="msrv-email-err" role="alert" className="text-xs text-red-700 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{formErrors.email}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="msrv-phone" className="block text-xs font-bold uppercase tracking-wider text-[#183D32] mb-1">
                    Phone Number <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="msrv-phone"
                    type="tel"
                    required
                    aria-invalid={Boolean(formErrors.phone)}
                    aria-describedby={formErrors.phone ? 'msrv-phone-err' : undefined}
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+61 400 000 000"
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-white border text-base sm:text-sm text-stone-800 focus-visible:outline-2 focus-visible:outline-[#183D32] ${
                      formErrors.phone ? 'border-red-500' : 'border-stone-300'
                    }`}
                  />
                  {formErrors.phone && (
                    <p id="msrv-phone-err" role="alert" className="text-xs text-red-700 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{formErrors.phone}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="msrv-variety" className="block text-xs font-bold uppercase tracking-wider text-[#183D32] mb-1">
                    Honey Variety
                  </label>
                  <select
                    id="msrv-variety"
                    value={formData.honeyVariety}
                    onChange={(e) => setFormData({ ...formData, honeyVariety: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone-300 text-base sm:text-sm text-stone-800 focus-visible:outline-2 focus-visible:outline-[#183D32]"
                  >
                    <option value="Raw Wild Forest Honey">Raw Wild Forest Honey</option>
                    <option value="Pure Raw Eucalyptus Honey">Pure Eucalyptus Honey</option>
                    <option value="Raw Wildflower Blossom Honey">Wildflower Blossom Honey</option>
                    <option value="100% Raw Cut Honeycomb">Raw Cut Honeycomb</option>
                    <option value="Commercial Bush Blend">Commercial Bush Blend</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="msrv-format" className="block text-xs font-bold uppercase tracking-wider text-[#183D32] mb-1">
                    Packaging Format
                  </label>
                  <select
                    id="msrv-format"
                    value={formData.packagingFormat}
                    onChange={(e) => setFormData({ ...formData, packagingFormat: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone-300 text-base sm:text-sm text-stone-800 focus-visible:outline-2 focus-visible:outline-[#183D32]"
                  >
                    <option value="Retail Glass Jars">Retail Glass Jars</option>
                    <option value="Food Service Pails">Food Service Pails</option>
                    <option value="Industrial Export Drums">Export Drums (300kg)</option>
                    <option value="Intermediate Bulk Totes (IBC)">IBC Totes (1,400kg)</option>
                    <option value="Custom Packaging / Combination Pallet">Custom / Mixed Pallet</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="msrv-message" className="block text-xs font-bold uppercase tracking-wider text-[#183D32] mb-1">
                    Supply Details &amp; Destination <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="msrv-message"
                    rows={3}
                    required
                    aria-invalid={Boolean(formErrors.message)}
                    aria-describedby={formErrors.message ? 'msrv-message-err' : undefined}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Delivery location, lead time, or packaging notes..."
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-white border text-base sm:text-sm text-stone-800 focus-visible:outline-2 focus-visible:outline-[#183D32] ${
                      formErrors.message ? 'border-red-500' : 'border-stone-300'
                    }`}
                  />
                  {formErrors.message && (
                    <p id="msrv-message-err" role="alert" className="text-xs text-red-700 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{formErrors.message}</span>
                    </p>
                  )}
                </div>

                <label className="flex items-center gap-2.5 min-h-[44px] px-3.5 py-2.5 rounded-xl bg-white border border-stone-200 text-xs text-stone-700 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={formData.requestSample}
                    onChange={(e) => setFormData({ ...formData, requestSample: e.target.checked })}
                    className="w-4 h-4 accent-[#183D32] rounded cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D32]"
                  />
                  <span>Request Sample Pack &amp; Batch COA</span>
                </label>

                <button
                  type="submit"
                  className="w-full min-h-[44px] py-3 px-6 rounded-full bg-[#183D32] hover:bg-[#102B23] text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D32]"
                >
                  <span>Submit Commercial Enquiry</span>
                  <Send className="w-3.5 h-3.5 text-[#D49B28]" aria-hidden="true" />
                </button>
              </form>
            )}
          </article>
        );

      case 'faq':
        return (
          <article className="h-full w-full flex flex-col bg-[#FAF7F2] px-5 py-4 overflow-y-auto" data-card-scroll="true" style={{ touchAction: 'pan-y' }}>
            <div className="space-y-3">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#8E620F] block">
                  Trade Ordering Guide
                </span>
                <h2 className="text-2xl font-extrabold text-[#183D32]">
                  Wholesale &amp; Trade Ordering FAQ
                </h2>
              </div>

              <div className="space-y-2.5">
                {[
                  {
                    q: 'How do Australian businesses apply for a YSSP Wholesale Account?',
                    a: 'Complete the wholesale account form with your business trading name, optional ABN/ACN, business sector, and expected format. Our Sydney trade desk reviews your enquiry details and follows up with wholesale specifications and trade terms.'
                  },
                  {
                    q: 'Can we request sample jars or bulk evaluation samples with a COA?',
                    a: 'Commercial bakeries, food manufacturers, and specialty retail stockists can request bench evaluation samples alongside available batch COA specifications upon request (subject to company confirmation).'
                  },
                  {
                    q: 'What are the minimum order quantities for retail cartons vs. bulk formats?',
                    a: 'Retail flint glass jars start from master cartons of 6 to 24 units. Food-service pails (14kg/28kg) and 300kg lined steel drums are supplied by the pallet, while 1,400kg IBC totes can be ordered per unit.'
                  },
                  ...FAQS_SIMPLE.slice(1, 2)
                ].map((faq, idx) => {
                  const isOpen = openTradeFaq === idx;
                  return (
                    <div key={idx} className="bg-white rounded-2xl border border-stone-200/80">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenTradeFaq(isOpen ? -1 : idx)}
                        className="w-full px-4 py-3 text-left flex items-center justify-between gap-3 cursor-pointer"
                      >
                        <span className="text-sm font-bold text-[#183D32]">{faq.q}</span>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-[#183D32] shrink-0" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-stone-600 shrink-0" aria-hidden="true" />
                        )}
                      </button>
                      {isOpen && (
                        <div className="px-4 pb-3 pt-1.5 text-xs text-stone-700 leading-relaxed border-t border-stone-100">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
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
      cards={SERVICES_CARDS}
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
