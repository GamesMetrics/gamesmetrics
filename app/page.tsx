import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Games Metrics — Is your subscription worth it?',
  description: 'Real-time catalog value, Metacritic scores and trends for Xbox Game Pass and PlayStation Plus.',
}

const tiers = [
  { badge: 'ESSENTIAL', name: 'Essential', price: '$9.99', value: '$2,840', games: '52 games', bar: 28, featured: false, platform: 'Xbox' },
  { badge: 'PREMIUM', name: 'Premium', price: '$14.99', value: '$6,120', games: '214 games', bar: 58, featured: false, platform: 'Xbox' },
  { badge: 'ULTIMATE ★', name: 'Ultimate', price: '$29.99', value: '$10,350', games: '500+ games', bar: 100, featured: true, platform: 'Xbox' },
  { badge: 'PC', name: 'PC Game Pass', price: '$16.49', value: '$8,920', games: '430+ games', bar: 85, featured: false, platform: 'Xbox' },
]

const recentGames = [
  { title: 'Halo Infinite', price: '$59.99' },
  { title: 'Forza Horizon 5', price: '$59.99' },
  { title: 'Starfield', price: '$69.99' },
  { title: 'Sea of Thieves', price: '$39.99' },
  { title: 'Hollow Knight', price: '$14.99' },
  { title: 'A Plague Tale: Requiem', price: '$49.99' },
]

const months = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Apr']
const heights = [55, 60, 58, 65, 62, 70, 75, 72, 80, 78, 85, 100]

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0f0a] text-[#e8f5e8] font-sans">

      {/* Nav */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-[#1a2e1a]">
        <span className="text-[#00ff41] font-black text-lg tracking-widest">GAMES METRICS</span>
        <div className="flex gap-6 text-xs text-[#4a6e4a] font-mono">
          <span className="cursor-pointer hover:text-[#00ff41] transition-colors">Xbox</span>
          <span className="cursor-pointer hover:text-[#00ff41] transition-colors">PlayStation</span>
          <span className="cursor-pointer hover:text-[#00ff41] transition-colors">Compare</span>
          <span className="cursor-pointer hover:text-[#00ff41] transition-colors">Trends</span>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-8 pt-16 pb-10 border-b border-[#1a2e1a]">
        <p className="font-mono text-[11px] text-[#00ff41] tracking-[3px] mb-4">UPDATED APR 2026</p>
        <h1 className="text-5xl font-black leading-tight mb-3">
          Is your subscription<br />
          <span className="text-[#00ff41]">worth it?</span>
        </h1>
        <p className="font-mono text-sm text-[#4a6e4a] mb-8">
          // real-time catalog value · metacritic scores · monthly trends
        </p>
        <div className="flex gap-2">
          {['Xbox Game Pass', 'PlayStation Plus', 'All platforms'].map((tab, i) => (
            <button key={tab} className={`px-5 py-2 border rounded text-xs font-mono transition-colors ${i === 0 ? 'border-[#00ff41] text-[#00ff41] bg-[#00ff4108]' : 'border-[#1a2e1a] text-[#4a6e4a] hover:border-[#00ff41] hover:text-[#00ff41]'}`}>
              {tab}
            </button>
          ))}
        </div>
      </section>

      {/* Tiers */}
      <section className="grid grid-cols-4 gap-3 px-8 py-10 border-b border-[#1a2e1a]">
        {tiers.map((tier) => (
          <div key={tier.name} className={`bg-[#0d180d] rounded-lg p-5 border ${tier.featured ? 'border-[#00ff41]' : 'border-[#1a2e1a]'}`}>
            <p className="font-mono text-[10px] text-[#00ff41] tracking-widest mb-2">{tier.badge}</p>
            <p className="text-lg font-black mb-1">{tier.name}</p>
            <p className="font-mono text-xs text-[#4a6e4a] mb-5">{tier.price} / month</p>
            <p className="font-mono text-[10px] text-[#4a6e4a] mb-1">CATALOG VALUE</p>
            <p className="text-3xl font-black text-[#00ff41]">{tier.value} <span className="text-sm text-[#4a6e4a] font-normal">USD</span></p>
            <p className="font-mono text-[11px] text-[#4a6e4a] mt-2">{tier.games}</p>
            <div className="h-[2px] bg-[#1a2e1a] rounded mt-4">
              <div className="h-full bg-[#00ff41] rounded" style={{ width: `${tier.bar}%` }} />
            </div>
          </div>
        ))}
      </section>

      {/* Chart */}
      <section className="px-8 py-8 border-b border-[#1a2e1a]">
        <p className="font-mono text-[11px] text-[#4a6e4a] tracking-widest mb-5">// CATALOG VALUE TREND — ULTIMATE (12 MONTHS)</p>
        <div className="bg-[#0d180d] border border-[#1a2e1a] rounded-lg p-5 flex items-end gap-2 h-44">
          {months.map((month, i) => (
            <div key={i} className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full bg-[#1a2e1a] rounded-t relative" style={{ height: '80px' }}>
                <div
                  className="absolute bottom-0 w-full bg-[#00ff41] rounded-t opacity-70"
                  style={{ height: `${heights[i]}%` }}
                />
              </div>
              <span className={`font-mono text-[9px] ${i === 11 ? 'text-[#00ff41]' : 'text-[#4a6e4a]'}`}>{month}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Recently Added */}
      <section className="px-8 py-8 border-b border-[#1a2e1a]">
        <p className="font-mono text-[11px] text-[#4a6e4a] tracking-widest mb-5">// RECENTLY ADDED</p>
        <div className="grid grid-cols-3 gap-2">
          {recentGames.map((game) => (
            <div key={game.title} className="bg-[#0d180d] border border-[#1a2e1a] rounded-lg px-3 py-2.5 flex items-center justify-between">
              <span className="text-xs font-bold truncate max-w-[140px]">{game.title}</span>
              <span className="font-mono text-[11px] text-[#00ff41] ml-2">{game.price}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="px-8 py-4 flex justify-between items-center">
        <span className="font-mono text-[10px] text-[#2a3e2a]">© 2026 GAMESMETRICS.GG — DATA UPDATED 2X/MONTH</span>
        <span className="font-mono text-[10px] text-[#2a3e2a]">POWERED BY ITAD + MICROSOFT STORE API</span>
      </footer>

    </main>
  )
}