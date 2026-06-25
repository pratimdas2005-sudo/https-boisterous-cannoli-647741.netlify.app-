import React from 'react';
import { StoreProduct } from '../types';
import { DollarSign, Trash2, ArrowRight, ShieldAlert, Coins, HelpCircle, AlertCircle, ShoppingCart } from 'lucide-react';

interface StorefrontCatalogProps {
  importedProducts: StoreProduct[];
  onUpdatePrice: (productId: string, newPrice: number) => void;
  onRemove: (productId: string) => void;
  onNavigateToMarketplace: () => void;
}

export const StorefrontCatalog: React.FC<StorefrontCatalogProps> = ({
  importedProducts,
  onUpdatePrice,
  onRemove,
  onNavigateToMarketplace
}) => {
  if (importedProducts.length === 0) {
    return (
      <div className="text-center py-16 bg-white rounded-2xl border border-neutral-100 p-8 shadow-xs">
        <ShoppingCart className="w-12 h-12 text-neutral-300 mx-auto mb-4" />
        <h3 className="text-base font-bold text-neutral-800 tracking-tight">Your Storefront Catalog is Empty</h3>
        <p className="text-xs text-neutral-500 mt-1 max-w-sm mx-auto leading-relaxed">
          You are acting as the storefront! To sell goods, browse the wholesale marketplace, find high-margin products, and import them to your store.
        </p>
        <button
          onClick={onNavigateToMarketplace}
          className="mt-5 inline-flex items-center gap-1.5 px-4  py-2 rounded-xl bg-neutral-900 text-white text-xs font-medium hover:bg-neutral-800 active:scale-98 transition-all shadow-xs"
        >
          Browse Wholesale Marketplace <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Intro Explanation */}
      <div className="p-4 bg-indigo-50/50 border border-indigo-100 rounded-2xl flex items-start gap-3">
        <AlertCircle className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
        <div className="text-xs text-indigo-900">
          <span className="font-semibold block mb-0.5">💡 Retail Pricing Strategy</span>
          You don't purchase any of these products upfront! Set your custom **Retail Price**. When a simulated customer orders, they buy at your Retail Price. Then, you fulfill the order by purchasing from the supplier at their wholesale cost. Keep your margin high enough to cover shipping fees and marketing costs!
        </div>
      </div>

      {/* Grid of Storefront Products */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {importedProducts.map(product => {
          const wholesaleTotal = product.supplierPrice + product.shippingCost;
          const myMargin = product.retailPrice - wholesaleTotal;
          const marginPercent = product.retailPrice > 0 ? Math.round((myMargin / product.retailPrice) * 100) : 0;
          const isHealthyMargin = marginPercent >= 30;
          const isLosingMoney = myMargin <= 0;

          return (
            <div 
              key={product.id}
              className="bg-white rounded-2xl border border-neutral-100 p-5 flex flex-col md:flex-row justify-between gap-5 shadow-xs hover:border-neutral-200 transition-all"
            >
              {/* Product Info Left */}
              <div className="flex-1 flex gap-4">
                <div className={`w-14 h-14 rounded-xl shrink-0 ${product.imageColor} flex items-center justify-center font-bold text-xs shadow-xs`}>
                  {product.category.substring(0, 3).toUpperCase()}
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-neutral-800 line-clamp-1">{product.title}</h3>
                  <p className="text-[11px] text-neutral-400 mt-0.5">Supplier: {product.supplierName}</p>
                  <p className="text-xs text-neutral-500 line-clamp-2 mt-1 leading-relaxed">{product.description}</p>
                </div>
              </div>

              {/* Pricing Operations Right */}
              <div className="w-full md:w-56 shrink-0 flex flex-col justify-between border-t md:border-t-0 md:border-l border-neutral-100 pt-4 md:pt-0 md:pl-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-[11px] font-medium text-neutral-500">Retail Price ($)</label>
                    <span className="text-[10px] text-neutral-400">Wholesale: ${product.supplierPrice.toFixed(2)}</span>
                  </div>

                  {/* Price Input Block */}
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 text-xs font-semibold">$</span>
                    <input
                      type="number"
                      step="0.01"
                      min="1"
                      value={product.retailPrice}
                      onChange={(e) => {
                        const val = parseFloat(e.target.value);
                        onUpdatePrice(product.id, isNaN(val) ? 0 : val);
                      }}
                      className={`w-full pl-6 pr-12 py-1.5 rounded-xl border text-xs font-bold outline-hidden transition-all text-neutral-800 ${
                        isLosingMoney 
                          ? 'border-red-300 focus:border-red-500 focus:ring-red-500' 
                          : 'border-neutral-200 focus:border-neutral-900'
                      }`}
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-neutral-400 uppercase font-semibold">
                      USD
                    </span>
                  </div>

                  {/* Profit Calculations */}
                  <div className="space-y-1.5 text-xs">
                    <div className="flex justify-between text-[11px] text-neutral-400">
                      <span>Total Cost (COGS):</span>
                      <span>${wholesaleTotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between items-center pt-1.5 border-t border-dashed border-neutral-100">
                      <span className="font-medium text-neutral-600">Net Profit Margin:</span>
                      <span className={`font-bold ${
                        isLosingMoney 
                          ? 'text-red-500' 
                          : isHealthyMargin 
                            ? 'text-emerald-600' 
                            : 'text-amber-500'
                      }`}>
                        {isLosingMoney ? 'Losing Money!' : `+$${myMargin.toFixed(2)} (${marginPercent}%)`}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Operations Buttons */}
                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => onRemove(product.id)}
                    className="flex-1 py-1.5 px-3 rounded-lg border border-neutral-200 text-neutral-500 hover:text-red-600 hover:bg-red-50 hover:border-red-100 transition-all text-[11px] font-medium flex items-center justify-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Delete Item
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
