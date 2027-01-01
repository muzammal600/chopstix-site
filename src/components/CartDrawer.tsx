import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bike,
  CheckCircle2,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Store,
  Trash2,
  X,
} from 'lucide-react';
import {
  CartItem,
  FulfillmentType,
  OrderRecord,
  PaymentMethod,
} from '../types';
import {
  FREE_DELIVERY_THRESHOLD,
  STANDARD_DELIVERY_FEE,
  TAX_RATE,
} from '../data/menu';
import { DishImage } from './DishImage';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (dishId: string, delta: number) => void;
  onRemoveItem: (dishId: string) => void;
  onClearCart: () => void;
  onBrowseMenu: () => void;
}

type DrawerStep = 'cart' | 'checkout' | 'confirmation';

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onBrowseMenu,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('cart');
  const [fulfillment, setFulfillment] = useState<FulfillmentType>('delivery');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cash');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && step === 'checkout' && items.length === 0) {
      setStep('cart');
    }
  }, [isOpen, step, items.length]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, i) => sum + i.dish.price * i.quantity, 0);
  const qualifiesFreeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD;
  const deliveryFee =
    fulfillment === 'pickup' || items.length === 0 || qualifiesFreeDelivery
      ? 0
      : STANDARD_DELIVERY_FEE;
  const tax = subtotal * TAX_RATE;
  const total = subtotal + deliveryFee + tax;
  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const freeProgress = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);

  const handlePlaceOrder = (e: FormEvent) => {
    e.preventDefault();
    if (customerName.trim().length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (phone.trim().length < 7) {
      setFormError('Please enter a valid phone number.');
      return;
    }
    if (fulfillment === 'delivery' && address.trim().length < 6) {
      setFormError('Please enter your full delivery address.');
      return;
    }

    setFormError('');
    const orderNum = `CHX-${Math.floor(1000 + Math.random() * 9000)}`;
    const record: OrderRecord = {
      orderNumber: orderNum,
      createdAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
      items: [...items],
      subtotal,
      deliveryFee,
      tax,
      total,
      fulfillment,
      paymentMethod,
      customerName: customerName.trim(),
      phone: phone.trim(),
      address:
        fulfillment === 'delivery'
          ? address.trim()
          : '428 Grant Avenue, San Francisco, CA 94108',
      notes: notes.trim(),
      estimatedTime: fulfillment === 'delivery' ? '25–35 min' : '15–20 min',
    };

    setConfirmedOrder(record);
    onClearCart();
    setStep('confirmation');
  };

  const handleResetAndClose = () => {
    setStep('cart');
    setConfirmedOrder(null);
    setFormError('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping cart">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
        onClick={handleResetAndClose}
        aria-hidden="true"
      />

      {/* Slide-Over Panel */}
      <div className="relative z-10 w-full max-w-[460px] h-full bg-white shadow-[-16px_0_48px_rgba(0,0,0,0.14)] flex flex-col">
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-black/[0.08]">
          <div className="flex items-center gap-3">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('cart')}
                aria-label="Back to cart"
                className="w-8 h-8 rounded-full hover:bg-black/[0.05] flex items-center justify-center text-[#111111] transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2 className="font-display font-bold text-[19px] text-[#111111]">
              {step === 'cart' && `Your Order (${items.reduce((s, i) => s + i.quantity, 0)})`}
              {step === 'checkout' && 'Checkout Details'}
              {step === 'confirmation' && 'Order Confirmed'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close cart drawer"
            className="w-9 h-9 rounded-full border border-black/[0.08] flex items-center justify-center text-[#111111] hover:border-[#EF1717]/40 hover:text-[#EF1717] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* STEP 1: CART ITEMS */}
        {step === 'cart' && (
          <>
            {items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
                <span className="w-16 h-16 rounded-full bg-[#F5F5F5] text-[#666666] flex items-center justify-center mb-4">
                  <ShoppingBag className="w-7 h-7" />
                </span>
                <h3 className="font-display font-bold text-[20px] text-[#111111] mb-2">
                  Your cart is empty
                </h3>
                <p className="text-[14px] text-[#666666] max-w-[28ch] mb-6">
                  Add wok-tossed noodles, dumplings, or soups to begin your order.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onBrowseMenu();
                  }}
                  className="inline-flex items-center gap-2 bg-[#EF1717] hover:bg-[#D21212] text-white text-[14px] font-semibold px-6 py-3 rounded-full transition-colors"
                >
                  Explore Menu
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <>
                {/* Free Delivery Progress */}
                <div className="px-6 py-3.5 bg-[#FAFAFA] border-b border-black/[0.06]">
                  <p className="text-[13px] font-medium text-[#111111] mb-2">
                    {qualifiesFreeDelivery ? (
                      <span className="text-[#EF1717] font-semibold">
                        You unlocked Free Delivery on this order.
                      </span>
                    ) : (
                      <>
                        Add{' '}
                        <span className="font-bold tabular-nums text-[#EF1717]">
                          ${remainingForFree.toFixed(2)}
                        </span>{' '}
                        more for Free Delivery
                      </>
                    )}
                  </p>
                  <div className="h-1.5 w-full rounded-full bg-black/[0.08] overflow-hidden">
                    <div
                      className="h-full bg-[#EF1717] rounded-full transition-all duration-300"
                      style={{ width: `${freeProgress}%` }}
                    />
                  </div>
                </div>

                {/* Items List */}
                <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-black/[0.07]">
                  {items.map(({ dish, quantity }) => (
                    <div key={dish.id} className="py-4 flex items-center gap-4">
                      <div className="w-[74px] h-[74px] shrink-0 flex items-center justify-center bg-white">
                        <DishImage
                          src={dish.image}
                          alt={dish.name}
                          className="w-full h-full object-contain"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-display font-bold text-[15px] text-[#111111] leading-snug truncate">
                            {dish.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(dish.id)}
                            aria-label={`Remove ${dish.name}`}
                            className="text-[#999999] hover:text-[#EF1717] transition-colors shrink-0 p-1"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <p className="text-[12.5px] text-[#666666] mb-3">
                          ${dish.price.toFixed(2)} each
                        </p>

                        <div className="flex items-center justify-between">
                          <div className="inline-flex items-center gap-2 border border-black/[0.12] rounded-full px-1 py-0.5">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(dish.id, -1)}
                              aria-label={`Decrease quantity of ${dish.name}`}
                              className="w-6 h-6 rounded-full hover:bg-black/[0.06] flex items-center justify-center text-[#111111]"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="min-w-[18px] text-center text-[13px] font-bold tabular-nums">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(dish.id, 1)}
                              aria-label={`Increase quantity of ${dish.name}`}
                              className="w-6 h-6 rounded-full hover:bg-black/[0.06] flex items-center justify-center text-[#111111]"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <span className="font-display font-bold text-[15px] text-[#111111] tabular-nums">
                            ${(dish.price * quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Summary & Checkout CTA */}
                <div className="border-t border-black/[0.08] px-6 py-5 bg-white">
                  {/* Quick Fulfillment Preview */}
                  <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#F4F4F4] mb-4">
                    <button
                      type="button"
                      onClick={() => setFulfillment('delivery')}
                      className={`flex items-center justify-center gap-2 py-2 rounded-lg text-[13px] font-semibold transition-all ${
                        fulfillment === 'delivery'
                          ? 'bg-white text-[#111111] shadow-sm'
                          : 'text-[#666666] hover:text-[#111111]'
                      }`}
                    >
                      <Bike className="w-4 h-4 text-[#EF1717]" />
                      Delivery
                    </button>
                    <button
                      type="button"
                      onClick={() => setFulfillment('pickup')}
                      className={`flex items-center justify-center gap-2 py-2 rounded-lg text-[13px] font-semibold transition-all ${
                        fulfillment === 'pickup'
                          ? 'bg-white text-[#111111] shadow-sm'
                          : 'text-[#666666] hover:text-[#111111]'
                      }`}
                    >
                      <Store className="w-4 h-4 text-[#EF1717]" />
                      Pickup
                    </button>
                  </div>

                  <div className="space-y-2 text-[13.5px] mb-5">
                    <div className="flex justify-between text-[#555555]">
                      <span>Subtotal</span>
                      <span className="tabular-nums font-medium text-[#111111]">
                        ${subtotal.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between text-[#555555]">
                      <span>{fulfillment === 'delivery' ? 'Delivery' : 'Pickup'}</span>
                      <span className="tabular-nums font-medium text-[#111111]">
                        {deliveryFee === 0 ? 'Free' : `$${deliveryFee.toFixed(2)}`}
                      </span>
                    </div>
                    <div className="flex justify-between text-[#555555]">
                      <span>Tax (8%)</span>
                      <span className="tabular-nums font-medium text-[#111111]">
                        ${tax.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between pt-2.5 border-t border-black/[0.08] text-[16px] font-bold text-[#111111]">
                      <span>Total</span>
                      <span className="tabular-nums text-[#EF1717]">
                        ${total.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setStep('checkout')}
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#EF1717] hover:bg-[#D21212] text-white text-[15px] font-semibold py-3.5 rounded-full transition-colors shadow-[0_10px_24px_rgba(239,23,23,0.25)]"
                  >
                    Proceed to Checkout
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </>
            )}
          </>
        )}

        {/* STEP 2: CHECKOUT FORM */}
        {step === 'checkout' && (
          <form onSubmit={handlePlaceOrder} className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
              {/* Delivery vs Pickup Switch */}
              <div>
                <p className="text-[13px] font-semibold text-[#111111] mb-2">
                  How would you like to receive your order?
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setFulfillment('delivery')}
                    className={`flex items-center justify-center gap-2 py-3 rounded-xl border text-[13.5px] font-semibold transition-all ${
                      fulfillment === 'delivery'
                        ? 'border-[#EF1717] bg-[#EF1717]/[0.05] text-[#EF1717]'
                        : 'border-black/[0.1] text-[#111111] hover:border-black/25'
                    }`}
                  >
                    <Bike className="w-4 h-4" />
                    Delivery
                  </button>
                  <button
                    type="button"
                    onClick={() => setFulfillment('pickup')}
                    className={`flex items-center justify-center gap-2 py-3 rounded-xl border text-[13.5px] font-semibold transition-all ${
                      fulfillment === 'pickup'
                        ? 'border-[#EF1717] bg-[#EF1717]/[0.05] text-[#EF1717]'
                        : 'border-black/[0.1] text-[#111111] hover:border-black/25'
                    }`}
                  >
                    <Store className="w-4 h-4" />
                    Pickup
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-[13px] font-semibold text-[#111111] mb-1.5"
                >
                  Full Name *
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-4 py-2.5 rounded-xl border border-black/[0.12] text-[14px] text-[#111111] focus:border-[#EF1717] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-phone"
                  className="block text-[13px] font-semibold text-[#111111] mb-1.5"
                >
                  Phone Number *
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 (415) 555-0142"
                  className="w-full px-4 py-2.5 rounded-xl border border-black/[0.12] text-[14px] text-[#111111] focus:border-[#EF1717] focus:outline-none"
                />
              </div>

              {fulfillment === 'delivery' ? (
                <div>
                  <label
                    htmlFor="checkout-address"
                    className="block text-[13px] font-semibold text-[#111111] mb-1.5"
                  >
                    Delivery Address *
                  </label>
                  <textarea
                    id="checkout-address"
                    rows={2}
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Street address, apartment/suite, city"
                    className="w-full px-4 py-2.5 rounded-xl border border-black/[0.12] text-[14px] text-[#111111] focus:border-[#EF1717] focus:outline-none resize-none"
                  />
                </div>
              ) : (
                <div className="rounded-xl bg-[#FAFAFA] border border-black/[0.08] p-4 flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#EF1717] shrink-0 mt-0.5" />
                  <div className="text-[13px]">
                    <p className="font-bold text-[#111111]">Pickup Location</p>
                    <p className="text-[#555555] mt-0.5">
                      428 Grant Avenue, San Francisco, CA 94108
                    </p>
                    <p className="text-[#EF1717] font-semibold mt-1">
                      Estimated ready in 15–20 minutes
                    </p>
                  </div>
                </div>
              )}

              <div>
                <p className="text-[13px] font-semibold text-[#111111] mb-2">
                  Payment Method
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cash')}
                    className={`py-2.5 px-3 rounded-xl border text-[13px] font-semibold transition-all ${
                      paymentMethod === 'cash'
                        ? 'border-[#111111] bg-[#111111] text-white'
                        : 'border-black/[0.1] text-[#111111] hover:border-black/25'
                    }`}
                  >
                    {fulfillment === 'delivery' ? 'Cash on Delivery' : 'Cash at Pickup'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card_on_delivery')}
                    className={`py-2.5 px-3 rounded-xl border text-[13px] font-semibold transition-all ${
                      paymentMethod === 'card_on_delivery'
                        ? 'border-[#111111] bg-[#111111] text-white'
                        : 'border-black/[0.1] text-[#111111] hover:border-black/25'
                    }`}
                  >
                    {fulfillment === 'delivery' ? 'Card on Delivery' : 'Card at Pickup'}
                  </button>
                </div>
              </div>

              <div>
                <label
                  htmlFor="checkout-notes"
                  className="block text-[13px] font-semibold text-[#111111] mb-1.5"
                >
                  Notes / Spice Preference (Optional)
                </label>
                <input
                  id="checkout-notes"
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Extra chili oil, chopsticks, gate code..."
                  className="w-full px-4 py-2.5 rounded-xl border border-black/[0.12] text-[14px] text-[#111111] focus:border-[#EF1717] focus:outline-none"
                />
              </div>

              {formError && (
                <p className="text-[13px] font-semibold text-[#EF1717]" role="alert">
                  {formError}
                </p>
              )}
            </div>

            <div className="border-t border-black/[0.08] px-6 py-5 bg-white">
              <div className="flex justify-between items-baseline mb-4">
                <span className="text-[14px] text-[#555555]">
                  Total ({items.reduce((s, i) => s + i.quantity, 0)} items)
                </span>
                <span className="font-display font-extrabold text-[22px] text-[#EF1717] tabular-nums">
                  ${total.toFixed(2)}
                </span>
              </div>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#EF1717] hover:bg-[#D21212] text-white text-[15px] font-semibold py-3.5 rounded-full transition-colors shadow-[0_10px_24px_rgba(239,23,23,0.25)]"
              >
                Place Order
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}

        {/* STEP 3: ORDER CONFIRMATION */}
        {step === 'confirmation' && confirmedOrder && (
          <div className="flex-1 overflow-y-auto px-6 py-8 flex flex-col">
            <div className="text-center mb-7">
              <span className="w-16 h-16 rounded-full bg-[#EF1717]/10 text-[#EF1717] inline-flex items-center justify-center mb-4">
                <CheckCircle2 className="w-9 h-9" />
              </span>
              <h3 className="font-display font-bold text-[24px] text-[#111111] mb-1">
                Order #{confirmedOrder.orderNumber} Confirmed
              </h3>
              <p className="text-[14px] text-[#555555]">
                Our kitchen has fired the woks. Estimated{' '}
                {confirmedOrder.fulfillment === 'delivery' ? 'delivery' : 'pickup'}:{' '}
                <strong className="text-[#111111]">
                  {confirmedOrder.estimatedTime}
                </strong>
              </p>
            </div>

            <div className="rounded-2xl border border-black/[0.08] bg-[#FAFAFA] p-5 space-y-4 mb-6 text-[13.5px]">
              <div className="flex justify-between pb-3 border-b border-black/[0.07]">
                <span className="text-[#666666]">Customer</span>
                <span className="font-semibold text-[#111111]">
                  {confirmedOrder.customerName}
                </span>
              </div>
              <div className="flex justify-between pb-3 border-b border-black/[0.07]">
                <span className="text-[#666666]">Phone</span>
                <span className="font-semibold text-[#111111] tabular-nums">
                  {confirmedOrder.phone}
                </span>
              </div>
              <div className="flex justify-between gap-4 pb-3 border-b border-black/[0.07]">
                <span className="text-[#666666] shrink-0">
                  {confirmedOrder.fulfillment === 'delivery' ? 'Deliver To' : 'Pickup At'}
                </span>
                <span className="font-semibold text-[#111111] text-right">
                  {confirmedOrder.address}
                </span>
              </div>

              <div className="space-y-2 pb-3 border-b border-black/[0.07]">
                {confirmedOrder.items.map(({ dish, quantity }) => (
                  <div key={dish.id} className="flex justify-between">
                    <span className="text-[#333333]">
                      {quantity}× {dish.name}
                    </span>
                    <span className="font-semibold tabular-nums text-[#111111]">
                      ${(dish.price * quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between text-[15px] font-bold text-[#111111]">
                <span>Total Due</span>
                <span className="tabular-nums text-[#EF1717]">
                  ${confirmedOrder.total.toFixed(2)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleResetAndClose}
              className="mt-auto w-full bg-[#111111] hover:bg-[#EF1717] text-white text-[14.5px] font-semibold py-3.5 rounded-full transition-colors"
            >
              Done &amp; Return to Menu
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
