import { useState, useEffect } from 'react';
import { 
  ShoppingBag, ArrowRight, Package, Truck, User, 
  CreditCard, Activity, Coins, Database, RefreshCw, 
  Store, HelpCircle, CheckCircle, Flame, AlertCircle, Sparkles
} from 'lucide-react';
import { SupplierProduct, StoreProduct, Order, Transaction, StoreStats } from './types';
import { SUPPLIER_PRODUCTS, generateRandomOrder } from './data';
import { FulfillmentDiagram } from './components/FulfillmentDiagram';
import { SupplierMarketplace } from './components/SupplierMarketplace';
import { StorefrontCatalog } from './components/StorefrontCatalog';
import { OrderHub } from './components/OrderHub';
import { FinancialDashboard } from './components/FinancialDashboard';

// Helper to save to localStorage
const SAVE_KEY_PREFIX = 'dropship_hub_';

export default function App() {
  const [activeTab, setActiveTab] = useState<'diagram' | 'marketplace' | 'catalog' | 'orders' | 'financials'>('diagram');
  const [activeStep, setActiveStep] = useState<'idle' | 'customer_pays' | 'you_pay_supplier' | 'supplier_ships'>('idle');
  
  // States
  const [importedProducts, setImportedProducts] = useState<StoreProduct[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [balance, setBalance] = useState<number>(300.00); // Starter business fund to pay first suppliers

  // Interactive Notifications
  const [notifications, setNotifications] = useState<{ id: string; message: string; type: 'success' | 'info' | 'warning' }[]>([]);

  // Initialize with some dummy/starter data on first load if localStorage is empty
  useEffect(() => {
    try {
      const cachedProducts = localStorage.getItem(`${SAVE_KEY_PREFIX}products`);
      const cachedOrders = localStorage.getItem(`${SAVE_KEY_PREFIX}orders`);
      const cachedTransactions = localStorage.getItem(`${SAVE_KEY_PREFIX}transactions`);
      const cachedBalance = localStorage.getItem(`${SAVE_KEY_PREFIX}balance`);

      if (cachedProducts && cachedOrders && cachedTransactions && cachedBalance) {
        setImportedProducts(JSON.parse(cachedProducts));
        setOrders(JSON.parse(cachedOrders));
        setTransactions(JSON.parse(cachedTransactions));
        setBalance(parseFloat(cachedBalance));
      } else {
        // Initial setup
        const initialImport: StoreProduct[] = [
          {
            ...SUPPLIER_PRODUCTS[0], // Smart Ring
            retailPrice: 119.00,
            isImported: true
          },
          {
            ...SUPPLIER_PRODUCTS[3], // RFID Wallet
            retailPrice: 24.99,
            isImported: true
          }
        ];

        // Seed finished transaction and order
        const initialOrder: Order = {
          id: 'ORD-583921',
          orderNumber: 'ORD-583921',
          orderDate: new Date(Date.now() - 3600000 * 2).toISOString(),
          customerName: 'Marcus Aurelius',
          customerEmail: 'marcus@philosophy.org',
          shippingAddress: {
            street: '1 Imperial Way',
            city: 'Rome',
            state: 'Lazio',
            zipCode: '00100',
            country: 'Italy'
          },
          items: [
            {
              productId: SUPPLIER_PRODUCTS[3].id,
              productTitle: SUPPLIER_PRODUCTS[3].title,
              quantity: 1,
              retailPrice: 24.99,
              supplierPrice: 8.50
            }
          ],
          totalRetailPaid: 24.99,
          totalSupplierCost: 8.50,
          shippingCost: 2.00,
          status: 'delivered',
          trackingNumber: 'UPS-TRK839183'
        };

        const initialTransactions: Transaction[] = [
          {
            id: 'TXN-001',
            date: new Date(Date.now() - 3600000 * 2).toISOString(),
            type: 'sale',
            amount: 24.99,
            description: 'Customer sale: RFID Leather Card Wallet',
            orderId: 'ORD-583921'
          },
          {
            id: 'TXN-002',
            date: new Date(Date.now() - 3600000 * 1.8).toISOString(),
            type: 'supplier_payment',
            amount: 10.50, // 8.50 wholesale + 2.00 shipping
            description: 'Paid supplier: Vanguard Leatherworks',
            orderId: 'ORD-583921'
          }
        ];

        // Starter Balance = $300 start capital + $24.99 sale - $10.50 supplier = $314.49
        setImportedProducts(initialImport);
        setOrders([initialOrder]);
        setTransactions(initialTransactions);
        setBalance(314.49);
      }
    } catch (e) {
      console.error("Failed to load local storage", e);
    }
  }, []);

  // Sync to localStorage
  useEffect(() => {
    if (importedProducts.length > 0 || orders.length > 0) {
      localStorage.setItem(`${SAVE_KEY_PREFIX}products`, JSON.stringify(importedProducts));
      localStorage.setItem(`${SAVE_KEY_PREFIX}orders`, JSON.stringify(orders));
      localStorage.setItem(`${SAVE_KEY_PREFIX}transactions`, JSON.stringify(transactions));
      localStorage.setItem(`${SAVE_KEY_PREFIX}balance`, balance.toString());
    }
  }, [importedProducts, orders, transactions, balance]);

  const addNotification = (message: string, type: 'success' | 'info' | 'warning' = 'info') => {
    const id = Date.now().toString();
    setNotifications(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 6000);
  };

  // 1. Import a product
  const handleImportProduct = (product: SupplierProduct) => {
    const newStoreProduct: StoreProduct = {
      ...product,
      retailPrice: product.suggestedRetailPrice,
      isImported: true
    };
    setImportedProducts(prev => [...prev, newStoreProduct]);
    addNotification(`"${product.title}" imported to your storefront catalog! You can now set your custom retail price.`, 'success');
  };

  // 2. Remove product from storefront
  const handleRemoveProduct = (productId: string) => {
    setImportedProducts(prev => prev.filter(p => p.id !== productId));
    addNotification("Product removed from your storefront catalog.", 'info');
  };

  // 3. Update retail listing price
  const handleUpdatePrice = (productId: string, newPrice: number) => {
    setImportedProducts(prev => prev.map(p => {
      if (p.id === productId) {
        return { ...p, retailPrice: newPrice };
      }
      return p;
    }));
  };

  // 4. Simulate Customer placing an order
  const handleGenerateSimulatedOrder = () => {
    const newOrder = generateRandomOrder(importedProducts);
    if (!newOrder) {
      addNotification("No products imported! Please import products first.", 'warning');
      return;
    }

    setOrders(prev => [newOrder, ...prev]);
    
    // Add retail funds immediately because customer pays the Storefront first!
    setBalance(prev => prev + newOrder.totalRetailPaid);
    
    // Create Sale Transaction
    const newTxn: Transaction = {
      id: 'TXN-' + Math.floor(100000 + Math.random() * 900000),
      date: new Date().toISOString(),
      type: 'sale',
      amount: newOrder.totalRetailPaid,
      description: `Customer sale: ${newOrder.items.map(i => i.productTitle).join(', ')}`,
      orderId: newOrder.id
    };
    setTransactions(prev => [newTxn, ...prev]);

    addNotification(`⚡ New customer order ${newOrder.id} received! Customer paid $${newOrder.totalRetailPaid.toFixed(2)} to your storefront.`, 'success');
    setActiveTab('orders');
  };

  // 5. Pay supplier to fulfill
  const handleFulfillOrder = (orderId: string) => {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;

    const supplierBill = order.totalSupplierCost + order.shippingCost;
    if (balance < supplierBill) {
      addNotification("Insufficient business funds to fulfill with supplier! Inject simulated capital in the Finances dashboard.", 'warning');
      return;
    }

    // Deduct supplier bill from storefront balance
    setBalance(prev => prev - supplierBill);

    // Update Order Status
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        return { ...o, status: 'processing' };
      }
      return o;
    }));

    // Create supplier payment transaction
    const newTxn: Transaction = {
      id: 'TXN-' + Math.floor(100000 + Math.random() * 900000),
      date: new Date().toISOString(),
      type: 'supplier_payment',
      amount: supplierBill,
      description: `Wholesale payout to supplier for order ${orderId}`,
      orderId: orderId
    };
    setTransactions(prev => [newTxn, ...prev]);

    addNotification(`💸 Wholesale payout of $${supplierBill.toFixed(2)} sent to Supplier. Order packaging has started!`, 'success');
  };

  // 6. Simulate supplier shipping
  const handleShipOrder = (orderId: string) => {
    const trk = 'UPS-' + Math.floor(10000000 + Math.random() * 90000000);
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        return { ...o, status: 'shipped', trackingNumber: trk };
      }
      return o;
    }));
    addNotification(`📦 Supplier shipped order ${orderId} directly to customer. Tracking Number: ${trk}`, 'success');
  };

  // 7. Deliver order
  const handleDeliverOrder = (orderId: string) => {
    setOrders(prev => prev.map(o => {
      if (o.id === orderId) {
        return { ...o, status: 'delivered' };
      }
      return o;
    }));
    addNotification(`✓ Order ${orderId} delivered safely to customer address!`, 'success');
  };

  // Add capital injection
  const handleAddFunds = () => {
    setBalance(prev => prev + 500);
    addNotification("Simulated capital boost of $500.00 successfully injected into your store account!", 'info');
  };

  // Reset entire simulator
  const handleResetSimulator = () => {
    if (window.confirm("Are you sure you want to reset the dropshipping simulator back to starting state?")) {
      localStorage.clear();
      window.location.reload();
    }
  };

  // Compute stats
  const calculateStats = (): StoreStats => {
    const sales = transactions.filter(t => t.type === 'sale').reduce((sum, t) => sum + t.amount, 0);
    const cogs = transactions.filter(t => t.type === 'supplier_payment').reduce((sum, t) => sum + t.amount, 0);
    const profit = sales - cogs;
    return {
      balance,
      totalRevenue: sales,
      totalCOGS: cogs,
      totalProfit: profit
    };
  };

  const storeStats = calculateStats();

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col font-sans selection:bg-neutral-800 selection:text-white">
      {/* Title & Header Bar */}
      <header className="bg-white border-b border-neutral-100 py-4 px-6 shrink-0 sticky top-0 z-40 shadow-xs">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          
          {/* Logo Title */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-neutral-900 text-white flex items-center justify-center shadow-xs">
              <Store className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-bold text-neutral-900 tracking-tight">Dropship Hub</h1>
                <span className="text-[10px] bg-neutral-100 text-neutral-600 font-bold px-2 py-0.5 rounded-full border border-neutral-200">
                  Storefront Mode
                </span>
              </div>
              <p className="text-xs text-neutral-500">Asset-Light Fulfillment & Retail Simulator</p>
            </div>
          </div>

          {/* Quick Balance Meter */}
          <div className="flex items-center gap-4">
            <div className="text-right">
              <span className="text-[10px] text-neutral-400 font-semibold block uppercase tracking-wider">Simulated Wallet Balance</span>
              <span className="font-mono text-sm font-bold text-neutral-800">
                ${balance.toFixed(2)}
              </span>
            </div>
            <button
              onClick={handleAddFunds}
              className="px-3 py-1.5 bg-neutral-900 hover:bg-neutral-800 text-white rounded-xl text-xs font-semibold transition-all shadow-xs active:scale-98 flex items-center gap-1"
            >
              <Coins className="w-3.5 h-3.5" /> +$500
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 space-y-6">
        
        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-1.5 bg-neutral-200/50 p-1 rounded-2xl max-w-max border border-neutral-200/40">
          <button
            onClick={() => setActiveTab('diagram')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === 'diagram'
                ? 'bg-white text-neutral-950 shadow-sm border border-neutral-200/30'
                : 'text-neutral-500 hover:text-neutral-800 hover:bg-white/40'
            }`}
          >
            <HelpCircle className="w-4 h-4" /> 1. How It Works
          </button>
          <button
            onClick={() => setActiveTab('marketplace')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === 'marketplace'
                ? 'bg-white text-neutral-950 shadow-sm border border-neutral-200/30'
                : 'text-neutral-500 hover:text-neutral-800 hover:bg-white/40'
            }`}
          >
            <Database className="w-4 h-4" /> 2. Suppliers Catalog
          </button>
          <button
            onClick={() => setActiveTab('catalog')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === 'catalog'
                ? 'bg-white text-neutral-950 shadow-sm border border-neutral-200/30'
                : 'text-neutral-500 hover:text-neutral-800 hover:bg-white/40'
            }`}
          >
            <ShoppingBag className="w-4 h-4" /> 3. My Storefront ({importedProducts.length})
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 relative ${
              activeTab === 'orders'
                ? 'bg-white text-neutral-950 shadow-sm border border-neutral-200/30'
                : 'text-neutral-500 hover:text-neutral-800 hover:bg-white/40'
            }`}
          >
            <Package className="w-4 h-4" /> 4. Customer Orders
            {orders.filter(o => o.status === 'awaiting_fulfillment').length > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-indigo-600 text-[9px] font-bold text-white ring-2 ring-neutral-50 animate-bounce">
                {orders.filter(o => o.status === 'awaiting_fulfillment').length}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('financials')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
              activeTab === 'financials'
                ? 'bg-white text-neutral-950 shadow-sm border border-neutral-200/30'
                : 'text-neutral-500 hover:text-neutral-800 hover:bg-white/40'
            }`}
          >
            <Coins className="w-4 h-4" /> 5. Finances & Ledger
          </button>
        </div>

        {/* Tab Panel Renderers */}
        <div className="space-y-6">
          {activeTab === 'diagram' && (
            <div className="space-y-6">
              <FulfillmentDiagram activeStep={activeStep} />
              
              {/* Core Concept Overview Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Panel 1 */}
                <div className="bg-white rounded-2xl border border-neutral-100 p-5 shadow-xs">
                  <div className="w-9 h-9 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-700 flex items-center justify-center mb-3.5">
                    <Sparkles className="w-4.5 h-4.5" />
                  </div>
                  <h3 className="font-bold text-sm text-neutral-800 mb-1">Low Capital Barrier</h3>
                  <p className="text-xs text-neutral-500 leading-relaxed">
                    You don't buy products upfront. A customer buys from you first, supplying the cash you then use to order from the wholesale dealer. No inventory liability!
                  </p>
                </div>

                {/* Panel 2 */}
                <div className="bg-white rounded-2xl border border-neutral-100 p-5 shadow-xs">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-100 text-emerald-700 flex items-center justify-center mb-3.5">
                    <Coins className="w-4.5 h-4.5" />
                  </div>
                  <h3 className="font-bold text-sm text-neutral-800 mb-1">Set Your Own Margin</h3>
                  <p className="text-xs text-neutral-500 leading-relaxed">
                    You decide the markup percentage. Overwrite listing prices to command healthy profit margins. Keep an eye on shipping costs set by raw suppliers!
                  </p>
                </div>

                {/* Panel 3 */}
                <div className="bg-white rounded-2xl border border-neutral-100 p-5 shadow-xs">
                  <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-100 text-amber-700 flex items-center justify-center mb-3.5">
                    <Truck className="w-4.5 h-4.5" />
                  </div>
                  <h3 className="font-bold text-sm text-neutral-800 mb-1">Fulfillment Automation</h3>
                  <p className="text-xs text-neutral-500 leading-relaxed">
                    Once you pay the supplier, they wrap, pack, and ship directly to the address provided. Your buyer receives standard packaging with your custom branding slips.
                  </p>
                </div>
              </div>

              {/* Action Invitation Banner */}
              <div className="bg-indigo-600 rounded-3xl p-6 text-white shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <h3 className="font-bold text-base tracking-tight flex items-center gap-1.5">
                    Ready to build your Storefront? <Flame className="w-5 h-5 text-amber-400 animate-pulse" />
                  </h3>
                  <p className="text-xs text-indigo-100 mt-1 max-w-xl">
                    Browse the wholesale suppliers' database, import trending products to your storefront catalog, set your custom prices, and simulate customer order processing!
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('marketplace')}
                  className="px-5 py-2.5 bg-white text-indigo-950 font-bold text-xs rounded-xl hover:bg-indigo-50 active:scale-98 transition-all inline-flex items-center gap-1.5 shrink-0"
                >
                  Step 2: Browse Suppliers Catalog <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {activeTab === 'marketplace' && (
            <SupplierMarketplace 
              importedProducts={importedProducts} 
              onImport={handleImportProduct} 
            />
          )}

          {activeTab === 'catalog' && (
            <StorefrontCatalog 
              importedProducts={importedProducts} 
              onUpdatePrice={handleUpdatePrice} 
              onRemove={handleRemoveProduct}
              onNavigateToMarketplace={() => setActiveTab('marketplace')}
            />
          )}

          {activeTab === 'orders' && (
            <OrderHub 
              orders={orders} 
              importedProducts={importedProducts} 
              balance={balance}
              onGenerateOrder={handleGenerateSimulatedOrder}
              onFulfillOrder={handleFulfillOrder}
              onShipOrder={handleShipOrder}
              onDeliverOrder={handleDeliverOrder}
              setactiveStep={setActiveStep}
            />
          )}

          {activeTab === 'financials' && (
            <FinancialDashboard 
              stats={storeStats} 
              transactions={transactions} 
              onAddFunds={handleAddFunds}
              onResetStats={() => {
                setTransactions([]);
                setOrders([]);
                setBalance(300.00);
                addNotification("Simulation reset back to initial capital balance of $300.00.", 'info');
              }}
            />
          )}
        </div>
      </main>

      {/* Persistent Toast Notification Area */}
      {notifications.length > 0 && (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 max-w-md w-full px-4 sm:px-0">
          {notifications.map(n => (
            <div 
              key={n.id} 
              className={`p-3.5 rounded-xl border shadow-lg flex items-start gap-2.5 text-xs text-neutral-800 transition-all duration-300 animate-slide-up ${
                n.type === 'success' 
                  ? 'bg-emerald-50 border-emerald-100' 
                  : n.type === 'warning'
                    ? 'bg-red-50 border-red-100'
                    : 'bg-indigo-50 border-indigo-100'
              }`}
            >
              {n.type === 'success' ? (
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              ) : n.type === 'warning' ? (
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              ) : (
                <HelpCircle className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
              )}
              <div className="flex-1 font-medium">{n.message}</div>
            </div>
          ))}
        </div>
      )}

      {/* Footer */}
      <footer className="bg-white border-t border-neutral-100 py-6 px-6 shrink-0 text-center text-xs text-neutral-400">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
          <span>Dropship Hub Simulator &copy; 2026. Built in standard lightweight React.</span>
          <button
            onClick={handleResetSimulator}
            className="text-neutral-400 hover:text-red-500 font-semibold transition-colors uppercase tracking-wider text-[10px]"
          >
            Reset All Simulator Cache
          </button>
        </div>
      </footer>
    </div>
  );
}
