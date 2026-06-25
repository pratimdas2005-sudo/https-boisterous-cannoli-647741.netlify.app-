import React from 'react';
import { Transaction, StoreStats } from '../types';
import { 
  TrendingUp, ArrowDownRight, ArrowUpRight, Coins, 
  Receipt, Wallet, CircleDollarSign, CalendarDays 
} from 'lucide-react';

interface FinancialDashboardProps {
  stats: StoreStats;
  transactions: Transaction[];
  onAddFunds: () => void;
  onResetStats: () => void;
}

export const FinancialDashboard: React.FC<FinancialDashboardProps> = ({
  stats,
  transactions,
  onAddFunds,
  onResetStats
}) => {
  const marginPercent = stats.totalRevenue > 0 
    ? Math.round((stats.totalProfit / stats.totalRevenue) * 100) 
    : 0;

  // Let's build a quick custom CSS-based visual tracking of transactions
  const maxAmount = transactions.length > 0 
    ? Math.max(...transactions.map(t => t.amount)) 
    : 100;

  return (
    <div className="space-y-6">
      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Wallet Balance */}
        <div className="bg-white rounded-2xl border border-neutral-100 p-5 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] text-neutral-400 uppercase tracking-wider font-semibold block">Store Bank Balance</span>
            <span className="text-xl font-bold text-neutral-800 tracking-tight">${stats.balance.toFixed(2)}</span>
            <button
              onClick={onAddFunds}
              className="text-[10px] text-indigo-600 font-bold hover:underline block mt-1 text-left"
            >
              + Inject Simulated Capital ($500)
            </button>
          </div>
          <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 border border-indigo-100">
            <Wallet className="w-5 h-5" />
          </div>
        </div>

        {/* Total Revenue */}
        <div className="bg-white rounded-2xl border border-neutral-100 p-5 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] text-neutral-400 uppercase tracking-wider font-semibold block">Total Revenue (Sales)</span>
            <span className="text-xl font-bold text-emerald-600 tracking-tight">${stats.totalRevenue.toFixed(2)}</span>
            <span className="text-[10px] text-neutral-400 block mt-1">Paid to you by customers</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 border border-emerald-100">
            <ArrowUpRight className="w-5 h-5" />
          </div>
        </div>

        {/* Cost of Goods Sold */}
        <div className="bg-white rounded-2xl border border-neutral-100 p-5 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] text-neutral-400 uppercase tracking-wider font-semibold block">Cost of Goods (COGS)</span>
            <span className="text-xl font-bold text-amber-600 tracking-tight">${stats.totalCOGS.toFixed(2)}</span>
            <span className="text-[10px] text-neutral-400 block mt-1">Wholesale + Shipping costs</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 border border-amber-100">
            <ArrowDownRight className="w-5 h-5" />
          </div>
        </div>

        {/* Net Profit & Margin */}
        <div className="bg-white rounded-2xl border border-neutral-100 p-5 shadow-xs flex items-center justify-between">
          <div>
            <span className="text-[10px] text-neutral-400 uppercase tracking-wider font-semibold block">Net Profit Margin</span>
            <span className="text-xl font-bold text-indigo-600 tracking-tight">
              ${stats.totalProfit.toFixed(2)}
            </span>
            <span className="text-[10px] text-indigo-600 font-semibold block mt-1">
              {marginPercent}% overall margin
            </span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 border border-indigo-100">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Ledger & Chart Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Visual Ledger */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-neutral-100 p-5 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-neutral-800 tracking-tight">Store Real-Time Ledger</h3>
              <p className="text-[11px] text-neutral-400">Chronological history of all retail income and wholesale payouts.</p>
            </div>
            <button
              onClick={onResetStats}
              className="text-[10px] text-neutral-400 hover:text-red-500 font-semibold uppercase tracking-wider"
            >
              Clear Ledger
            </button>
          </div>

          {transactions.length === 0 ? (
            <div className="text-center py-12 border border-dashed border-neutral-200 rounded-xl bg-neutral-50/50">
              <Receipt className="w-8 h-8 text-neutral-300 mx-auto mb-2" />
              <p className="text-xs text-neutral-500">No transactions recorded yet.</p>
              <p className="text-[10px] text-neutral-400 mt-0.5">Generate orders and fulfill them to populate the ledger.</p>
            </div>
          ) : (
            <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
              {transactions.map(t => (
                <div 
                  key={t.id} 
                  className={`p-3.5 rounded-xl border flex items-center justify-between gap-4 text-xs transition-all ${
                    t.type === 'sale' 
                      ? 'bg-emerald-50/40 border-emerald-100 text-emerald-900' 
                      : 'bg-amber-50/40 border-amber-100 text-amber-900'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      t.type === 'sale' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {t.type === 'sale' ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                    </div>
                    <div>
                      <p className="font-semibold">{t.description}</p>
                      <p className="text-[10px] text-neutral-400 flex items-center gap-1 mt-0.5">
                        <CalendarDays className="w-3 h-3" /> {new Date(t.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • Order: {t.orderId}
                      </p>
                    </div>
                  </div>
                  <span className="font-mono font-bold text-sm">
                    {t.type === 'sale' ? '+' : '-'}${t.amount.toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Dropshipping Educational Insights */}
        <div className="bg-white rounded-2xl border border-neutral-100 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-neutral-800 tracking-tight mb-2 flex items-center gap-1.5">
              <CircleDollarSign className="w-4 h-4 text-indigo-500" /> Capital Flow Breakdown
            </h3>
            <p className="text-xs text-neutral-500 leading-relaxed">
              Because you do not pre-purchase stock or manage warehousing, you never run the risk of dead inventory!
            </p>

            <div className="space-y-4 mt-4 text-xs">
              <div className="p-3 bg-neutral-50 rounded-xl border border-neutral-100">
                <span className="font-semibold text-neutral-800 block mb-0.5">🚀 No Upfront Inventory Risk</span>
                <span className="text-neutral-500">Traditional retail requires spending thousands of dollars upfront. In dropshipping, your supplier absorbs that risk completely.</span>
              </div>

              <div className="p-3 bg-neutral-50 rounded-xl border border-neutral-100">
                <span className="font-semibold text-neutral-800 block mb-0.5">🌍 Infinite Scalability</span>
                <span className="text-neutral-500">Your supplier manages staff and shipping routes. You can add hundreds of products to your catalog instantly with zero footprint.</span>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-neutral-100 flex items-center justify-between text-[11px] text-neutral-400">
            <span>Model: Storefront Intermediary</span>
            <span className="font-bold text-neutral-700">100% Asset-Light</span>
          </div>
        </div>
      </div>
    </div>
  );
};
