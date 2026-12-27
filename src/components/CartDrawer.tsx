import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, MessageCircle, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import {
  buildOrderMessage,
  buildWhatsAppUrl,
  formatINR,
  type CartEntry,
} from '../data/menu';
import { MenuVisual } from './MenuVisual';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  entries: CartEntry[];
  note: string;
  onNoteChange: (value: string) => void;
  onIncrement: (itemId: string) => void;
  onDecrement: (itemId: string) => void;
  onRemove: (itemId: string) => void;
  onClear: () => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  entries,
  note,
  onNoteChange,
  onIncrement,
  onDecrement,
  onRemove,
  onClear,
}: CartDrawerProps) {
  const [copied, setCopied] = useState(false);

  const totalCount = entries.reduce((sum, entry) => sum + entry.quantity, 0);
  const totalAmount = entries.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0);
  const totalSavings = entries.reduce((sum, entry) => {
    if (!entry.item.regularPrice) return sum;
    return sum + (entry.item.regularPrice - entry.item.price) * entry.quantity;
  }, 0);

  const whatsappUrl = buildWhatsAppUrl(entries, note);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleCopyOrder = async () => {
    if (entries.length === 0) return;
    try {
      await navigator.clipboard.writeText(buildOrderMessage(entries, note));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50">
          {/* Backdrop Blur */}
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            aria-label="Close cart drawer"
            onClick={onClose}
            className="absolute inset-0 bg-[#1D110B]/58 backdrop-blur-sm"
          />

          {/* Slide-Over Panel */}
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Your cart"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-[#FFF9F0] text-[#22130C] shadow-[0_0_80px_-20px_rgba(29,17,11,0.55)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#22130C]/10 px-6 py-5">
              <div>
                <h2 className="font-display text-2xl font-medium tracking-tight text-[#22130C]">
                  Your Order
                </h2>
                <p className="mt-0.5 text-xs text-[#5E4638] tabular-nums">
                  {totalCount === 0
                    ? 'Your bag is empty'
                    : `${totalCount} ${totalCount === 1 ? 'item' : 'items'} selected`}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close cart"
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#5E4638] transition-colors hover:bg-[#22130C]/8 hover:text-[#22130C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B1B]"
              >
                <X className="h-5 w-5" strokeWidth={1.7} />
              </button>
            </div>

            {/* Scrollable Line Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {entries.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#D96B1B]/20 bg-white text-[#D96B1B]">
                    <ShoppingBag className="h-6 w-6" strokeWidth={1.6} />
                  </div>
                  <h3 className="font-display text-xl font-medium text-[#22130C]">
                    Nothing brewing yet
                  </h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#5E4638]">
                    Add a pour-over, morning bake, or roasted bag from the menu to begin your
                    WhatsApp order.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-6 cursor-pointer rounded-full bg-[#22130C] px-6 py-2.5 text-sm font-semibold text-[#FFF9F0] transition-colors hover:bg-[#D96B1B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B1B]"
                  >
                    Browse Menu
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-[#22130C]/10">
                  {entries.map(({ item, quantity }) => (
                    <motion.li
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ duration: 0.22 }}
                      className="flex gap-4 py-4 first:pt-1"
                    >
                      <div className="h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-[#F3E7D8]">
                        <MenuVisual item={item} size="thumb" />
                      </div>

                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h3 className="truncate font-display text-base font-semibold text-[#22130C]">
                              {item.name}
                            </h3>
                            <p className="mt-0.5 text-xs text-[#5E4638] tabular-nums">
                              {formatINR(item.price)} each
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onRemove(item.id)}
                            aria-label={`Remove ${item.name}`}
                            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#5E4638] transition-colors hover:bg-[#22130C]/8 hover:text-[#22130C] focus-visible:outline-2 focus-visible:outline-[#D96B1B]"
                          >
                            <Trash2 className="h-4 w-4" strokeWidth={1.6} />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between gap-2">
                          <div
                            className="inline-flex items-center rounded-full border border-[#22130C]/15 bg-white"
                            role="group"
                            aria-label={`Quantity for ${item.name}`}
                          >
                            <button
                              type="button"
                              onClick={() => onDecrement(item.id)}
                              aria-label={`Decrease quantity of ${item.name}`}
                              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-l-full text-[#22130C] transition-colors hover:bg-[#D96B1B]/15 focus-visible:outline-2 focus-visible:outline-[#D96B1B]"
                            >
                              <Minus className="h-3.5 w-3.5" strokeWidth={2} />
                            </button>
                            <span className="min-w-8 text-center text-xs font-semibold text-[#22130C] tabular-nums">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onIncrement(item.id)}
                              aria-label={`Increase quantity of ${item.name}`}
                              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-r-full text-[#22130C] transition-colors hover:bg-[#D96B1B]/15 focus-visible:outline-2 focus-visible:outline-[#D96B1B]"
                            >
                              <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                            </button>
                          </div>

                          <span className="text-sm font-bold text-[#22130C] tabular-nums">
                            {formatINR(item.price * quantity)}
                          </span>
                        </div>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer Checkout Summary */}
            {entries.length > 0 && (
              <div className="border-t border-[#22130C]/10 bg-white px-6 py-5">
                <div className="mb-4">
                  <label
                    htmlFor="order-note"
                    className="mb-1.5 block text-xs font-semibold tracking-wide text-[#22130C]"
                  >
                    Name &amp; Table / Delivery Note
                  </label>
                  <textarea
                    id="order-note"
                    rows={2}
                    value={note}
                    onChange={(event) => onNoteChange(event.target.value)}
                    placeholder="e.g. Aarav · Table 4, oat milk, less sweet"
                    className="w-full resize-none rounded-xl border border-[#22130C]/15 bg-[#FFF9F0] px-3.5 py-2.5 text-sm text-[#22130C] placeholder:text-[#5E4638]/65 focus:border-[#D96B1B] focus:outline-none focus:ring-2 focus:ring-[#D96B1B]/20"
                  />
                </div>

                <div className="mb-4 space-y-1.5 text-sm">
                  <div className="flex items-center justify-between text-[#5E4638]">
                    <span>Subtotal</span>
                    <span className="tabular-nums">{formatINR(totalAmount + totalSavings)}</span>
                  </div>
                  {totalSavings > 0 && (
                    <div className="flex items-center justify-between text-[#2D6A4F]">
                      <span>Pairing savings</span>
                      <span className="font-semibold tabular-nums">−{formatINR(totalSavings)}</span>
                    </div>
                  )}
                  <div className="flex items-baseline justify-between border-t border-[#22130C]/10 pt-2.5">
                    <span className="text-sm font-semibold text-[#22130C]">Total</span>
                    <span className="font-display text-2xl font-semibold text-[#22130C] tabular-nums">
                      {formatINR(totalAmount)}
                    </span>
                  </div>
                  <p className="text-xs text-[#5E4638]">
                    Pay at the counter or upon delivery. Opens directly in WhatsApp.
                  </p>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#D96B1B] to-[#C2550E] px-5 py-3.5 text-sm font-semibold text-[#FFF9F0] shadow-[0_12px_26px_-12px_rgba(217,107,27,0.8)] transition-all hover:from-[#B8510B] hover:to-[#9F4307] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B1B]"
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={2} />
                  Order on WhatsApp
                </a>

                <div className="mt-3 flex items-center justify-between text-xs">
                  <button
                    type="button"
                    onClick={handleCopyOrder}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded px-1.5 py-1 font-medium text-[#5E4638] transition-colors hover:text-[#22130C] focus-visible:outline-2 focus-visible:outline-[#D96B1B]"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#2D6A4F]" strokeWidth={2} />
                        Copied order summary
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" strokeWidth={1.8} />
                        Copy order text
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={onClear}
                    className="cursor-pointer rounded px-1.5 py-1 font-medium text-[#5E4638] transition-colors hover:text-[#22130C] focus-visible:outline-2 focus-visible:outline-[#D96B1B]"
                  >
                    Clear cart
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
