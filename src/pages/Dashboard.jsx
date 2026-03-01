import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";
import { motion } from "framer-motion";
import {
  FiActivity,
  FiAlertTriangle,
  FiTrendingUp,
  FiTrendingDown,
  FiCpu,
  FiPieChart,
  FiBarChart2,
  FiRefreshCw,
  FiTarget,
  FiCalendar,
} from "react-icons/fi";

// Components
import CategoryPieChart from "../components/Charts/CategoryPieChart";
import MonthlyBarChart from "../components/Charts/MonthlyTrendChart";

const Dashboard = () => {
  const { statementId } = useParams();

  const [financialData, setFinancialData] = useState(null);
  const [monthlyChartData, setMonthlyChartData] = useState([]);
  const [categoryData, setCategoryData] = useState([]);

  // --- Utility: Format Currency ---
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await API.get(`/dashboard/statement/${statementId}`);
        const analysis = res.data.analysis;
        setFinancialData(analysis);

        // FIX 1: Monthly Data
        const formattedMonthly = analysis.monthlyAnalytics.map((item) => ({
          month: item.month,
          income: item.income,
          expense: item.expense,
        }));
        setMonthlyChartData(formattedMonthly);

        // FIX 2: Category Data
        const latestMonth =
          analysis.monthlyAnalytics[analysis.monthlyAnalytics.length - 1];
        if (latestMonth && latestMonth.categories) {
          const formattedCategories = Object.entries(
            latestMonth.categories,
          ).map(([key, value]) => ({ name: key, value: value }));
          setCategoryData(formattedCategories);
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchDashboard();
  }, [statementId]);

  // --- Helper for Colors ---
  const getScoreColor = (score) => {
    if (score >= 80)
      return "from-green-500/20 to-emerald-500/20 border-green-500/30 text-green-400";
    if (score >= 50)
      return "from-yellow-500/20 to-orange-500/20 border-yellow-500/30 text-yellow-400";
    return "from-red-500/20 to-rose-500/20 border-red-500/30 text-red-400";
  };

  const getRiskColor = (level) => {
    if (level === "Low") return "text-emerald-400 bg-emerald-500/20";
    if (level === "Medium") return "text-yellow-400 bg-yellow-500/20";
    return "text-red-400 bg-red-500/20";
  };

  // --- Loading State ---
  if (!financialData) {
    return (
      <div className="flex h-[80vh] items-center justify-center">
        <div className="relative">
          <div className="h-16 w-16 rounded-full border-t-2 border-b-2 border-blue-500 animate-spin"></div>
          <div
            className="absolute top-0 left-0 h-16 w-16 rounded-full border-t-2 border-b-2 border-purple-500 animate-spin"
            style={{ animationDirection: "reverse", animationDuration: "1s" }}
          ></div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-10 max-w-7xl mx-auto">
      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row justify-between items-end gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold bg-linear-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Financial Analysis
          </h1>
          <p className="text-gray-400 mt-1 text-sm">
            AI-powered insights based on your transaction history.
          </p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10 text-xs text-gray-400">
          <FiCalendar /> Analysis Period: {monthlyChartData[0]?.month} -{" "}
          {monthlyChartData[monthlyChartData.length - 1]?.month}
        </div>
      </motion.div>

      {/* --- SECTION 1: CORE KPI CARDS (4 Grid) --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* 1. Financial Score Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className={`relative p-6 rounded-3xl border bg-linear-to-br backdrop-blur-xl flex flex-col justify-between h-44 ${getScoreColor(financialData.financialScore)}`}
        >
          <div className="flex justify-between items-start">
            <h3 className="font-semibold opacity-90">Financial Score</h3>
            <div className="px-2 py-1 rounded-md bg-black/20 text-xs font-bold uppercase tracking-wider">
              {financialData.financialStatus}
            </div>
          </div>
          <div>
            <div className="text-5xl font-bold tracking-tighter">
              {financialData.financialScore}
            </div>
            <div className="w-full bg-black/20 h-1.5 mt-3 rounded-full overflow-hidden">
              <div
                className="h-full bg-current opacity-80"
                style={{ width: `${financialData.financialScore}%` }}
              ></div>
            </div>
          </div>
          <p className="text-xs opacity-70 mt-2">Overall financial health</p>
        </motion.div>

        {/* 2. Risk Level Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-[#0a0a0a] border border-white/10 p-6 rounded-3xl hover:border-white/20 transition-all h-44 flex flex-col justify-between group"
        >
          <div className="flex justify-between items-start">
            <h3 className="text-gray-400 font-medium">Risk Assessment</h3>
            <div
              className={`p-2 rounded-lg ${getRiskColor(financialData.riskLevel)}`}
            >
              <FiAlertTriangle className="text-xl" />
            </div>
          </div>
          <div>
            <div
              className={`text-3xl font-bold mb-1 ${getRiskColor(financialData.riskLevel).split(" ")[0]}`}
            >
              {financialData.riskLevel} Risk
            </div>
            <p className="text-xs text-gray-500">
              Based on spending volatility
            </p>
          </div>
        </motion.div>

        {/* 3. Savings Rate Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-[#0a0a0a] border border-white/10 p-6 rounded-3xl hover:border-blue-500/30 transition-all h-44 flex flex-col justify-between"
        >
          <div className="flex justify-between items-start">
            <h3 className="text-gray-400 font-medium">Savings Rate</h3>
            <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
              <FiTrendingUp className="text-xl" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-bold text-white mb-1">
              {financialData.savingsRate}%
            </div>
            <p className="text-xs text-gray-500">Of total income saved</p>
          </div>
        </motion.div>

        {/* 4. Recurring Ratio Card (NEW) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-[#0a0a0a] border border-white/10 p-6 rounded-3xl hover:border-orange-500/30 transition-all h-44 flex flex-col justify-between"
        >
          <div className="flex justify-between items-start">
            <h3 className="text-gray-400 font-medium">Recurring Ratio</h3>
            <div className="p-2 rounded-lg bg-orange-500/10 text-orange-400">
              <FiRefreshCw className="text-xl" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-bold text-white mb-1">
              {financialData.recurringRatio}%
            </div>
            <p className="text-xs text-gray-500">Fixed monthly obligations</p>
          </div>
        </motion.div>
      </div>

      {/* --- SECTION 2: FORECAST & IMPACT (3 Grid) --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Trend Widget */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white/5 border border-white/10 p-5 rounded-2xl flex items-center justify-between"
        >
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wider">
              Next Month Prediction
            </p>
            <p className="text-xl font-bold text-white mt-1">
              {formatCurrency(
                financialData.spendingTrend?.predictedNextMonthExpense || 0,
              )}
            </p>
          </div>
          <div
            className={`text-right ${financialData.spendingTrend?.trendDirection === "Decreasing" ? "text-green-400" : "text-red-400"}`}
          >
            <div className="flex items-center justify-end gap-1">
              {financialData.spendingTrend?.trendDirection === "Decreasing" ? (
                <FiTrendingDown />
              ) : (
                <FiTrendingUp />
              )}
              <span className="font-bold">
                {financialData.spendingTrend?.trendDirection}
              </span>
            </div>
            <p className="text-xs opacity-70">Trend Direction</p>
          </div>
        </motion.div>

        {/* Projected Savings */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="bg-white/5 border border-white/10 p-5 rounded-2xl flex items-center gap-4"
        >
          <div className="p-3 bg-purple-500/20 text-purple-400 rounded-xl">
            <FiTarget size={24} />
          </div>
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wider">
              Yearly Projected Savings
            </p>
            <p className="text-xl font-bold text-white mt-1">
              {formatCurrency(
                financialData.yearlyImpact?.projectedSavings || 0,
              )}
            </p>
          </div>
        </motion.div>

        {/* Projected Income */}
        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white/5 border border-white/10 p-5 rounded-2xl flex items-center gap-4"
        >
          <div className="p-3 bg-green-500/20 text-green-400 rounded-xl">
            <FiBarChart2 size={24} />
          </div>
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wider">
              Yearly Projected Income
            </p>
            <p className="text-xl font-bold text-white mt-1">
              {formatCurrency(financialData.yearlyImpact?.projectedIncome || 0)}
            </p>
          </div>
        </motion.div>
      </div>

      {/* --- SECTION 3: CHARTS --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="lg:col-span-2 bg-white/5 border border-white/10 p-6 rounded-3xl backdrop-blur-md"
        >
          <div className="flex items-center gap-2 mb-6">
            <FiBarChart2 className="text-blue-400" />
            <h3 className="text-lg font-semibold text-white">
              Income vs Expense
            </h3>
          </div>
          <div className="h-72 w-full">
            <MonthlyBarChart data={monthlyChartData} />
          </div>
        </motion.div>

        {/* Category Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="lg:col-span-1 bg-white/5 border border-white/10 p-6 rounded-3xl backdrop-blur-md"
        >
          <div className="flex items-center gap-2 mb-6">
            <FiPieChart className="text-purple-400" />
            <h3 className="text-lg font-semibold text-white">
              Latest Spending Split
            </h3>
          </div>
          <div className="h-72 w-full flex justify-center">
            <CategoryPieChart data={categoryData} />
          </div>
        </motion.div>
      </div>

      {/* --- SECTION 4: AI INTELLIGENCE --- */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="relative group"
      >
        <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
        <div className="relative bg-[#0a0a0a] border border-white/10 p-8 rounded-3xl">
          <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
            <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">
              <FiCpu className="text-2xl animate-pulse" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">
                MoneyMitra AI Intelligence
              </h3>
              <p className="text-xs text-gray-500">
                Automated financial assessment & recommendations
              </p>
            </div>
          </div>

          <div className="prose prose-invert prose-p:text-gray-300 prose-headings:text-white max-w-none">
            {/* Rendering logic to handle newlines nicely */}
            {financialData.aiSummary.split("\n").map((line, index) => (
              <p
                key={index}
                className={`mb-2 leading-relaxed ${line.startsWith("###") ? "text-lg font-bold text-blue-200 mt-6" : "text-sm md:text-base font-light"}`}
              >
                {line.replace("### ", "")}
              </p>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
