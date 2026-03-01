import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/axios";
import { 
  FiArrowLeft,
  FiSearch, 
  FiFilter
} from "react-icons/fi";

const Transactions = () => {
  const { statementId } = useParams();
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    totalIncome: 0,
    totalExpense: 0,
    netSavings: 0,
    totalTransactions: 0
  });
  const [transactions, setTransactions] = useState([]); // Always initialize as empty array
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  // Helper: Format Currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        let txnsData = [];

        if (statementId) {
          // --- CASE A: SPECIFIC STATEMENT ---
          const listRes = await API.get(`/transactions/${statementId}`);
          console.log("Specific Statement Response:", listRes.data); // Debug Log

          txnsData = Array.isArray(listRes.data) ? listRes.data : (listRes.data.transactions || []);
          setTransactions(txnsData);

          // Calculate Stats Client-Side
          const income = txnsData
            .filter(t => t.type === 'CREDIT')
            .reduce((acc, t) => acc + t.amount, 0);
            
          const expense = txnsData
            .filter(t => t.type === 'DEBIT')
            .reduce((acc, t) => acc + Math.abs(t.amount), 0);
          
          setStats({
            totalIncome: income,
            totalExpense: expense,
            netSavings: income - expense,
            totalTransactions: txnsData.length
          });

        } else {
          // --- CASE B: ALL TRANSACTIONS (GLOBAL) ---
          
          // 1. Stats Fetch
          try {
            const statsRes = await API.get("/dashboard/overall");
            setStats(statsRes.data);
          } catch (err) {
            console.error("Stats fetch failed:", err);
          }

          // 2. Transactions List Fetch (Added Trailing Slash)
          console.log("Fetching all transactions from: /transactions/"); 
          const listRes = await API.get("/transactions/"); // <-- Trailing Slash Added here
          
          console.log("All Transactions API Response:", listRes); // Debug Log check karna browser console me

          // Robust Data Extraction Logic
          if (Array.isArray(listRes.data)) {
            // Agar direct array hai: [...]
            txnsData = listRes.data;
          } else if (listRes.data && Array.isArray(listRes.data.transactions)) {
             // Agar object me hai: { transactions: [...] }
             txnsData = listRes.data.transactions;
          } else if (listRes.data && Array.isArray(listRes.data.data)) {
             // Agar nested data hai: { success: true, data: [...] }
             txnsData = listRes.data.data;
          }

          console.log("Parsed Transactions Data:", txnsData); // Final Data check
          setTransactions(txnsData);
        }

      } catch (error) {
        console.error("Error fetching transactions:", error);
        setTransactions([]); 
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [statementId]);

  // Safe Filter Logic (Checks if transactions is array before filtering)
  const filteredTransactions = Array.isArray(transactions) 
    ? transactions.filter(t => 
        (t.description?.toLowerCase() || "").includes(searchTerm.toLowerCase()) ||
        (t.category?.toLowerCase() || "").includes(searchTerm.toLowerCase())
      )
    : [];

  if (loading) return (
    <div className="flex h-[80vh] items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-purple-500"></div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto pb-10 space-y-8">
      
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col md:flex-row justify-between items-end gap-4">
        <div>
          {statementId && (
             <button onClick={() => navigate('/statements')} className="flex items-center gap-2 text-gray-400 hover:text-white mb-2 transition">
                <FiArrowLeft /> Back to Statements
             </button>
          )}

          <h1 className="text-3xl font-bold bg-linear-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            {statementId ? "Statement Details" : "All Transactions"}
          </h1>
          <p className="text-gray-400">
            {statementId ? "Viewing transactions from selected file." : "Detailed history of your income and expenses."}
          </p>
        </div>
        
        {/* Search Bar */}
        <div className="relative">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input 
                type="text" 
                placeholder="Search description or category..." 
                className="bg-white/5 border border-white/10 rounded-full py-2 pl-10 pr-4 text-white focus:outline-none focus:border-blue-500/50 w-64"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
        </div>
      </motion.div>

      {/* --- Section 1: Stats Overview --- */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-[#0a0a0a] border border-white/10 p-5 rounded-2xl">
                <p className="text-xs text-gray-400 uppercase">Total Income</p>
                <p className="text-2xl font-bold text-green-400 mt-1">{formatCurrency(stats.totalIncome || 0)}</p>
            </div>
            <div className="bg-[#0a0a0a] border border-white/10 p-5 rounded-2xl">
                <p className="text-xs text-gray-400 uppercase">Total Expense</p>
                <p className="text-2xl font-bold text-red-400 mt-1">{formatCurrency(stats.totalExpense || 0)}</p>
            </div>
            <div className="bg-[#0a0a0a] border border-white/10 p-5 rounded-2xl">
                <p className="text-xs text-gray-400 uppercase">Net Savings</p>
                <p className={`text-2xl font-bold mt-1 ${stats.netSavings >= 0 ? 'text-blue-400' : 'text-orange-400'}`}>
                    {formatCurrency(stats.netSavings || 0)}
                </p>
            </div>
            <div className="bg-[#0a0a0a] border border-white/10 p-5 rounded-2xl">
                <p className="text-xs text-gray-400 uppercase">Total Count</p>
                <p className="text-2xl font-bold text-white mt-1">{stats.totalTransactions || 0}</p>
            </div>
        </div>
      )}

      {/* --- Section 2: Transactions Table --- */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-md"
      >
        <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="border-b border-white/10 bg-white/5">
                        <th className="p-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Date</th>
                        <th className="p-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Description</th>
                        <th className="p-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Category</th>
                        <th className="p-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Type</th>
                        <th className="p-4 text-xs font-bold text-gray-400 uppercase tracking-wider text-right">Amount</th>
                    </tr>
                </thead>
                <tbody className="text-sm text-gray-300">
                    {filteredTransactions.length > 0 ? (
                        filteredTransactions.map((t) => (
                            <tr key={t._id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                <td className="p-4 font-mono text-xs text-gray-500">
                                    {new Date(t.date).toLocaleDateString()}
                                </td>
                                <td className="p-4 font-medium text-white">
                                    {t.description}
                                </td>
                                <td className="p-4">
                                    <span className="px-2 py-1 rounded text-xs bg-white/10 border border-white/5">
                                        {t.category}
                                    </span>
                                </td>
                                <td className="p-4">
                                    <span className={`px-2 py-1 rounded text-xs font-bold ${
                                        t.type === 'DEBIT' ? 'bg-red-500/10 text-red-400' : 'bg-green-500/10 text-green-400'
                                    }`}>
                                        {t.type}
                                    </span>
                                </td>
                                <td className={`p-4 text-right font-mono font-bold ${
                                    t.type === 'DEBIT' ? 'text-red-400' : 'text-green-400'
                                }`}>
                                    {t.type === 'DEBIT' ? '-' : '+'}{formatCurrency(Math.abs(t.amount))}
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="5" className="p-8 text-center text-gray-500">
                                No transactions found.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
      </motion.div>
    </div>
  );
};

export default Transactions;