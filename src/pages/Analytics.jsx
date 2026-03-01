import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import API from "../api/axios";
import { 
  FiTrendingUp, 
  FiTrendingDown, 
  FiDollarSign, 
  FiCalendar,
  FiTarget,
  FiArrowUpRight,
  FiArrowDownRight
} from "react-icons/fi";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  CartesianGrid,
  BarChart,
  Bar,
  Legend
} from "recharts";

const Analytics = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [chartData, setChartData] = useState([]);

  // Format Currency Helper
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
        // 1. Get Latest Statement ID
        const statementsRes = await API.get("/dashboard/statements");
        if (!statementsRes.data.length) {
            setLoading(false);
            return;
        }
        const latestId = statementsRes.data[statementsRes.data.length - 1]._id;

        // 2. Get Analysis Data
        const res = await API.get(`/dashboard/statement/${latestId}`);
        const analysis = res.data.analysis;
        
        setData(analysis);

        // 3. Prepare Chart Data (Reverse chronological if needed, assuming API sends oldest first)
        const formattedChartData = analysis.monthlyAnalytics.map(item => ({
            name: new Date(item.month).toLocaleString('default', { month: 'short', year: '2-digit' }),
            Income: item.income,
            Expense: item.expense,
            Savings: item.savings
        }));
        
        setChartData(formattedChartData);

      } catch (error) {
        console.error("Error fetching analytics:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return (
    <div className="flex h-[80vh] items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-purple-500"></div>
    </div>
  );

  if (!data) return <div className="text-center text-white mt-20">No data found. Upload a statement first.</div>;

  // Calculate Aggregates
  const totalIncome = data.monthlyAnalytics.reduce((acc, curr) => acc + curr.income, 0);
  const totalExpense = data.monthlyAnalytics.reduce((acc, curr) => acc + curr.expense, 0);
  const avgMonthlyExpense = totalExpense / data.monthlyAnalytics.length;

  return (
    <div className="max-w-7xl mx-auto pb-10 space-y-8">
      
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold bg-linear-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          Deep Dive Analytics
        </h1>
        <p className="text-gray-400"> comprehensive breakdown of your {data.monthlyAnalytics.length} months history.</p>
      </motion.div>

      {/* --- Section 1: Big Numbers --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Total Income */}
        <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="bg-[#0a0a0a] border border-white/10 p-6 rounded-3xl relative overflow-hidden group"
        >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition">
                <FiDollarSign size={80} />
            </div>
            <p className="text-gray-400 text-sm font-medium uppercase tracking-wider">Total Income Analyzed</p>
            <h3 className="text-3xl font-bold text-white mt-2">{formatCurrency(totalIncome)}</h3>
            <p className="text-xs text-gray-500 mt-2">Avg. {formatCurrency(totalIncome / data.monthlyAnalytics.length)} / month</p>
        </motion.div>

        {/* Total Spent */}
        <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="bg-[#0a0a0a] border border-white/10 p-6 rounded-3xl relative overflow-hidden group"
        >
             <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition">
                <FiTrendingDown size={80} />
            </div>
            <p className="text-gray-400 text-sm font-medium uppercase tracking-wider">Total Expenses</p>
            <h3 className="text-3xl font-bold text-red-400 mt-2">{formatCurrency(totalExpense)}</h3>
            <p className="text-xs text-gray-500 mt-2">Avg. {formatCurrency(avgMonthlyExpense)} / month</p>
        </motion.div>

        {/* Future Projection */}
        <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className="bg-[#0a0a0a] border border-white/10 p-6 rounded-3xl relative overflow-hidden group"
        >
             <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition">
                <FiTarget size={80} />
            </div>
            <p className="text-gray-400 text-sm font-medium uppercase tracking-wider">Proj. Yearly Savings</p>
            <h3 className="text-3xl font-bold text-green-400 mt-2">
                {formatCurrency(parseFloat(data.yearlyImpact.projectedSavings))}
            </h3>
            <div className="flex items-center gap-2 mt-2">
                <span className="text-xs px-2 py-0.5 rounded bg-green-500/20 text-green-400 border border-green-500/30">
                    Optimized: {formatCurrency(parseFloat(data.yearlyImpact.optimizedYearlySavings))}
                </span>
            </div>
        </motion.div>
      </div>

      {/* --- Section 2: Trend Charts --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Area Chart (Income vs Expense) */}
        <motion.div 
            initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}
            className="lg:col-span-2 bg-white/5 border border-white/10 p-6 rounded-3xl"
        >
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-white">Cash Flow Trends</h3>
                <div className="flex gap-4 text-sm">
                    <div className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-emerald-500"></span> Income</div>
                    <div className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-rose-500"></span> Expense</div>
                </div>
            </div>
            
            <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData}>
                        <defs>
                            <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                            </linearGradient>
                            <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3}/>
                                <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} vertical={false} />
                        <XAxis dataKey="name" stroke="#9ca3af" axisLine={false} tickLine={false} dy={10} />
                        <YAxis stroke="#9ca3af" axisLine={false} tickLine={false} tickFormatter={(val) => `₹${val/1000}k`} />
                        <Tooltip 
                            contentStyle={{ backgroundColor: "#0f172a", borderColor: "#374151", borderRadius: "12px", color: "#fff" }}
                            itemStyle={{ color: "#e5e7eb" }}
                        />
                        <Area type="monotone" dataKey="Income" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorIncome)" />
                        <Area type="monotone" dataKey="Expense" stroke="#f43f5e" strokeWidth={2} fillOpacity={1} fill="url(#colorExpense)" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </motion.div>

        {/* Prediction Card */}
        <motion.div 
            initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }}
            className="lg:col-span-1 space-y-6"
        >
            {/* Next Month Forecast */}
            <div className="bg-linear-to-br from-blue-900/40 to-indigo-900/40 border border-blue-500/30 p-6 rounded-3xl">
                <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400">
                        <FiCalendar size={24} />
                    </div>
                    <div>
                        <p className="text-xs text-blue-300 font-bold uppercase">Next Month Forecast</p>
                        <p className="text-xs text-blue-400/70">Based on current trend</p>
                    </div>
                </div>
                
                <div className="mb-4">
                    <p className="text-gray-400 text-sm">Predicted Expense</p>
                    <p className="text-3xl font-bold text-white">
                        {formatCurrency(parseFloat(data.spendingTrend.predictedNextMonthExpense))}
                    </p>
                </div>

                <div className={`flex items-center gap-2 text-sm ${data.spendingTrend.trendDirection === 'Decreasing' ? 'text-green-400' : 'text-red-400'}`}>
                    {data.spendingTrend.trendDirection === 'Decreasing' ? <FiArrowDownRight size={20} /> : <FiArrowUpRight size={20} />}
                    <span>
                        Trending {data.spendingTrend.trendDirection} by {Math.abs(parseFloat(data.spendingTrend.monthlyChangeEstimate)).toFixed(0)}
                    </span>
                </div>
            </div>

            {/* Savings Rate Trend */}
            <div className="bg-white/5 border border-white/10 p-6 rounded-3xl">
                <h3 className="text-gray-400 text-sm font-medium uppercase mb-4">Savings Consistency</h3>
                <div className="h-32 w-full">
                     <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData}>
                             <Tooltip 
                                cursor={{fill: 'transparent'}}
                                contentStyle={{ backgroundColor: "#0f172a", borderColor: "#374151", borderRadius: "8px", fontSize: "12px" }}
                             />
                            <Bar dataKey="Savings" fill="#8b5cf6" radius={[4, 4, 4, 4]} />
                        </BarChart>
                     </ResponsiveContainer>
                </div>
            </div>
        </motion.div>

      </div>
    </div>
  );
};

export default Analytics;