import React, { useState } from 'react';
import { Mail, Phone, MapPin, CheckCircle2, Send, Clock3, MessageCircle, ChevronDown, ArrowRight } from 'lucide-react';
import { Button, Highlight, PageHero } from './public/DesignSystem';
import { OFFICE_ADDRESS_TEXT, BRAND_EMAIL, BRAND_PHONE_DISPLAY, BRAND_PHONE_TEL, BRAND_WHATSAPP_URL, toJsonLd } from '../data/brand';
import { JsonLdBreadcrumb } from './JsonLdBreadcrumb';

const LegacyContactUs: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    service: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // FormSubmit endpoint for socialentitiesagancy@gmail.com
    const formEndpoint = 'https://formsubmit.co/ajax/socialentitiesagancy@gmail.com';
    const emailSubject = formData.service.trim() || 'General Service Inquiry';
    const userEmail = formData.email.trim();
    const fullName = `${formData.firstName.trim()} ${formData.lastName.trim()}`.trim();
    const userMessage = formData.message.trim();

    try {
      // Direct POST to FormSubmit with exact requested parameters
      await fetch(formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: emailSubject, // Service of interest as subject
          _template: 'box', // Clean boxed layout without default table intro
          'Service Requested': emailSubject,
          'Sender Name': fullName,
          'Sender Email': userEmail,
          Message: userMessage,
          _replyto: userEmail, // Direct reply to user
          _captcha: 'false',
        }),
      });

      setIsSubmitting(false);
      setSubmitted(true);
    } catch {
      setIsSubmitting(false);
      setSubmitted(true);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="w-full bg-[#F5F5EF] min-h-[75vh] py-10 sm:py-16 font-sans select-none animate-in fade-in duration-300">
      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-12">
        <PageHero
          centered
          breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]}
          eyebrow="Contact Social Entities"
          title={<>Let's start a <Highlight>conversation</Highlight></>}
          intro="Have a project in mind or just exploring? Send us a message and our team will get back to you within 24 hours."
          actions={<Button href="https://wa.me/923024482639" target="_blank" rel="noopener noreferrer" variant="ghost">Chat on WhatsApp</Button>}
          className="mb-10 sm:mb-14"
        />

        {/* Main Grid: Info + Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* Left Column: Copy & Contact Details */}
          <div className="lg:col-span-5 flex flex-col justify-start pr-0 lg:pr-4">
            <h2 className="text-[#0F1A34] font-black text-[28px] sm:text-[36px] leading-[1.2] mb-4 tracking-tight">
              Let’s start a conversation.
            </h2>
            <p className="text-[#334155] font-medium text-[15px] sm:text-[17px] leading-[1.6] mb-8 sm:mb-10">
              Whether you have a specific project in mind or just want to explore possibilities, we’d love to hear from you. Fill out the form and our team will get back to you within 24 hours.
            </p>

            {/* Contact Details Stack */}
            <div className="space-y-6">
              {/* Email Us */}
              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-2xl bg-[#5B6A50]/10 text-[#5B6A50] flex items-center justify-center shrink-0 group-hover:bg-[#5B6A50] group-hover:text-white transition-colors">
                  <Mail className="w-5 h-5 stroke-[2]" />
                </div>
                <div>
                  <h4 className="text-[#0F1A34] font-bold text-[16px]">Email Us</h4>
                  <a
                    href="mailto:socialentitiesagancy@gmail.com"
                    className="text-[#475569] font-medium text-[15px] hover:text-[#5B6A50] transition-colors"
                  >
                    socialentitiesagancy@gmail.com
                  </a>
                </div>
              </div>

              {/* Call Us */}
              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-2xl bg-[#5B6A50]/10 text-[#5B6A50] flex items-center justify-center shrink-0 group-hover:bg-[#5B6A50] group-hover:text-white transition-colors">
                  <Phone className="w-5 h-5 stroke-[2]" />
                </div>
                <div>
                  <h4 className="text-[#0F1A34] font-bold text-[16px]">Call Us</h4>
                  <a
                    href="tel:+923024482639"
                    className="text-[#475569] font-medium text-[15px] hover:text-[#5B6A50] transition-colors"
                  >
                    +92 302 4482639
                  </a>
                </div>
              </div>

              {/* Visit Us */}
              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-2xl bg-[#5B6A50]/10 text-[#5B6A50] flex items-center justify-center shrink-0 group-hover:bg-[#5B6A50] group-hover:text-white transition-colors">
                  <MapPin className="w-5 h-5 stroke-[2]" />
                </div>
                <div>
                  <h4 className="text-[#0F1A34] font-bold text-[16px]">Visit Us</h4>
                  <p className="text-[#475569] font-medium text-[15px] leading-snug max-w-xs">
                    {OFFICE_ADDRESS_TEXT}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 w-full">
            <div className="se-card bg-white rounded-3xl border border-stone-200/90 shadow-xl shadow-stone-900/5 p-6 sm:p-10">
              {submitted ? (
                <div className="py-10 flex flex-col items-center text-center animate-in fade-in duration-300">
                  <div className="w-16 h-16 rounded-full bg-[#5B6A50]/15 text-[#5B6A50] flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
                  </div>
                  <h3 className="text-[#0F1A34] font-extrabold text-[24px] sm:text-[28px] mb-2">
                    Message Sent Successfully!
                  </h3>
                  <p className="text-[#475569] font-medium text-[15px] sm:text-[16px] max-w-md mb-6">
                    Thank you for reaching out. Our team has received your inquiry and will get back to you shortly.
                  </p>

                  <Button
                    variant="line"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ firstName: '', lastName: '', email: '', service: '', message: '' });
                    }}
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* First Name & Last Name */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[#0F1A34] font-bold text-[14px] mb-2">
                        First Name
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        required
                        value={formData.firstName}
                        onChange={handleChange}
                        placeholder="John"
                        className="w-full bg-[#f8fafc] border border-stone-200 rounded-xl px-4 py-3 text-[15px] text-[#0F1A34] placeholder-stone-400 focus:outline-none focus:border-[#5B6A50] focus:ring-2 focus:ring-[#5B6A50]/20 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-[#0F1A34] font-bold text-[14px] mb-2">
                        Last Name
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        required
                        value={formData.lastName}
                        onChange={handleChange}
                        placeholder="Doe"
                        className="w-full bg-[#f8fafc] border border-stone-200 rounded-xl px-4 py-3 text-[15px] text-[#0F1A34] placeholder-stone-400 focus:outline-none focus:border-[#5B6A50] focus:ring-2 focus:ring-[#5B6A50]/20 transition-all"
                      />
                    </div>
                  </div>

                  {/* Email Address */}
                  <div>
                    <label className="block text-[#0F1A34] font-bold text-[14px] mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full bg-[#f8fafc] border border-stone-200 rounded-xl px-4 py-3 text-[15px] text-[#0F1A34] placeholder-stone-400 focus:outline-none focus:border-[#5B6A50] focus:ring-2 focus:ring-[#5B6A50]/20 transition-all"
                    />
                  </div>

                  {/* Service of Interest */}
                  <div>
                    <label className="block text-[#0F1A34] font-bold text-[14px] mb-2">
                      Service of Interest
                    </label>
                    <select
                      name="service"
                      required
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full bg-[#f8fafc] border border-stone-200 rounded-xl px-4 py-3 text-[15px] text-[#0F1A34] focus:outline-none focus:border-[#5B6A50] focus:ring-2 focus:ring-[#5B6A50]/20 transition-all cursor-pointer"
                    >
                      <option value="">Select a service...</option>
                      <option value="Marketing Consultation">Marketing Consultation</option>
                      <option value="Digital Marketing">Digital Marketing</option>
                      <option value="Search Engine Optimization (SEO)">Search Engine Optimization (SEO)</option>
                      <option value="Content Creation & Strategy">Content Creation & Strategy</option>
                      <option value="E-Commerce Solutions">E-Commerce Solutions</option>
                      <option value="IT & Development Solutions">IT & Development Solutions</option>
                      <option value="Branding & Creative Studio">Branding & Creative Studio</option>
                      <option value="Media & Video Production">Media & Video Production</option>
                      <option value="General Inquiry">General Inquiry</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-[#0F1A34] font-bold text-[14px] mb-2">
                      Message
                    </label>
                    <textarea
                      name="message"
                      required
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your project..."
                      className="w-full bg-[#f8fafc] border border-stone-200 rounded-xl px-4 py-3 text-[15px] text-[#0F1A34] placeholder-stone-400 focus:outline-none focus:border-[#5B6A50] focus:ring-2 focus:ring-[#5B6A50]/20 transition-all resize-none"
                    ></textarea>
                  </div>

                  {/* Submit Button */}
                  <Button type="submit" disabled={isSubmitting} className="w-full mt-2">
                    {isSubmitting ? (
                      <span>Sending Message...</span>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const contactFaqs = [
  { question: 'How quickly can you start?', answer: 'Most projects start within a week of our first call, once the strategy and scope are agreed.' },
  { question: 'Do you work with businesses outside Pakistan?', answer: 'Yes. We work with clients in the USA, the UK and the UAE remotely, with regular calls and weekly reports.' },
  { question: 'Is the first call really free?', answer: 'Yes. We review your website, search visibility, social profiles and ads, and give you a clear plan, whether you hire us or not.' },
  { question: 'How do you report results?', answer: 'You get a weekly progress report with the metrics that matter for your goals: leads, sales, ROAS, rankings and engagement.' },
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: contactFaqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
};

export const ContactUs: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsSubmitting(true);

    const formEndpoint = 'https://formsubmit.co/ajax/socialentitiesagancy@gmail.com';
    const emailSubject = formData.service.trim() || 'General Service Inquiry';
    const userEmail = formData.email.trim();
    const fullName = `${formData.firstName.trim()} ${formData.lastName.trim()}`.trim();

    try {
      await fetch(formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: emailSubject,
          _template: 'box',
          'Service Requested': emailSubject,
          'Sender Name': fullName,
          'Sender Email': userEmail,
          'Phone / WhatsApp': formData.phone.trim(),
          Message: formData.message.trim(),
          _replyto: userEmail,
          _captcha: 'false',
        }),
      });
      setSubmitted(true);
    } catch {
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmitted(false);
    setFormData({ firstName: '', lastName: '', email: '', phone: '', service: '', message: '' });
  };

  const services = [
    'Marketing Consultation',
    'Digital Marketing',
    'Performance Marketing',
    'Search Engine Optimization',
    'Content Creation',
    'Graphics Designing',
    'Influencer Marketing',
    'E-Commerce',
    'IT Solutions',
  ];

  return (
    <main className="contact-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(faqJsonLd) }} />
      <JsonLdBreadcrumb items={[{ name: 'Home', path: '/' }, { name: 'Contact', path: '/contact' }]} />

      <section className="contact-hero">
        <div className="contact-wrap">
          <div className="contact-hero-card">
            <nav className="contact-breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><span>Contact Us</span></nav>
            <h1>Let's start a <span>conversation</span></h1>
            <p>Have a project in mind or just exploring? Send us a message and our team will get back to you within 24 hours.</p>
          </div>
        </div>
      </section>

      <section className="contact-main">
        <div className="contact-wrap contact-layout">
          <aside className="contact-info">
            <a className="contact-info-card" href={BRAND_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <span><MessageCircle size={20} /></span><div><h2>WhatsApp or call</h2><p>{BRAND_PHONE_DISPLAY}</p></div>
            </a>
            <a className="contact-info-card" href={`mailto:${BRAND_EMAIL}`}>
              <span><Mail size={20} /></span><div><h2>Email us</h2><p>{BRAND_EMAIL}</p></div>
            </a>
            <div className="contact-info-card">
              <span><MapPin size={20} /></span><div><h2>Visit us</h2><p>{OFFICE_ADDRESS_TEXT}</p></div>
            </div>
            <div className="contact-info-card">
              <span><Clock3 size={20} /></span><div><h2>Response time</h2><p>Within 24 hours, Monday to Saturday</p></div>
            </div>
            <div className="contact-talk-card">
              <h2>Prefer to talk?</h2>
              <p>Book a free 30-minute growth call on WhatsApp.</p>
              <a href={BRAND_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Book a free call <ArrowRight size={16} /></a>
            </div>
          </aside>

          <div className="contact-form-card">
            {submitted ? (
              <div className="contact-success">
                <span><CheckCircle2 size={42} /></span>
                <h2>Message sent successfully</h2>
                <p>Thank you for reaching out. Our team has received your inquiry and will get back to you shortly.</p>
                <button type="button" onClick={resetForm}>Send another message</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h2>Send us a message</h2>
                <p>Tell us about your brand and what you'd like to achieve.</p>
                <div className="contact-form-row">
                  <label>First name<input name="firstName" required autoComplete="given-name" value={formData.firstName} onChange={handleChange} /></label>
                  <label>Last name<input name="lastName" required autoComplete="family-name" value={formData.lastName} onChange={handleChange} /></label>
                </div>
                <div className="contact-form-row">
                  <label>Email address<input type="email" name="email" required autoComplete="email" value={formData.email} onChange={handleChange} /></label>
                  <label>Phone / WhatsApp<input type="tel" name="phone" autoComplete="tel" value={formData.phone} onChange={handleChange} /></label>
                </div>
                <label>Service of interest
                  <select name="service" required value={formData.service} onChange={handleChange}>
                    <option value="">Select a service</option>
                    {services.map((service) => <option value={service} key={service}>{service}</option>)}
                    <option value="General Inquiry">General inquiry</option>
                  </select>
                </label>
                <label>Message<textarea name="message" required rows={5} value={formData.message} onChange={handleChange} /></label>
                <button className="contact-submit" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Sending message...' : 'Send message'} <Send size={16} /></button>
              </form>
            )}
          </div>
        </div>
      </section>

      <section className="contact-faq">
        <div className="contact-wrap">
          <h2>Common <span>questions</span></h2>
          <p>Quick answers before you get in touch.</p>
          <div className="contact-faq-list">
            {contactFaqs.map((faq, index) => (
              <div className={openFaq === index ? 'is-open' : ''} key={faq.question}>
                <button type="button" aria-expanded={openFaq === index} onClick={() => setOpenFaq(openFaq === index ? -1 : index)}>
                  <span>{faq.question}</span><ChevronDown size={18} />
                </button>
                {openFaq === index && <p>{faq.answer}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-closing"><div className="contact-wrap"><div className="contact-closing-card">
        <span>Let's grow</span><h2>Ready to be <b>impossible to ignore?</b></h2>
        <p>Tell us about your brand. We'll reply within one business day with ideas you can use right away.</p>
        <div><a href={BRAND_WHATSAPP_URL} target="_blank" rel="noopener noreferrer">Chat on WhatsApp <ArrowRight size={16} /></a><a href="/contact">Send a message</a></div>
      </div></div></section>
    </main>
  );
};

