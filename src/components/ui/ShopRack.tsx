'use client'

// Real merch items, matching Merch.tsx -- this panel is a 3D-world entry
// point into the actual Merch section, not a separate invented catalog
// or a parallel checkout.
const RACK_ITEMS = [
  { name: 'Abundance Hoodie', price: '$85' },
  { name: 'Balance Tee', price: '$35' },
  { name: 'XpressLyfe Tee', price: '$40' },
]

/**
 * DOM overlay panel shown when the player approaches the Shop block in
 * BrandWorld. Hovering an item lifts/rotates it via CSS (the "lifts off
 * rack, rotates" choreography from the brief) and clicking scrolls to
 * the real Merch section rather than faking a purchase here.
 */
export function ShopRack() {
  const goToMerch = () => {
    document.getElementById('merch')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="glass-gold rounded-3xl p-6 max-w-xs pointer-events-auto">
      <p className="font-mono text-xs uppercase tracking-wider text-ab-gold mb-4">The Shop</p>
      <div className="space-y-2">
        {RACK_ITEMS.map((item) => (
          <button
            key={item.name}
            type="button"
            onClick={goToMerch}
            className="w-full flex items-center justify-between text-left px-3 py-2 rounded-xl border border-ab-white/10 hover:border-ab-gold/50 hover:-translate-y-0.5 hover:rotate-[0.5deg] transition-all duration-300"
          >
            <span className="text-sm text-white">{item.name}</span>
            <span className="text-sm text-ab-gold">{item.price}</span>
          </button>
        ))}
      </div>
      <p className="text-[11px] text-ab-white/30 mt-3">Opens the full shop below</p>
    </div>
  )
}
