import React, { useState } from 'react';
import { SupplierProduct, StoreProduct } from '../types';
import { SUPPLIER_PRODUCTS } from '../data';
import { Search, Plus, Check, Star, Truck, ShieldAlert, BadgeDollarSign, Cpu, Coffee, Activity, Wallet, Droplet, Sun, Wind, Eye } from 'lucide-react';

interface SupplierMarketplaceProps {
  importedProducts: StoreProduct[];
  onImport: (product: SupplierProduct) => void;
}

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Cpu,
  Coffee,
  Activity,
  Wallet,
  Droplet,
  Sun,
  Wind,
  Eye,
};

export const SupplierMarketplace: React.FC<SupplierMarketplaceProps> = ({ importedProducts, onImport }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Electronics', 'Kitchen', 'Fitness', 'Accessories'];

  const filteredProducts = SUPPLIER_PRODUCTS.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          product.supplierName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const isAlreadyImported = (productId: string) => {
    return importedProducts.some(p => p.id === productId);
  };

  return (
    <div className="space-y-6">
      {/* Search & Category Filter Header */}
      <div className="bg-white rounded-2xl border border-neutral-100 p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Filters */}
        <div className="flex flex-wrap gap-1.5 order-2 md:order-1">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all ${
                selectedCategory === cat
                  ? 'bg-neutral-900 text-white shadow-xs'
                  : 'bg-neutral-50 text-neutral-600 hover:bg-neutral-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full md:w-80 order-1 md:order-2">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search wholesale catalog..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-1.5 rounded-xl border border-neutral-200 focus:border-neutral-900 text-xs focus:ring-0 outline-hidden transition-all placeholder:text-neutral-400 text-neutral-800"
          />
        </div>
      </div>

      {/* Supplier Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-neutral-100">
          <ShieldAlert className="w-10 h-10 text-neutral-400 mx-auto mb-3" />
          <h3 className="text-sm font-semibold text-neutral-800">No Wholesale Products Found</h3>
          <p className="text-xs text-neutral-500 mt-1">Try resetting your filters or modifying your search query.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map(product => {
            const isImported = isAlreadyImported(product.id);
            const potentialProfit = product.suggestedRetailPrice - product.supplierPrice - product.shippingCost;
            const marginPercent = Math.round((potentialProfit / product.suggestedRetailPrice) * 100);
            
            // Resolve icon safely
            const TargetIcon = ICON_MAP[product.iconName] || Cpu;

            return (
              <div 
                key={product.id} 
                className="bg-white rounded-2xl border border-neutral-100 overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                {/* Visual Header */}
                <div className={`p-6 flex flex-col justify-between relative h-36 ${product.imageColor}`}>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-widest font-semibold bg-white/20 px-2.5 py-1 rounded-full backdrop-blur-xs">
                      {product.category}
                    </span>
                    <div className="flex items-center gap-1 text-amber-300 font-medium text-xs">
                      <Star className="w-3.5 h-3.5 fill-amber-300 stroke-amber-300" />
                      <span>{product.rating}</span>
                    </div>
                  </div>
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center mb-2">
                      <TargetIcon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="font-semibold text-sm line-clamp-1 text-white">{product.title}</h3>
                  </div>
                </div>

                {/* Info and Pricing */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  {/* Supplier info & description */}
                  <div>
                    <div className="flex justify-between items-center text-[11px] text-neutral-400 mb-1.5">
                      <span>Supplier: <strong className="text-neutral-700 font-medium">{product.supplierName}</strong></span>
                      <span className="flex items-center gap-0.5 text-neutral-500">
                        <Truck className="w-3 h-3" /> {product.estimatedDays} days shipping
                      </span>
                    </div>
                    <p className="text-xs text-neutral-500 line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>
                  </div>

                  {/* Financial Stats Matrix */}
                  <div className="grid grid-cols-2 gap-2 p-2 bg-neutral-50 rounded-xl text-center border border-neutral-100">
                    <div>
                      <span className="text-[10px] text-neutral-400 uppercase tracking-wider block">Wholesale Cost</span>
                      <span className="text-xs font-bold text-neutral-800">${product.supplierPrice.toFixed(2)}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-neutral-400 uppercase tracking-wider block">Est. Shipping</span>
                      <span className="text-xs font-semibold text-neutral-600">${product.shippingCost.toFixed(2)}</span>
                    </div>
                    <div className="col-span-2 border-t border-neutral-200/50 pt-1.5 mt-1 grid grid-cols-2">
                      <div>
                        <span className="text-[10px] text-neutral-400 uppercase tracking-wider block">Suggested Retail</span>
                        <span className="text-xs font-semibold text-neutral-700">${product.suggestedRetailPrice.toFixed(2)}</span>
                      </div>
                      <div className="border-l border-neutral-200/50">
                        <span className="text-[10px] text-emerald-600 uppercase tracking-wider font-semibold block">Est. Profit Margin</span>
                        <span className="text-xs font-bold text-emerald-600">+${potentialProfit.toFixed(2)} ({marginPercent}%)</span>
                      </div>
                    </div>
                  </div>

                  {/* Import Button */}
                  <button
                    onClick={() => !isImported && onImport(product)}
                    disabled={isImported}
                    className={`w-full py-2 px-4 rounded-xl font-medium text-xs flex items-center justify-center gap-1.5 transition-all duration-200 ${
                      isImported
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-100 cursor-not-allowed'
                        : 'bg-neutral-900 text-white hover:bg-neutral-800 active:scale-98 shadow-xs hover:shadow-sm'
                    }`}
                  >
                    {isImported ? (
                      <>
                        <Check className="w-4 h-4" /> Imported to Store
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" /> Import to Storefront Catalog
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
