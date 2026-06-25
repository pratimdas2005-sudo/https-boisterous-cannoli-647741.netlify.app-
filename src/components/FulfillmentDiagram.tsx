import React from 'react';
import { ShoppingBag, ArrowRight, Package, Truck, User, CreditCard } from 'lucide-react';

interface FulfillmentDiagramProps {
  activeStep?: 'idle' | 'customer_pays' | 'you_pay_supplier' | 'supplier_ships';
}

export const FulfillmentDiagram: React.FC<FulfillmentDiagramProps> = ({ activeStep = 'idle' }) => {
  const steps = [
    {
      id: 'customer',
      title: '1. Customer Order',
      desc: 'Customer buys product from your storefront at your retail price.',
      icon: User,
      color: 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300',
      activeColor: 'ring-4 ring-indigo-400 dark:ring-indigo-700 animate-pulse',
      isCurrent: activeStep === 'customer_pays'
    },
    {
      id: 'storefront',
      title: '2. Your Storefront (You)',
      desc: 'You receive order & retail payment. You keep the profit margin.',
      icon: ShoppingBag,
      color: 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300',
      activeColor: 'ring-4 ring-emerald-400 dark:ring-emerald-700 animate-pulse',
      isCurrent: activeStep === 'idle' || activeStep === 'customer_pays' || activeStep === 'you_pay_supplier'
    },
    {
      id: 'supplier',
      title: '3. Supplier Payment',
      desc: 'You pay supplier the wholesale price. They process the order.',
      icon: CreditCard,
      color: 'border-amber-500 bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300',
      activeColor: 'ring-4 ring-amber-400 dark:ring-amber-700 animate-pulse',
      isCurrent: activeStep === 'you_pay_supplier'
    },
    {
      id: 'shipping',
      title: '4. Direct Fulfillment',
      desc: 'Supplier ships product directly to your customer with your label.',
      icon: Truck,
      color: 'border-sky-500 bg-sky-50 text-sky-700 dark:bg-sky-950/40 dark:text-sky-300',
      activeColor: 'ring-4 ring-sky-400 dark:ring-sky-700 animate-pulse',
      isCurrent: activeStep === 'supplier_ships'
    }
  ];

  return (
    <div className="bg-white rounded-2xl border border-neutral-100 p-6 shadow-xs transition-all duration-300">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 id="diagram-title" className="text-lg font-semibold text-neutral-800 tracking-tight">The Dropshipping Flowchart</h2>
          <p className="text-xs text-neutral-500">See how your business model functions behind the scenes without inventory.</p>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-50 border border-emerald-100 rounded-full text-xs text-emerald-700 font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
          No Inventory Required
        </div>
      </div>

      {/* Grid Flowchart */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          return (
            <div key={step.id} className="relative flex flex-col items-center">
              {/* Connector line for large screens */}
              {idx < 3 && (
                <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-0.5 border-t border-dashed border-neutral-200 z-0">
                  <div className={`absolute top-[-4px] right-0 w-2 h-2 rounded-full bg-neutral-300 ${step.isCurrent ? 'bg-primary animate-ping' : ''}`} />
                </div>
              )}

              {/* Step Card */}
              <div 
                className={`w-full flex flex-col items-center text-center p-4 rounded-xl border transition-all duration-300 z-10 ${step.color} ${step.isCurrent ? step.activeColor : 'opacity-85 hover:opacity-100'}`}
              >
                <div className="w-12 h-12 rounded-full flex items-center justify-center bg-white dark:bg-neutral-900 border border-neutral-200/50 shadow-xs mb-3">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-semibold mb-1 tracking-tight">{step.title}</h3>
                <p className="text-xs text-neutral-600 leading-relaxed">{step.desc}</p>
              </div>

              {/* Vertical arrow for mobile */}
              {idx < 3 && (
                <div className="block md:hidden my-2 text-neutral-400">
                  <ArrowRight className="w-5 h-5 rotate-90" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Concept Key Insight Block */}
      <div className="mt-5 p-4 bg-slate-50 border border-slate-100 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-700">
        <div>
          <span className="font-semibold text-slate-900 block mb-0.5">💡 Core Golden Rule: Wholesale &lt; Retail</span>
          <span>You take payments at your custom retail prices, pay the wholesale supplier, and the margin remains your pure profit. Your main job is marketing, storefront design, and customer support.</span>
        </div>
        <div className="shrink-0 flex items-center gap-1 px-3 py-1.5 bg-indigo-50 text-indigo-700 rounded-lg border border-indigo-100 font-medium">
          <span>Profit = Retail - (Wholesale + Ship)</span>
        </div>
      </div>
    </div>
  );
};
