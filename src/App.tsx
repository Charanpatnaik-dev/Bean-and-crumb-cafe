/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { CartDrawer } from './components/CartDrawer';
import { CraftStory } from './components/CraftStory';
import { EditorialMarquee } from './components/EditorialMarquee';
import { MenuShowcase } from './components/MenuShowcase';
import { Navbar } from './components/Navbar';
import { ParallaxHero } from './components/ParallaxHero';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { VisitFooter } from './components/VisitFooter';
import {
  MENU_ITEMS,
  type CartEntry,
  type MenuCategory,
  type MenuItem,
} from './data/menu';

const CART_STORAGE_KEY = 'bean-and-crumb-cart-v1';
const NOTE_STORAGE_KEY = 'bean-and-crumb-note-v1';

function loadInitialCart(): Record<string, number> {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const validIds = new Set(MENU_ITEMS.map((item) => item.id));
    const sanitized: Record<string, number> = {};
    for (const [id, qty] of Object.entries(parsed)) {
      if (validIds.has(id) && typeof qty === 'number' && Number.isInteger(qty) && qty > 0) {
        sanitized[id] = qty;
      }
    }
    return sanitized;
  } catch {
    return {};
  }
}

function loadInitialNote(): string {
  try {
    return window.localStorage.getItem(NOTE_STORAGE_KEY) ?? '';
  } catch {
    return '';
  }
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('All');
  const [quantities, setQuantities] = useState<Record<string, number>>(loadInitialCart);
  const [note, setNote] = useState<string>(loadInitialNote);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(quantities));
    } catch {
      // Ignore storage quota issues in restricted browser contexts.
    }
  }, [quantities]);

  useEffect(() => {
    try {
      window.localStorage.setItem(NOTE_STORAGE_KEY, note);
    } catch {
      // Ignore storage quota issues in restricted browser contexts.
    }
  }, [note]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const cartEntries: CartEntry[] = useMemo(() => {
    return MENU_ITEMS.filter((item) => (quantities[item.id] ?? 0) > 0).map((item) => ({
      item,
      quantity: quantities[item.id],
    }));
  }, [quantities]);

  const totalItems = useMemo(
    () => cartEntries.reduce((sum, entry) => sum + entry.quantity, 0),
    [cartEntries]
  );

  const showToast = (message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 2600);
  };

  const handleAddToCart = (item: MenuItem) => {
    setQuantities((prev) => ({
      ...prev,
      [item.id]: (prev[item.id] ?? 0) + 1,
    }));
    showToast(`Added ${item.name} to cart`);
  };

  const handleIncrement = (itemId: string) => {
    setQuantities((prev) => ({
      ...prev,
      [itemId]: (prev[itemId] ?? 0) + 1,
    }));
  };

  const handleDecrement = (itemId: string) => {
    setQuantities((prev) => {
      const current = prev[itemId] ?? 0;
      if (current <= 1) {
        const next = { ...prev };
        delete next[itemId];
        return next;
      }
      return { ...prev, [itemId]: current - 1 };
    });
  };

  const handleRemove = (itemId: string) => {
    setQuantities((prev) => {
      const next = { ...prev };
      delete next[itemId];
      return next;
    });
  };

  const handleClearCart = () => {
    setQuantities({});
    setNote('');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#FFF9F0] text-[#22130C]">
        {/* Fixed Subtle Parchment Grain Texture Overlay */}
        <div
          aria-hidden="true"
          className="paper-grain pointer-events-none fixed inset-0 z-[100] opacity-[0.025]"
        />

        {/* Pinned Amber-Copper Reading Progress Bar */}
        <ScrollProgressBar />

        {/* Floating Glassmorphic Pill Navbar */}
        <Navbar totalItems={totalItems} onOpenCart={() => setIsCartOpen(true)} />

        <main>
          <ParallaxHero />
          <EditorialMarquee />
          <MenuShowcase
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            quantities={quantities}
            onAddToCart={handleAddToCart}
            onIncrement={handleIncrement}
            onDecrement={handleDecrement}
          />
          <CraftStory />
        </main>

        <VisitFooter />

        {/* Tactile Add-to-Cart Toast */}
        <AnimatePresence>
          {toastMessage && !isCartOpen && (
            <motion.div
              key={toastMessage}
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none fixed inset-x-0 bottom-6 z-40 flex justify-center px-4"
            >
              <div className="pointer-events-auto flex items-center gap-4 rounded-full border border-[#F29F3D]/25 bg-[#1D110B] px-5 py-3 text-sm text-[#FFF9F0] shadow-[0_20px_50px_-15px_rgba(29,17,11,0.6)]">
                <span>{toastMessage}</span>
                <button
                  type="button"
                  onClick={() => {
                    setToastMessage(null);
                    setIsCartOpen(true);
                  }}
                  className="cursor-pointer whitespace-nowrap font-semibold text-[#F29F3D] transition-colors hover:text-[#FFF9F0]"
                >
                  View Cart
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Slide-Over Cart Drawer */}
        <CartDrawer
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          entries={cartEntries}
          note={note}
          onNoteChange={setNote}
          onIncrement={handleIncrement}
          onDecrement={handleDecrement}
          onRemove={handleRemove}
          onClear={handleClearCart}
        />
      </div>
    </MotionConfig>
  );
}
