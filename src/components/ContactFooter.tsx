import { FormEvent, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Instagram,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { ChopstixLogo } from './ChopstixLogo';

interface ContactFooterProps {
  onOrderNow: () => void;
}

export function ContactFooter({ onOrderNow }: ContactFooterProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <>
      <section id="contact" className="bg-white py-20 lg:py-24 border-t border-black/[0.06] scroll-mt-20">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Contact Details */}
            <div className="lg:col-span-5">
              <p className="text-[13px] font-semibold text-[#EF1717] mb-2">
                Contact &amp; Visit
              </p>
              <h2 className="font-display font-bold text-[clamp(2rem,3vw,2.6rem)] tracking-[-0.03em] leading-[1.1] text-[#111111] mb-4">
                Reserve a Table or Reach Our Kitchen
              </h2>
              <p className="text-[15px] leading-[1.65] text-[#555555] mb-10 max-w-[44ch]">
                Stop by for fiery wok dishes fresh off the range, or reach out for private dining, group orders, and catering inquiries.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <span className="w-10 h-10 rounded-full bg-[#EF1717]/[0.07] text-[#EF1717] flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-[14px] font-bold text-[#111111]">Restaurant Address</p>
                    <p className="text-[14px] text-[#555555] mt-0.5">
                      428 Grant Avenue, Downtown Culinary District, San Francisco, CA 94108
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="w-10 h-10 rounded-full bg-[#EF1717]/[0.07] text-[#EF1717] flex items-center justify-center shrink-0 mt-0.5">
                    <Phone className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-[14px] font-bold text-[#111111]">Phone &amp; Delivery Line</p>
                    <a
                      href="tel:+14155550198"
                      className="text-[14px] text-[#555555] hover:text-[#EF1717] transition-colors mt-0.5 inline-block tabular-nums"
                    >
                      +1 (415) 555-0198
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="w-10 h-10 rounded-full bg-[#EF1717]/[0.07] text-[#EF1717] flex items-center justify-center shrink-0 mt-0.5">
                    <Clock className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-[14px] font-bold text-[#111111]">Opening Hours</p>
                    <p className="text-[14px] text-[#555555] mt-0.5">
                      Mon – Thu: 11:30 AM – 10:00 PM · Fri – Sun: 11:30 AM – 11:30 PM
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <span className="w-10 h-10 rounded-full bg-[#EF1717]/[0.07] text-[#EF1717] flex items-center justify-center shrink-0 mt-0.5">
                    <Mail className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-[14px] font-bold text-[#111111]">Email</p>
                    <a
                      href="mailto:hello@chopstixkitchen.com"
                      className="text-[14px] text-[#555555] hover:text-[#EF1717] transition-colors mt-0.5 inline-block"
                    >
                      hello@chopstixkitchen.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Message Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-black/[0.08] bg-[#FAFAFA] p-6 sm:p-10">
                {submitted ? (
                  <div className="py-10 text-center flex flex-col items-center">
                    <span className="w-14 h-14 rounded-full bg-[#EF1717]/10 text-[#EF1717] flex items-center justify-center mb-4">
                      <CheckCircle2 className="w-7 h-7" />
                    </span>
                    <h3 className="font-display font-bold text-[22px] text-[#111111] mb-2">
                      Message Received
                    </h3>
                    <p className="text-[14.5px] text-[#555555] max-w-[38ch] mb-6">
                      Thank you for writing to CHOPSTIX. Our hospitality team will reply within 2 hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-2.5 rounded-full bg-[#111111] hover:bg-[#EF1717] text-white text-[13.5px] font-semibold transition-colors"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <h3 className="font-display font-bold text-[20px] text-[#111111] mb-1">
                      Send a Note
                    </h3>
                    <p className="text-[13.5px] text-[#666666] mb-5">
                      Questions about allergens, catering trays, or table reservations? Let us know.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-[13px] font-semibold text-[#111111] mb-1.5"
                        >
                          Full Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Jordan Lin"
                          className="w-full px-4 py-3 rounded-xl bg-white border border-black/[0.1] text-[14px] text-[#111111] placeholder:text-[#999999] focus:border-[#EF1717] focus:outline-none transition-colors"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-[13px] font-semibold text-[#111111] mb-1.5"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="jordan@example.com"
                          className="w-full px-4 py-3 rounded-xl bg-white border border-black/[0.1] text-[14px] text-[#111111] placeholder:text-[#999999] focus:border-[#EF1717] focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-[13px] font-semibold text-[#111111] mb-1.5"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us how we can make your meal special..."
                        className="w-full px-4 py-3 rounded-xl bg-white border border-black/[0.1] text-[14px] text-[#111111] placeholder:text-[#999999] focus:border-[#EF1717] focus:outline-none transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 bg-[#EF1717] hover:bg-[#D21212] text-white text-[14.5px] font-semibold px-7 py-3 rounded-full transition-colors shadow-[0_8px_22px_rgba(239,23,23,0.22)]"
                    >
                      Send Message
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#111111] text-white pt-16 pb-10">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/[0.1]">
            <div className="lg:col-span-5">
              <ChopstixLogo inverted />
              <p className="text-[14px] leading-[1.65] text-white/65 mt-5 max-w-[36ch]">
                Authentic wok-fired Chinese cuisine crafted with fresh ingredients, balanced sauces, and fast doorstep delivery.
              </p>
              <button
                type="button"
                onClick={onOrderNow}
                className="mt-6 inline-flex items-center gap-2 bg-[#EF1717] hover:bg-[#D21212] text-white text-[13.5px] font-semibold px-5 py-2.5 rounded-full transition-colors"
              >
                Order Online
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="lg:col-span-2">
              <p className="text-[13px] font-semibold text-white mb-4">Navigation</p>
              <ul className="space-y-2.5 text-[14px] text-white/65">
                <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
                <li><a href="#menu" className="hover:text-white transition-colors">Our Menu</a></li>
                <li><a href="#about" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#gallery" className="hover:text-white transition-colors">Gallery</a></li>
                <li><a href="#reviews" className="hover:text-white transition-colors">Reviews</a></li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <p className="text-[13px] font-semibold text-white mb-4">Signature Dishes</p>
              <ul className="space-y-2.5 text-[14px] text-white/65">
                <li><a href="#menu" className="hover:text-white transition-colors">Chicken Chow Mein</a></li>
                <li><a href="#menu" className="hover:text-white transition-colors">Chicken Fried Rice</a></li>
                <li><a href="#menu" className="hover:text-white transition-colors">Chicken Manchurian</a></li>
                <li><a href="#menu" className="hover:text-white transition-colors">Chinese Dumplings</a></li>
                <li><a href="#menu" className="hover:text-white transition-colors">Hot &amp; Sour Soup</a></li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <p className="text-[13px] font-semibold text-white mb-4">Connect</p>
              <div className="flex items-center gap-3">
                <a
                  href="#contact"
                  aria-label="CHOPSTIX on Instagram"
                  className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/80 hover:bg-[#EF1717] hover:border-[#EF1717] hover:text-white transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="#contact"
                  aria-label="CHOPSTIX on Facebook"
                  className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/80 hover:bg-[#EF1717] hover:border-[#EF1717] hover:text-white transition-colors"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.6V3.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2V10H7.5v3h2.7v8h3.3z" />
                  </svg>
                </a>
                <a
                  href="#contact"
                  aria-label="CHOPSTIX on X"
                  className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/80 hover:bg-[#EF1717] hover:border-[#EF1717] hover:text-white transition-colors"
                >
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
              </div>
              <p className="text-[12.5px] text-white/50 mt-5 leading-relaxed">
                428 Grant Avenue<br />San Francisco, CA
              </p>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-white/50">
            <p>© {new Date().getFullYear()} CHOPSTIX Chinese Restaurant. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <a href="#contact" className="hover:text-white transition-colors">Privacy</a>
              <a href="#contact" className="hover:text-white transition-colors">Terms</a>
              <a href="#menu" className="hover:text-white transition-colors">Allergen Info</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
