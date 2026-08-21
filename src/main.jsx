import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';

function App() {
  const [activeTab, setActiveTab] = useState('ledger');
  const [query, setQuery] = useState('');
  const [isAdvancing, setIsAdvancing] = useState(false);
  const [availableCredit, setAvailableCredit] = useState(1200);

  const [transactions, setTransactions] = useState([
    { id: 'TX-9041', date: 'Today, 10:24 AM', desc: 'Emganwini Stall #44 Bulk Produce', channel: 'EcoCash POS', amount: '+ $145.00', status: 'Settled' },
    { id: 'TX-9040', date: 'Today, 08:15 AM', desc: 'Grain & Meal Supply Order #289', channel: 'Nedbank Direct', amount: '+ $320.00', status: 'Settled' },
    { id: 'TX-9039', date: 'Yesterday, 4:40 PM', desc: 'Packaging Materials Sourcing', channel: 'Mastercard Debit', amount: '- $85.00', status: 'Completed' },
    { id: 'TX-9038', date: '20 Aug 2026', desc: 'Weekly Cold Chain Storage Fee', channel: 'Bank Transfer', amount: '- $40.00', status: 'Completed' },
    { id: 'TX-9037', date: '19 Aug 2026', desc: 'Bulawayo Market Association Dues', channel: 'EcoCash POS', amount: '- $15.00', status: 'Completed' },
  ]);

  const [messages, setMessages] = useState([
    {
      sender: 'advisor',
      time: '09:00 AM',
      text: 'Good morning, Tonde. Your 30-day market cash flow ($4,850.00) qualifies your stall for an immediate $1,200 working capital drawdown at prime rate.'
    }
  ]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    const userText = query;
    setQuery('');
    setMessages(prev => [
      ...prev,
      { sender: 'user', time: 'Just now', text: userText }
    ]);

    setTimeout(() => {
      let reply = "Based on your verified Emganwini POS records, your repayment term is 30 days at 1.8% monthly interest with zero collateral required.";
      if (userText.toLowerCase().includes('loan') || userText.toLowerCase().includes('credit')) {
        reply = "Your Tier A credit score (740) allows you to draw down up to $1,200.00 directly to your Nedbank Business Account or EcoCash wallet.";
      } else if (userText.toLowerCase().includes('inventory') || userText.toLowerCase().includes('stock')) {
        reply = "Current Emganwini logistics hub dispatch: 3 pending deliveries scheduled for 2:00 PM today.";
      }
      setMessages(prev => [
        ...prev,
        { sender: 'advisor', time: 'Just now', text: reply }
      ]);
    }, 600);
  };

  const handleDrawdown = () => {
    setIsAdvancing(true);
    setTimeout(() => {
      setIsAdvancing(false);
      setAvailableCredit(prev => Math.max(0, prev - 250));
      setTransactions(prev => [
        { id: 'CR-' + Math.floor(1000 + Math.random() * 9000), date: 'Just now', desc: 'Working Capital Drawdown #EMG', channel: 'Nedbank Instant', amount: '+ $250.00', status: 'Settled' },
        ...prev
      ]);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      {/* Top Professional Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-[#004B23] flex items-center justify-center text-white font-bold text-lg shadow-sm">
              N
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-900 tracking-tight text-base">KuvakaHub</span>
                <span className="text-xs bg-emerald-50 text-emerald-800 border border-emerald-200 font-semibold px-2 py-0.5 rounded">
                  Nedbank Innovation Hub
                </span>
              </div>
              <p className="text-xs text-slate-500">Emganwini Market Merchant Portal • Bulawayo</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 text-xs text-slate-600 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
              <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
              <span>Merchant: <strong>Tonde (Stall #44)</strong></span>
            </div>
            <span className="text-xs bg-slate-100 text-slate-700 font-semibold px-3 py-1.5 rounded-lg border border-slate-200">
              Currency: USD ($)
            </span>
          </div>
        </div>
      </header>

      {/* Main Dashboard Body */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full space-y-8">
        
        {/* Executive Metric Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Card 1 */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Available Credit Line</span>
              <span className="text-xs bg-emerald-50 text-emerald-800 font-semibold px-2 py-0.5 rounded">Pre-Approved</span>
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-900 tracking-tight">${availableCredit.toLocaleString()}.00</div>
              <p className="text-xs text-slate-500 mt-1">Facility limit: $2,500.00</p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100">
              <button 
                onClick={handleDrawdown}
                disabled={isAdvancing || availableCredit <= 0}
                className="w-full text-xs font-semibold py-2 px-3 bg-[#004B23] hover:bg-[#00381A] text-white rounded-lg transition shadow-sm disabled:opacity-50"
              >
                {isAdvancing ? 'Processing Transfer...' : 'Request $250 Quick Advance'}
              </button>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">30-Day POS Inflows</span>
              <span className="text-xs bg-emerald-50 text-emerald-800 font-semibold px-2 py-0.5 rounded">+14.2% MoM</span>
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-900 tracking-tight">$4,850.00</div>
              <p className="text-xs text-slate-500 mt-1">74 transactions verified via EcoCash & POS</p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500 flex items-center justify-between">
              <span>Avg Daily Sales:</span>
              <strong className="text-slate-800">$161.60</strong>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Credit Risk Score</span>
              <span className="text-xs bg-emerald-50 text-emerald-800 font-semibold px-2 py-0.5 rounded">Tier A Rating</span>
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-900 tracking-tight">740 <span className="text-sm font-normal text-slate-500">/ 850</span></div>
              <p className="text-xs text-slate-500 mt-1">Alternative cash-flow scoring model</p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500 flex items-center justify-between">
              <span>Default Risk:</span>
              <strong className="text-emerald-700">Very Low (&lt;1.2%)</strong>
            </div>
          </div>

          {/* Card 4 */}
          <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">Market Orders</span>
              <span className="text-xs bg-slate-100 text-slate-700 font-semibold px-2 py-0.5 rounded">3 In Transit</span>
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-900 tracking-tight">18 Fulfilled</div>
              <p className="text-xs text-slate-500 mt-1">Emganwini central distribution hub</p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500 flex items-center justify-between">
              <span>Dispatched Today:</span>
              <strong className="text-slate-800">$320.00</strong>
            </div>
          </div>
        </section>

        {/* Content Section: Ledger & Advisory Assistant */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left 2 Cols: Financial Ledger & Tabs */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
            <div className="px-6 pt-5 pb-3 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900">Merchant Operations & Settlement Ledger</h2>
                <p className="text-xs text-slate-500">Live verified trading activity for Stall #44</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setActiveTab('ledger')}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition ${activeTab === 'ledger' ? 'bg-[#004B23] text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                >
                  Transactions
                </button>
                <button
                  onClick={() => setActiveTab('schedule')}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition ${activeTab === 'schedule' ? 'bg-[#004B23] text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
                >
                  Repayment Plan
                </button>
              </div>
            </div>

            {activeTab === 'ledger' ? (
              <div className="overflow-x-auto flex-1">
                <table className="w-full text-left text-xs text-slate-600">
                  <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] tracking-wider border-b border-slate-200">
                    <tr>
                      <th className="py-3 px-4 font-semibold">Reference</th>
                      <th className="py-3 px-4 font-semibold">Description</th>
                      <th className="py-3 px-4 font-semibold">Channel</th>
                      <th className="py-3 px-4 font-semibold text-right">Amount</th>
                      <th className="py-3 px-4 font-semibold text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {transactions.map((tx) => (
                      <tr key={tx.id} className="hover:bg-slate-50 transition">
                        <td className="py-3.5 px-4 font-medium text-slate-900">{tx.id}</td>
                        <td className="py-3.5 px-4">
                          <div className="text-slate-900 font-medium">{tx.desc}</div>
                          <div className="text-[11px] text-slate-400">{tx.date}</div>
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="inline-flex items-center px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[11px] font-medium">
                            {tx.channel}
                          </span>
                        </td>
                        <td className={`py-3.5 px-4 text-right font-bold ${tx.amount.startsWith('+') ? 'text-emerald-700' : 'text-slate-700'}`}>
                          {tx.amount}
                        </td>
                        <td className="py-3.5 px-4 text-center">
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200">
                            {tx.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="p-6 space-y-4 flex-1">
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-700">Active Nedbank SME Micro-Loan #LN-4820</span>
                    <span className="font-bold text-emerald-700">$500.00 Principal</span>
                  </div>
                  <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                    <div className="bg-[#004B23] h-full w-3/4 rounded-full"></div>
                  </div>
                  <div className="flex justify-between text-[11px] text-slate-500">
                    <span>$375.00 Repaid (75%)</span>
                    <span>$125.00 Remaining (Due in 14 days)</span>
                  </div>
                </div>

                <div className="border border-slate-200 rounded-xl overflow-hidden">
                  <table className="w-full text-left text-xs text-slate-600">
                    <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] border-b border-slate-200">
                      <tr>
                        <th className="py-2.5 px-4">Installment</th>
                        <th className="py-2.5 px-4">Due Date</th>
                        <th className="py-2.5 px-4">Amount</th>
                        <th className="py-2.5 px-4 text-right">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-[11px]">
                      <tr>
                        <td className="py-2.5 px-4 font-medium text-slate-900">Payment 1/4</td>
                        <td className="py-2.5 px-4 text-slate-500">01 Aug 2026</td>
                        <td className="py-2.5 px-4 font-semibold text-slate-900">$125.00</td>
                        <td className="py-2.5 px-4 text-right text-emerald-700 font-semibold">✓ Paid</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-4 font-medium text-slate-900">Payment 2/4</td>
                        <td className="py-2.5 px-4 text-slate-500">08 Aug 2026</td>
                        <td className="py-2.5 px-4 font-semibold text-slate-900">$125.00</td>
                        <td className="py-2.5 px-4 text-right text-emerald-700 font-semibold">✓ Paid</td>
                      </tr>
                      <tr>
                        <td className="py-2.5 px-4 font-medium text-slate-900">Payment 3/4</td>
                        <td className="py-2.5 px-4 text-slate-500">15 Aug 2026</td>
                        <td className="py-2.5 px-4 font-semibold text-slate-900">$125.00</td>
                        <td className="py-2.5 px-4 text-right text-emerald-700 font-semibold">✓ Paid</td>
                      </tr>
                      <tr className="bg-emerald-50/50">
                        <td className="py-2.5 px-4 font-medium text-slate-900">Payment 4/4</td>
                        <td className="py-2.5 px-4 text-slate-500">05 Sep 2026</td>
                        <td className="py-2.5 px-4 font-semibold text-slate-900">$125.00</td>
                        <td className="py-2.5 px-4 text-right text-slate-800 font-semibold">Pending</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>

          {/* Right Col: Nedbank SME Financial Advisory Assistant */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col h-[520px]">
            <div className="px-5 py-4 border-b border-slate-200 bg-slate-50/70 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-600"></div>
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Nedbank SME Financial Advisor</h3>
              </div>
              <span className="text-[10px] text-slate-500 font-medium">AI Advisory Engine</span>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((m, idx) => (
                <div key={idx} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] rounded-xl p-3 text-xs leading-relaxed ${
                    m.sender === 'user' 
                      ? 'bg-[#004B23] text-white' 
                      : 'bg-slate-100 text-slate-800 border border-slate-200'
                  }`}>
                    <p>{m.text}</p>
                    <span className={`block text-[9px] mt-1 text-right ${m.sender === 'user' ? 'text-emerald-200' : 'text-slate-400'}`}>
                      {m.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <form onSubmit={handleSend} className="p-3 border-t border-slate-200 bg-white flex gap-2">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ask about loan terms, POS cash flow, or orders..."
                className="flex-1 px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-[#004B23] focus:border-[#004B23]"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-[#004B23] hover:bg-[#00381A] text-white text-xs font-semibold rounded-lg transition shadow-sm"
              >
                Send
              </button>
            </form>
          </div>

        </section>

      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-4 px-6 text-center text-xs text-slate-500">
        <p>© 2026 KuvakaHub • Emganwini Nedbank Innovation Hub • Bulawayo, Zimbabwe</p>
      </footer>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
