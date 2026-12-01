import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Mail,
  Phone,
  MapPin,
  CheckCircle,
  AlertCircle,
  Send,
  ChevronDown,
  ChevronUp,
  ArrowRight
} from 'lucide-react';
import { BRAND_INFO, FAQS_SIMPLE } from '../../data/honeyData';
import InshortsVerticalDeck from '../InshortsVerticalDeck';

const CONTACT_CARDS = [
  { id: 'office', navLabel: 'Sydney Office & Details' },
  { id: 'form', navLabel: 'Send a Message' },
  { id: 'faq', navLabel: 'Frequently Asked Questions' }
];

export default function MobileContactCards({ onReachEnd, isActivePage, gestureAxisRef, resetToken }) {
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    enquiryType: 'General Enquiry',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [errorSummary, setErrorSummary] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState('');
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const validate = () => {
    const errs = {};
    if (!formData.fullName.trim()) errs.fullName = 'Full name is required';
    if (!formData.email.trim()) {
      errs.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please enter a valid email address';
    }
    if (!formData.phone.trim()) errs.phone = 'Phone number is required';
    if (!formData.message.trim()) errs.message = 'Please provide details of your enquiry';
    setErrors(errs);
    const count = Object.keys(errs).length;
    setErrorSummary(
      count > 0
        ? `Please correct the ${count} highlighted field${count > 1 ? 's' : ''} below.`
        : ''
    );
    return count === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      const id = `YSSP-CT-${Math.floor(100000 + Math.random() * 900000)}`;
      setTicketId(id);
      setIsSubmitted(true);
    }
  };

  const renderCard = (card) => {
    switch (card.id) {
      case 'office':
        return (
          <article className="h-full w-full flex flex-col bg-[#FAF7F2]">
            <div className="relative h-[30%] min-h-[135px] w-full shrink-0 overflow-hidden bg-stone-900">
              <img
                src="/images/hero-contact-bg.jpg"
                alt="Australian nature landscape and honey headquarters"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
              <div className="absolute bottom-3 left-4 right-4">
                <h1 className="text-2xl font-extrabold text-white tracking-tight">
                  Contact Our Team
                </h1>
              </div>
            </div>

            <div className="flex-1 min-h-0 px-5 py-3.5 flex flex-col justify-between overflow-y-auto" data-card-scroll="true" style={{ touchAction: 'pan-y' }}>
              <div className="space-y-2.5">
                <div className="p-3 rounded-2xl bg-white border border-stone-200/80 flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#8E620F] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h2 className="text-sm font-bold text-[#183D32]">Office Location</h2>
                    <p className="text-xs text-stone-600 mt-0.5">
                      {BRAND_INFO.legalName}<br />
                      {BRAND_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-white border border-stone-200/80 flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#8E620F] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h2 className="text-sm font-bold text-[#183D32]">Direct Email</h2>
                    <a href={`mailto:${BRAND_INFO.emails.wholesale}`} className="text-xs font-semibold text-[#183D32] hover:text-[#8E620F]">
                      {BRAND_INFO.emails.wholesale}
                    </a>
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-white border border-stone-200/80 flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#8E620F] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="min-w-0">
                    <h2 className="text-sm font-bold text-[#183D32]">Phone &amp; Hours</h2>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      <a href={`tel:${BRAND_INFO.phones.primary.replace(/[^\d+]/g, '')}`} className="font-bold text-[#183D32] hover:text-[#8E620F]">
                        {BRAND_INFO.phones.primary}
                      </a>{' '}
                      • {BRAND_INFO.hours}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#183D32] text-white space-y-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#D49B28] block">
                  Wholesale, Cafés &amp; Bulk Supply
                </span>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D49B28] hover:underline"
                >
                  <span>Go to Wholesale &amp; Bulk Quote Form</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        );

      case 'form':
        return (
          <article className="h-full w-full flex flex-col bg-[#FAF7F2] px-4 sm:px-5 py-4 overflow-y-auto" data-card-scroll="true" style={{ touchAction: 'pan-y' }}>
            <div className="mb-3">
              <h2 className="text-xl font-extrabold text-[#183D32]">Send a Message</h2>
              <p className="text-xs text-stone-600">Prepare your enquiry details below.</p>
            </div>

            {isSubmitted ? (
              <div className="bg-white rounded-2xl p-5 border border-stone-200 text-center space-y-3 my-auto">
                <CheckCircle className="w-10 h-10 text-[#183D32] mx-auto" aria-hidden="true" />
                <h3 className="text-lg font-bold text-[#183D32]">
                  Enquiry Summary Recorded, {formData.fullName}
                </h3>
                <p className="text-xs text-stone-700 leading-relaxed">
                  Local Reference: <strong>#{ticketId}</strong>. Email{' '}
                  <a href={`mailto:${BRAND_INFO.emails.wholesale}?subject=${encodeURIComponent(`Contact Enquiry #${ticketId}`)}`} className="font-bold text-[#183D32] underline">
                    {BRAND_INFO.emails.wholesale}
                  </a>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setIsSubmitted(false);
                    setErrorSummary('');
                  }}
                  className="px-5 py-2.5 rounded-full bg-[#183D32] text-white text-xs font-bold uppercase tracking-wider cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D32]"
                >
                  Prepare Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3 pb-4" noValidate>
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
                  <label htmlFor="mct-fullName" className="block text-xs font-bold uppercase tracking-wider text-[#183D32] mb-1">
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="mct-fullName"
                    type="text"
                    required
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'mct-fullName-err' : undefined}
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="e.g. Maya Sharma"
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-white border text-base sm:text-sm text-stone-800 focus-visible:outline-2 focus-visible:outline-[#183D32] ${
                      errors.fullName ? 'border-red-500' : 'border-stone-300'
                    }`}
                  />
                  {errors.fullName && (
                    <p id="mct-fullName-err" role="alert" className="text-xs text-red-700 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="mct-company" className="block text-xs font-bold uppercase tracking-wider text-[#183D32] mb-1">
                    Company <span className="text-stone-500 font-normal normal-case">(Optional)</span>
                  </label>
                  <input
                    id="mct-company"
                    type="text"
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    placeholder="Business or trading name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone-300 text-base sm:text-sm text-stone-800 focus-visible:outline-2 focus-visible:outline-[#183D32]"
                  />
                </div>

                <div>
                  <label htmlFor="mct-email" className="block text-xs font-bold uppercase tracking-wider text-[#183D32] mb-1">
                    Email <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="mct-email"
                    type="email"
                    required
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'mct-email-err' : undefined}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="maya@example.com"
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-white border text-base sm:text-sm text-stone-800 focus-visible:outline-2 focus-visible:outline-[#183D32] ${
                      errors.email ? 'border-red-500' : 'border-stone-300'
                    }`}
                  />
                  {errors.email && (
                    <p id="mct-email-err" role="alert" className="text-xs text-red-700 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="mct-phone" className="block text-xs font-bold uppercase tracking-wider text-[#183D32] mb-1">
                    Phone <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="mct-phone"
                    type="tel"
                    required
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'mct-phone-err' : undefined}
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+61 412 000 000"
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-white border text-base sm:text-sm text-stone-800 focus-visible:outline-2 focus-visible:outline-[#183D32] ${
                      errors.phone ? 'border-red-500' : 'border-stone-300'
                    }`}
                  />
                  {errors.phone && (
                    <p id="mct-phone-err" role="alert" className="text-xs text-red-700 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="mct-type" className="block text-xs font-bold uppercase tracking-wider text-[#183D32] mb-1">
                    Enquiry Type
                  </label>
                  <select
                    id="mct-type"
                    value={formData.enquiryType}
                    onChange={(e) => setFormData({ ...formData, enquiryType: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone-300 text-base sm:text-sm text-stone-800 focus-visible:outline-2 focus-visible:outline-[#183D32]"
                  >
                    <option value="General Enquiry">General Enquiry</option>
                    <option value="Wholesale Enquiry">Wholesale Enquiry</option>
                    <option value="Bulk Honey Enquiry">Bulk Honey Enquiry</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="mct-message" className="block text-xs font-bold uppercase tracking-wider text-[#183D32] mb-1">
                    Message <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="mct-message"
                    rows={3}
                    required
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'mct-message-err' : undefined}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Please share your enquiry or sample requirements..."
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-white border text-base sm:text-sm text-stone-800 focus-visible:outline-2 focus-visible:outline-[#183D32] ${
                      errors.message ? 'border-red-500' : 'border-stone-300'
                    }`}
                  />
                  {errors.message && (
                    <p id="mct-message-err" role="alert" className="text-xs text-red-700 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[44px] py-3 px-6 rounded-full bg-[#183D32] hover:bg-[#102B23] text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183D32]"
                >
                  <span>Send Message</span>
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
                  Need to Know
                </span>
                <h2 className="text-2xl font-extrabold text-[#183D32]">
                  Frequently Asked Questions
                </h2>
              </div>

              <div className="space-y-2.5">
                {FAQS_SIMPLE.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={idx} className="bg-white rounded-2xl border border-stone-200/80 overflow-hidden">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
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
      cards={CONTACT_CARDS}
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
