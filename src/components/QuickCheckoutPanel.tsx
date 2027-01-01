import { FormEvent, useEffect, useState } from 'react';
import {
  Banknote,
  CheckCircle2,
  CreditCard,
  Minus,
  Plus,
  X,
} from 'lucide-react';
import { Dish } from '../types';
import { HERO_PRAWN_NOODLE_IMAGE } from '../data/menu';
import { DishImage } from './DishImage';

interface QuickCheckoutPanelProps {
  dish: Dish | null;
  onClose: () => void;
}

type PaymentChoice = 'cod' | 'card';

export function QuickCheckoutPanel({ dish, onClose }: QuickCheckoutPanelProps) {
  const [quantity, setQuantity] = useState(1);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentChoice>('cod');
  const [error, setError] = useState('');
  const [orderNumber, setOrderNumber] = useState<string | null>(null);

  // Reset form state whenever a different dish is selected
  useEffect(() => {
    setQuantity(1);
    setError('');
    setOrderNumber(null);
  }, [dish?.id]);

  // Lock background scroll and allow Escape key to close
  useEffect(() => {
    if (!dish) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [dish, onClose]);

  if (!dish) return null;

  const displayImage =
    dish.id === 'chicken-chow-mein' ? HERO_PRAWN_NOODLE_IMAGE : dish.image;
  const totalPrice = dish.price * quantity;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (customerName.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (phone.trim().length < 7) {
      setError('Please enter a valid phone number.');
      return;
    }
    if (address.trim().length < 6) {
      setError('Please enter your delivery address.');
      return;
    }
    setError('');
    setOrderNumber(`CHX-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center md:items-stretch md:justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={`Checkout for ${dish.name}`}
    >
      {/* Dimmed Backdrop */}
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Responsive Panel: Bottom Sheet on Mobile, Right Slide-In Drawer on Desktop */}
      <div className="animate-checkout-panel relative z-10 w-full md:max-w-[440px] max-h-[92dvh] md:max-h-full md:h-full bg-white rounded-t-3xl md:rounded-none shadow-[0_-16px_48px_rgba(0,0,0,0.18)] md:shadow-[-16px_0_48px_rgba(0,0,0,0.16)] flex flex-col overflow-hidden">
        {/* Subtle Mobile Sheet Handle */}
        <div className="md:hidden flex justify-center pt-2.5 pb-1 shrink-0">
          <span className="w-10 h-1 rounded-full bg-black/15" aria-hidden="true" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-black/[0.08] shrink-0">
          <h2 className="font-display font-bold text-[19px] text-[#111111]">
            {orderNumber ? 'Order Confirmed' : 'Quick Checkout'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close checkout panel"
            className="w-9 h-9 rounded-full border border-black/[0.1] bg-white flex items-center justify-center text-[#111111] hover:border-[#EF1717]/40 hover:text-[#EF1717] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {orderNumber ? (
          /* Confirmation State */
          <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-8 flex flex-col">
            <div className="text-center mb-6">
              <span className="w-16 h-16 rounded-full bg-[#FDECEC] text-[#EF1717] inline-flex items-center justify-center mb-4">
                <CheckCircle2 className="w-9 h-9" />
              </span>
              <h3 className="font-display font-bold text-[22px] text-[#111111] mb-1.5">
                Order #{orderNumber} Placed
              </h3>
              <p className="text-[14px] text-[#555555]">
                Our kitchen is preparing your{' '}
                <strong className="text-[#111111]">{dish.name}</strong> fresh to order.
              </p>
            </div>

            <div className="rounded-2xl border border-black/[0.08] bg-[#FAFAFA] p-4 space-y-3 text-[13.5px] mb-6">
              <div className="flex items-center gap-3 pb-3 border-b border-black/[0.07]">
                <div className="w-14 h-14 rounded-xl bg-white border border-black/[0.06] shrink-0 flex items-center justify-center p-1 overflow-hidden">
                  <DishImage
                    src={displayImage}
                    alt={dish.name}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-display font-bold text-[15px] text-[#111111] truncate">
                    {dish.name}
                  </p>
                  <p className="text-[#666666] tabular-nums">
                    Qty: {quantity} × ${dish.price.toFixed(2)}
                  </p>
                </div>
                <span className="font-display font-extrabold text-[16px] text-[#EF1717] tabular-nums">
                  ${totalPrice.toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-[#666666]">Name</span>
                <span className="font-semibold text-[#111111] text-right">
                  {customerName.trim()}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#666666]">Phone</span>
                <span className="font-semibold text-[#111111] tabular-nums text-right">
                  {phone.trim()}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#666666] shrink-0">Address</span>
                <span className="font-semibold text-[#111111] text-right">
                  {address.trim()}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#666666]">Payment</span>
                <span className="font-semibold text-[#111111] text-right">
                  {paymentMethod === 'cod' ? 'Cash on Delivery' : 'Card'}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="mt-auto w-full bg-[#111111] hover:bg-[#EF1717] text-white text-[15px] font-bold py-3.5 rounded-full transition-colors"
            >
              Done
            </button>
          </div>
        ) : (
          /* Checkout Form */
          <form onSubmit={handleSubmit} className="flex-1 flex flex-col min-h-0">
            <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 space-y-5">
              {/* Selected Item Card */}
              <div className="flex items-center gap-4 p-3.5 rounded-2xl border border-black/[0.08] bg-[#FAFAFA]">
                <div className="w-[76px] h-[76px] rounded-xl bg-white border border-black/[0.06] shrink-0 flex items-center justify-center p-1 overflow-hidden">
                  <DishImage
                    src={displayImage}
                    alt={dish.name}
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-display font-bold text-[16px] text-[#111111] leading-snug">
                    {dish.name}
                  </h3>
                  <p className="text-[14px] font-bold text-[#EF1717] tabular-nums mt-0.5">
                    ${dish.price.toFixed(2)}
                  </p>

                  {/* Quantity (+/-) */}
                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-2 rounded-full bg-white border border-black/[0.12] px-1 py-0.5">
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        aria-label="Decrease quantity"
                        className="w-7 h-7 rounded-full hover:bg-black/[0.06] flex items-center justify-center text-[#111111] transition-colors"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="min-w-[20px] text-center text-[13.5px] font-bold tabular-nums text-[#111111]">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuantity((q) => q + 1)}
                        aria-label="Increase quantity"
                        className="w-7 h-7 rounded-full hover:bg-black/[0.06] flex items-center justify-center text-[#111111] transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <span className="text-[13.5px] font-bold text-[#111111] tabular-nums">
                      ${totalPrice.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Customer Name */}
              <div>
                <label
                  htmlFor="quick-name"
                  className="block text-[13px] font-bold text-[#111111] mb-1.5"
                >
                  Customer Name
                </label>
                <input
                  id="quick-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-2.5 rounded-xl border border-black/[0.12] text-[14px] text-[#111111] placeholder:text-[#999999] focus:border-[#EF1717] focus:outline-none transition-colors"
                />
              </div>

              {/* Phone Number */}
              <div>
                <label
                  htmlFor="quick-phone"
                  className="block text-[13px] font-bold text-[#111111] mb-1.5"
                >
                  Phone Number
                </label>
                <input
                  id="quick-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (415) 555-0142"
                  className="w-full px-4 py-2.5 rounded-xl border border-black/[0.12] text-[14px] text-[#111111] placeholder:text-[#999999] focus:border-[#EF1717] focus:outline-none transition-colors"
                />
              </div>

              {/* Delivery Address */}
              <div>
                <label
                  htmlFor="quick-address"
                  className="block text-[13px] font-bold text-[#111111] mb-1.5"
                >
                  Delivery Address
                </label>
                <textarea
                  id="quick-address"
                  rows={2}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Street address, apartment/suite, city"
                  className="w-full px-4 py-2.5 rounded-xl border border-black/[0.12] text-[14px] text-[#111111] placeholder:text-[#999999] focus:border-[#EF1717] focus:outline-none transition-colors resize-none"
                />
              </div>

              {/* Payment Method */}
              <div>
                <p className="text-[13px] font-bold text-[#111111] mb-2">
                  Payment Method
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`flex items-center justify-center gap-1.5 sm:gap-2 py-2.5 px-2.5 sm:px-3 rounded-xl border text-[12px] sm:text-[13px] font-bold leading-tight text-center transition-all min-w-0 ${
                      paymentMethod === 'cod'
                        ? 'border-[#EF1717] bg-[#FDECEC] text-[#EF1717]'
                        : 'border-black/[0.12] bg-white text-[#111111] hover:border-black/25'
                    }`}
                  >
                    <Banknote className="w-4 h-4 shrink-0" />
                    <span>Cash on Delivery</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`flex items-center justify-center gap-1.5 sm:gap-2 py-2.5 px-2.5 sm:px-3 rounded-xl border text-[12px] sm:text-[13px] font-bold leading-tight text-center transition-all min-w-0 ${
                      paymentMethod === 'card'
                        ? 'border-[#EF1717] bg-[#FDECEC] text-[#EF1717]'
                        : 'border-black/[0.12] bg-white text-[#111111] hover:border-black/25'
                    }`}
                  >
                    <CreditCard className="w-4 h-4 shrink-0" />
                    <span>Card</span>
                  </button>
                </div>
              </div>

              {error && (
                <p className="text-[13px] font-semibold text-[#EF1717]" role="alert">
                  {error}
                </p>
              )}
            </div>

            {/* Footer: Total + Place Order */}
            <div className="border-t border-black/[0.08] px-5 sm:px-6 py-4 bg-white shrink-0">
              <div className="flex items-baseline justify-between mb-3.5">
                <span className="text-[14px] font-medium text-[#555555]">
                  Total Price
                </span>
                <span className="font-display font-extrabold text-[22px] text-[#EF1717] tabular-nums">
                  ${totalPrice.toFixed(2)}
                </span>
              </div>

              <button
                type="submit"
                className="w-full bg-[#EF1717] hover:bg-[#D21212] text-white text-[15px] font-bold py-3.5 rounded-full transition-colors shadow-[0_10px_24px_rgba(239,23,23,0.26)]"
              >
                Place Order
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
