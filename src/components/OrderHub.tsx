import React, { useState } from 'react';
import { Order, StoreProduct, OrderStatus } from '../types';
import { 
  Plus, DollarSign, Truck, Package, ShieldCheck, Mail, MapPin, 
  ArrowRight, AlertCircle, RefreshCw, Send, CheckCircle2 
} from 'lucide-react';

interface OrderHubProps {
  orders: Order[];
  importedProducts: StoreProduct[];
  balance: number;
  onGenerateOrder: () => void;
  onFulfillOrder: (orderId: string) => void;
  onShipOrder: (orderId: string) => void;
  onDeliverOrder: (orderId: string) => void;
  setactiveStep: (step: 'idle' | 'customer_pays' | 'you_pay_supplier' | 'supplier_ships') => void;
}

export const OrderHub: React.FC<OrderHubProps> = ({
  orders,
  importedProducts,
  balance,
  onGenerateOrder,
  onFulfillOrder,
  onShipOrder,
  onDeliverOrder,
  setactiveStep,
}) => {
  const [filter, setFilter] = useState<OrderStatus | 'all'>('all');

  const filteredOrders = orders.filter(order => {
    if (filter === 'all') return true;
    return order.status === filter;
  });

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'awaiting_fulfillment':
        return (
          <span className="px-2.5 py-1 bg-amber-50 text-amber-700 border border-amber-200 rounded-full text-[10px] font-semibold uppercase tracking-wider">
            Awaiting Fulfillment
          </span>
        );
      case 'processing':
        return (
          <span className="px-2.5 py-1 bg-indigo-50 text-indigo-700 border border-indigo-200 rounded-full text-[10px] font-semibold uppercase tracking-wider flex items-center gap-1">
            <RefreshCw className="w-3 h-3 animate-spin" /> Fulfilling with Supplier
          </span>
        );
      case 'shipped':
        return (
          <span className="px-2.5 py-1 bg-sky-50 text-sky-700 border border-sky-200 rounded-full text-[10px] font-semibold uppercase tracking-wider">
            In Transit (Shipped)
          </span>
        );
      case 'delivered':
        return (
          <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full text-[10px] font-semibold uppercase tracking-wider">
            Delivered ✓
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Simulation Controls Header */}
      <div className="bg-gradient-to-r from-neutral-900 to-neutral-800 text-white rounded-2xl p-6 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-bold tracking-tight">Order & Fulfillment Hub</h2>
          <p className="text-xs text-neutral-300 mt-1 max-w-xl">
            Simulate a customer placing an order on your storefront. You will receive their payment immediately, then you must pay the supplier to ship the item directly to them.
          </p>
        </div>

        <button
          onClick={() => {
            onGenerateOrder();
            setactiveStep('customer_pays');
            setTimeout(() => setactiveStep('idle'), 4000);
          }}
          disabled={importedProducts.length === 0}
          className={`shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-semibold text-xs transition-all shadow-md active:scale-98 ${
            importedProducts.length === 0
              ? 'bg-neutral-700 text-neutral-400 cursor-not-allowed border border-neutral-600'
              : 'bg-emerald-500 hover:bg-emerald-400 text-white'
          }`}
        >
          <Plus className="w-4 h-4" /> ⚡ Place Simulated Customer Order
        </button>
      </div>

      {importedProducts.length === 0 && (
        <div className="p-4 bg-red-50/50 border border-red-100 rounded-2xl flex items-start gap-3">
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
          <div className="text-xs text-red-900">
            <span className="font-semibold block mb-0.5">⚠️ Store Setup Required!</span>
            You cannot receive simulated orders because your **Storefront Catalog** is empty. Go to the **Wholesale Marketplace** tab to import products first!
          </div>
        </div>
      )}

      {/* Orders Filter Tabs */}
      <div className="flex border-b border-neutral-100 pb-px">
        {(['all', 'awaiting_fulfillment', 'processing', 'shipped', 'delivered'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setFilter(tab)}
            className={`px-4 py-2 text-xs font-semibold border-b-2 -mb-px transition-all uppercase tracking-wider ${
              filter === tab
                ? 'border-neutral-900 text-neutral-900'
                : 'border-transparent text-neutral-400 hover:text-neutral-600'
            }`}
          >
            {tab === 'all' ? 'All Orders' : tab.replace('_', ' ')}
          </button>
        ))}
      </div>

      {/* Orders Listing */}
      {filteredOrders.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-neutral-100">
          <Package className="w-10 h-10 text-neutral-300 mx-auto mb-3" />
          <h3 className="text-sm font-semibold text-neutral-800">No Orders in this Status</h3>
          <p className="text-xs text-neutral-500 mt-1">
            {filter === 'all' 
              ? 'Click the green button above to simulate customer traffic and place an order!'
              : `There are no orders marked as ${filter.replace('_', ' ')}.`}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map(order => {
            const wholesaleBill = order.totalSupplierCost + order.shippingCost;
            const netMargin = order.totalRetailPaid - wholesaleBill;
            const isAffordable = balance >= wholesaleBill;

            return (
              <div 
                key={order.id} 
                className="bg-white rounded-2xl border border-neutral-100 overflow-hidden shadow-xs hover:border-neutral-200 transition-all"
              >
                {/* Header Row */}
                <div className="p-4 bg-neutral-50/70 border-b border-neutral-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-neutral-800">{order.orderNumber}</span>
                    <span className="text-xs text-neutral-400">
                      {new Date(order.orderDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <div>{getStatusBadge(order.status)}</div>
                </div>

                {/* Main Body */}
                <div className="p-5 grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Column 1: Items & Financial Flow */}
                  <div className="space-y-3">
                    <h4 className="text-[11px] uppercase tracking-wider font-bold text-neutral-400">Purchased Items</h4>
                    <div className="space-y-2">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between items-start text-xs">
                          <div>
                            <p className="font-semibold text-neutral-800">{item.productTitle}</p>
                            <p className="text-neutral-400 text-[10px]">Qty: {item.quantity}</p>
                          </div>
                          <span className="font-mono font-bold text-neutral-800">
                            ${(item.retailPrice * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-dashed border-neutral-100 flex justify-between items-center text-xs">
                      <span className="text-neutral-500">Retail Revenue:</span>
                      <span className="font-mono font-bold text-emerald-600">+${order.totalRetailPaid.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Column 2: Customer Delivery Details */}
                  <div className="space-y-3 lg:border-l lg:border-neutral-100 lg:pl-6">
                    <h4 className="text-[11px] uppercase tracking-wider font-bold text-neutral-400">Shipping Direct-To</h4>
                    <div className="space-y-2 text-xs">
                      <div className="flex items-center gap-2 text-neutral-700 font-medium">
                        <Mail className="w-3.5 h-3.5 text-neutral-400" />
                        <span>{order.customerName} ({order.customerEmail})</span>
                      </div>
                      <div className="flex items-start gap-2 text-neutral-600">
                        <MapPin className="w-3.5 h-3.5 text-neutral-400 shrink-0 mt-0.5" />
                        <div>
                          <p>{order.shippingAddress.street}</p>
                          <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}</p>
                          <p className="font-medium text-[10px] uppercase tracking-wider text-neutral-400">{order.shippingAddress.country}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Column 3: Dropshipping Ledger & Actions */}
                  <div className="space-y-3 lg:border-l lg:border-neutral-100 lg:pl-6 bg-slate-50/50 p-4 rounded-xl border border-neutral-100/50 flex flex-col justify-between">
                    <div>
                      <h4 className="text-[11px] uppercase tracking-wider font-bold text-neutral-400 mb-2">Fulfillment Ledger</h4>
                      <div className="space-y-1.5 text-xs">
                        <div className="flex justify-between text-neutral-500">
                          <span>Wholesale Goods:</span>
                          <span>${order.totalSupplierCost.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-neutral-500">
                          <span>Supplier Shipping:</span>
                          <span>${order.shippingCost.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between font-semibold text-neutral-800 pt-1.5 border-t border-neutral-200/50">
                          <span>Total Supplier Bill:</span>
                          <span>${wholesaleBill.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between font-bold text-emerald-600">
                          <span>Your Kept Margin:</span>
                          <span>+${netMargin.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>

                    {/* Interactive Button Based on Status */}
                    <div className="pt-4">
                      {order.status === 'awaiting_fulfillment' && (
                        <div>
                          <button
                            onClick={() => {
                              onFulfillOrder(order.id);
                              setactiveStep('you_pay_supplier');
                            }}
                            disabled={!isAffordable}
                            className={`w-full py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition-all ${
                              isAffordable
                                ? 'bg-indigo-600 hover:bg-indigo-500 text-white active:scale-98'
                                : 'bg-neutral-100 text-neutral-400 cursor-not-allowed border border-neutral-200'
                            }`}
                          >
                            <DollarSign className="w-3.5 h-3.5" /> Fulfill (Pay Supplier Wholesale ${wholesaleBill.toFixed(2)})
                          </button>
                          {!isAffordable && (
                            <p className="text-[10px] text-red-500 text-center mt-1 font-medium">
                              Insufficient wallet balance to cover supplier costs. Add simulated funds in the header!
                            </p>
                          )}
                        </div>
                      )}

                      {order.status === 'processing' && (
                        <div className="space-y-2">
                          <button
                            onClick={() => {
                              onShipOrder(order.id);
                              setactiveStep('supplier_ships');
                            }}
                            className="w-full py-2 px-3 bg-amber-500 hover:bg-amber-400 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm active:scale-98 transition-all"
                          >
                            <Send className="w-3.5 h-3.5" /> Trigger Supplier Shipping
                          </button>
                          <p className="text-[10px] text-neutral-400 text-center">
                            The supplier is packing the box. Click to simulate the supplier issuing the shipment.
                          </p>
                        </div>
                      )}

                      {order.status === 'shipped' && (
                        <div className="space-y-2">
                          <div className="p-2 bg-sky-50 border border-sky-100 rounded-lg text-[11px] text-sky-800">
                            <p className="font-semibold">Tracking Information:</p>
                            <p className="font-mono mt-0.5">{order.trackingNumber}</p>
                          </div>
                          <button
                            onClick={() => {
                              onDeliverOrder(order.id);
                              setactiveStep('idle');
                            }}
                            className="w-full py-2 px-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm active:scale-98 transition-all"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" /> Mark as Delivered
                          </button>
                        </div>
                      )}

                      {order.status === 'delivered' && (
                        <div className="flex items-center justify-center gap-1.5 text-xs text-emerald-600 font-bold py-1 bg-emerald-50 rounded-lg border border-emerald-100">
                          <ShieldCheck className="w-4 h-4" /> Order Fully Dispatched
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
