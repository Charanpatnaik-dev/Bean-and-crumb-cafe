import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  formatINR,
  type MenuCategory,
  type MenuItem,
} from '../data/menu';
import { MenuVisual } from './MenuVisual';

interface MenuShowcaseProps {
  selectedCategory: MenuCategory;
  onSelectCategory: (category: MenuCategory) => void;
  quantities: Record<string, number>;
  onAddToCart: (item: MenuItem) => void;
  onIncrement: (itemId: string) => void;
  onDecrement: (itemId: string) => void;
}

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

interface MenuCardProps {
  item: MenuItem;
  qtyInCart: number;
  index: number;
  featuredWide?: boolean;
  onAddToCart: (item: MenuItem) => void;
  onIncrement: (itemId: string) => void;
  onDecrement: (itemId: string) => void;
}

function MenuCard({
  item,
  qtyInCart,
  index,
  featuredWide = false,
  onAddToCart,
  onIncrement,
  onDecrement,
}: MenuCardProps) {
  const savings =
    item.regularPrice && item.regularPrice > item.price
      ? item.regularPrice - item.price
      : 0;

  return (
    <motion.article
      layout="position"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      exit={{ opacity: 0, y: 12 }}
      transition={{
        duration: 0.5,
        delay: Math.min(index * 0.06, 0.24),
        ease: EASE_EDITORIAL,
      }}
      className={`group flex flex-col overflow-hidden rounded-2xl border border-[#22130C]/10 bg-white shadow-[0_6px_24px_-16px_rgba(44,25,16,0.2)] transition-[transform,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#D96B1B]/40 hover:shadow-[0_24px_48px_-24px_rgba(217,107,27,0.28)] ${
        featuredWide ? 'md:flex-row' : ''
      }`}
    >
      <div
        className={`relative overflow-hidden bg-[#F3E7D8] ${
          featuredWide
            ? 'aspect-[4/3] w-full md:aspect-auto md:w-[48%] md:shrink-0 md:min-h-[250px]'
            : 'aspect-[4/3] w-full'
        }`}
      >
        <MenuVisual item={item} />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2 text-[11px] font-semibold tracking-wide text-[#5E4638]">
          <span className="text-[#D96B1B] uppercase">
            {item.category}
            {savings > 0 && (
              <>
                <span className="mx-1.5 text-[#5E4638]/40" aria-hidden="true">
                  ·
                </span>
                <span className="normal-case text-[#2D6A4F]">Save {formatINR(savings)}</span>
              </>
            )}
          </span>
          {item.servingNote && <span className="truncate text-right font-medium">{item.servingNote}</span>}
        </div>

        <h3 className="mt-2.5 font-display text-xl leading-snug font-semibold tracking-tight text-[#22130C] sm:text-[22px]">
          {item.name}
        </h3>

        <p className="mt-2 flex-1 text-sm leading-relaxed text-[#5E4638]">{item.description}</p>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#22130C]/8 pt-4">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-bold text-[#22130C] tabular-nums">
              {formatINR(item.price)}
            </span>
            {item.regularPrice && (
              <span className="text-xs text-[#5E4638]/70 line-through tabular-nums">
                {formatINR(item.regularPrice)}
              </span>
            )}
          </div>

          {qtyInCart === 0 ? (
            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={() => onAddToCart(item)}
              className="inline-flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-full bg-[#22130C] px-4 py-2 text-xs font-semibold text-[#FFF9F0] transition-colors hover:bg-[#D96B1B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B1B]"
            >
              <Plus className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
              Add to Cart
            </motion.button>
          ) : (
            <div
              className="inline-flex shrink-0 items-center rounded-full border border-[#D96B1B]/40 bg-[#FFF4E4]"
              role="group"
              aria-label={`Quantity for ${item.name}`}
            >
              <motion.button
                type="button"
                whileTap={{ scale: 0.88 }}
                onClick={() => onDecrement(item.id)}
                aria-label={`Decrease quantity of ${item.name}`}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-l-full text-[#22130C] transition-colors hover:bg-[#D96B1B]/20 focus-visible:outline-2 focus-visible:outline-[#D96B1B]"
              >
                <Minus className="h-3.5 w-3.5" strokeWidth={2.2} />
              </motion.button>
              <span className="min-w-7 text-center text-xs font-bold text-[#22130C] tabular-nums">
                {qtyInCart}
              </span>
              <motion.button
                type="button"
                whileTap={{ scale: 0.88 }}
                onClick={() => onIncrement(item.id)}
                aria-label={`Increase quantity of ${item.name}`}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-r-full text-[#22130C] transition-colors hover:bg-[#D96B1B]/20 focus-visible:outline-2 focus-visible:outline-[#D96B1B]"
              >
                <Plus className="h-3.5 w-3.5" strokeWidth={2.2} />
              </motion.button>
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function MenuShowcase({
  selectedCategory,
  onSelectCategory,
  quantities,
  onAddToCart,
  onIncrement,
  onDecrement,
}: MenuShowcaseProps) {
  const filteredItems =
    selectedCategory === 'All'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === selectedCategory);

  const coffeeAndBakes = MENU_ITEMS.filter(
    (item) => item.category === 'Coffee' || item.category === 'Morning Bakes'
  );
  const seasonalItems = MENU_ITEMS.filter((item) => item.category === 'Seasonal');
  const beanItems = MENU_ITEMS.filter((item) => item.category === 'Beans');

  return (
    <section
      id="menu"
      className="relative scroll-mt-24 bg-gradient-to-b from-[#FFF9F0] via-[#FFF6EA] to-[#FFF9F0] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Animated Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
          className="flex flex-col gap-6 border-b border-[#22130C]/10 pb-8 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-[#2D6A4F] uppercase">
              Daily Selection
            </p>
            <h2 className="mt-2 font-display text-[clamp(2.2rem,4vw,3.5rem)] leading-[1.04] font-medium tracking-tight text-[#22130C]">
              Crafted to order,{' '}
              <span className="italic text-[#D96B1B]">served warm.</span>
            </h2>
            <p className="mt-2.5 text-sm text-[#5E4638] tabular-nums">
              {selectedCategory === 'All' ? 'Complete menu' : selectedCategory}
              <span className="mx-2 text-[#22130C]/25" aria-hidden="true">
                ·
              </span>
              {filteredItems.length} {filteredItems.length === 1 ? 'offering' : 'offerings'}
            </p>
          </div>

          {/* Layout-Animated Category Tabs */}
          <div
            role="tablist"
            aria-label="Filter menu by category"
            className="inline-flex w-full items-center gap-1 overflow-x-auto rounded-full border border-[#D96B1B]/18 bg-[#F5EBDC] p-1.5 sm:w-auto"
          >
            {MENU_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectCategory(category)}
                  className={`relative shrink-0 cursor-pointer whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B1B] sm:px-5 sm:text-[13px] ${
                    isActive ? 'text-[#FFF9F0]' : 'text-[#5E4638] hover:text-[#22130C]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-menu-tab"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#D96B1B] shadow-[0_6px_18px_-6px_rgba(217,107,27,0.7)]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Filtered Content with AnimatePresence */}
        <AnimatePresence mode="wait">
          {selectedCategory === 'All' ? (
            <motion.div
              key="all-view"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
              className="mt-12 space-y-14"
            >
              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
                {coffeeAndBakes.map((item, idx) => (
                  <MenuCard
                    key={item.id}
                    item={item}
                    qtyInCart={quantities[item.id] ?? 0}
                    index={idx}
                    onAddToCart={onAddToCart}
                    onIncrement={onIncrement}
                    onDecrement={onDecrement}
                  />
                ))}
              </div>

              <div>
                <div className="mb-6 flex items-baseline justify-between border-b border-[#22130C]/10 pb-3">
                  <h3 className="font-display text-2xl font-medium tracking-tight text-[#22130C]">
                    Seasonal Pairings
                  </h3>
                  <span className="text-xs font-medium text-[#2D6A4F]">
                    Curated morning &amp; afternoon sets
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
                  {seasonalItems.map((item, idx) => (
                    <MenuCard
                      key={item.id}
                      item={item}
                      qtyInCart={quantities[item.id] ?? 0}
                      index={idx}
                      featuredWide
                      onAddToCart={onAddToCart}
                      onIncrement={onIncrement}
                      onDecrement={onDecrement}
                    />
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-6 flex items-baseline justify-between border-b border-[#22130C]/10 pb-3">
                  <h3 className="font-display text-2xl font-medium tracking-tight text-[#22130C]">
                    Take Home Beans
                  </h3>
                  <span className="text-xs font-medium text-[#5E4638]">
                    Roasted weekly in small batches
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
                  {beanItems.map((item, idx) => (
                    <MenuCard
                      key={item.id}
                      item={item}
                      qtyInCart={quantities[item.id] ?? 0}
                      index={idx}
                      featuredWide
                      onAddToCart={onAddToCart}
                      onIncrement={onIncrement}
                      onDecrement={onDecrement}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
              className={`mt-10 grid gap-7 ${
                filteredItems.length === 2
                  ? 'grid-cols-1 lg:grid-cols-2'
                  : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
              }`}
            >
              {filteredItems.map((item, idx) => (
                <MenuCard
                  key={item.id}
                  item={item}
                  qtyInCart={quantities[item.id] ?? 0}
                  index={idx}
                  featuredWide={filteredItems.length === 2}
                  onAddToCart={onAddToCart}
                  onIncrement={onIncrement}
                  onDecrement={onDecrement}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
