import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import API from "../api/axios";
import {
  FiPlus,
  FiEdit2,
  FiCheckCircle,
  FiAlertTriangle,
  FiTrendingUp,
  FiSave,
  FiX,
} from "react-icons/fi";

const BudgetPlanner = () => {
  const [loading, setLoading] = useState(true);
  const [budgets, setBudgets] = useState([]);
  const [totalBudget, setTotalBudget] = useState(0);
  const [totalSpent, setTotalSpent] = useState(0);

  // Edit Mode States
  const [editingCategory, setEditingCategory] = useState(null);
  const [newLimit, setNewLimit] = useState("");

  // Helper: Format Currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  useEffect(() => {
    fetchBudgetData();
  }, []);

  const fetchBudgetData = async () => {
    try {
      // 1. Get Latest Statement
      const statementsRes = await API.get("/dashboard/statements");
      if (!statementsRes.data.length) {
        setLoading(false);
        return;
      }
      const latestId = statementsRes.data[statementsRes.data.length - 1]._id;

      // 2. Get Analysis
      const res = await API.get(`/dashboard/statement/${latestId}`);
      const analysis = res.data.analysis;
      const history = analysis.monthlyAnalytics;

      // 3. Get Current Month Data (Last in array)
      const currentMonthData = history[history.length - 1];
      const currentCategories = currentMonthData.categories;

      // 4. Calculate "Smart Budget" based on Average of previous months
      const calculatedBudgets = Object.keys(currentCategories).map((cat) => {
        // Calculate Average Spend for this category across all available months
        const totalHistoricalSpend = history.reduce((acc, month) => {
          return acc + (month.categories[cat] || 0);
        }, 0);

        const avgSpend = totalHistoricalSpend / history.length;

        // Smart Limit = Average + 20% Buffer (Or load from LocalStorage if user set it previously)
        const savedLimit = localStorage.getItem(`budget_limit_${cat}`);
        const limit = savedLimit
          ? parseFloat(savedLimit)
          : Math.ceil(avgSpend * 1.2);

        return {
          category: cat,
          spent: currentCategories[cat],
          limit: limit,
          avg: avgSpend,
          color: getCategoryColor(cat), // Assign color based on name
        };
      });

      // 5. Update State
      setBudgets(calculatedBudgets);
      setTotalSpent(currentMonthData.expense);
      setTotalBudget(
        calculatedBudgets.reduce((acc, curr) => acc + curr.limit, 0),
      );
    } catch (error) {
      console.error("Budget Error:", error);
    } finally {
      setLoading(false);
    }
  };

  // Helper: Colors
  const getCategoryColor = (cat) => {
    const colors = {
      FOOD: "bg-orange-500",
      TRAVEL: "bg-blue-500",
      SHOPPING: "bg-pink-500",
      BILLS: "bg-red-500",
      ENTERTAINMENT: "bg-purple-500",
      OTHERS: "bg-gray-500",
      INVESTMENT: "bg-green-500",
    };
    return colors[cat.toUpperCase()] || "bg-indigo-500";
  };

  // Handle Edit Limit
  const handleEditClick = (item) => {
    setEditingCategory(item.category);
    setNewLimit(item.limit);
  };

  const handleSaveLimit = () => {
    if (!newLimit || isNaN(newLimit)) return;

    // Update Local State
    const updatedBudgets = budgets.map((b) => {
      if (b.category === editingCategory) {
        // Save to LocalStorage for persistence
        localStorage.setItem(`budget_limit_${b.category}`, newLimit);
        return { ...b, limit: parseFloat(newLimit) };
      }
      return b;
    });

    setBudgets(updatedBudgets);
    setTotalBudget(updatedBudgets.reduce((acc, curr) => acc + curr.limit, 0));
    setEditingCategory(null);
  };

  if (loading)
    return (
      <div className="flex h-[80vh] items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );

  return (
    <div className="max-w-5xl mx-auto pb-10 space-y-8">
      {/* Header & Overview */}
      <div className="flex flex-col md:flex-row justify-between items-end gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Smart Budget Planner
          </h1>
          <p className="text-gray-400">
            Auto-generated limits based on your average spending.
          </p>
        </div>

        <div className="flex gap-4">
          <div className="text-right">
            <p className="text-xs text-gray-400 uppercase">Total Budget</p>
            <p className="text-xl font-bold text-white">
              {formatCurrency(totalBudget)}
            </p>
          </div>
          <div className="h-10 w-px bg-white/10"></div>
          <div className="text-right">
            <p className="text-xs text-gray-400 uppercase">Total Spent</p>
            <p
              className={`text-xl font-bold ${totalSpent > totalBudget ? "text-red-400" : "text-green-400"}`}
            >
              {formatCurrency(totalSpent)}
            </p>
          </div>
        </div>
      </div>

      {/* Budget List */}
      <div className="grid gap-6">
        {budgets.map((item, index) => {
          const percentage = Math.min((item.spent / item.limit) * 100, 100);
          const isOver = item.spent > item.limit;
          const isEditing = editingCategory === item.category;

          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`p-6 rounded-2xl flex flex-col md:flex-row items-center gap-6 border transition-all
                ${isOver ? "bg-red-500/5 border-red-500/20" : "bg-[#0a0a0a] border-white/10 hover:border-blue-500/30"}
              `}
            >
              {/* Icon / Color */}
              <div
                className={`p-4 rounded-xl ${item.color.replace("bg-", "bg-opacity-10 ")} ${item.color.replace("bg-", "text-")} bg-opacity-10`}
              >
                <div className={`w-4 h-4 rounded-full ${item.color}`}></div>
              </div>

              {/* Content */}
              <div className="flex-1 w-full">
                <div className="flex justify-between mb-2">
                  <div>
                    <h3 className="font-bold text-lg text-white">
                      {item.category}
                    </h3>
                    <p className="text-xs text-gray-500">
                      Avg. Spend: {formatCurrency(item.avg)}
                    </p>
                  </div>

                  {isEditing ? (
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        value={newLimit}
                        onChange={(e) => setNewLimit(e.target.value)}
                        className="bg-black border border-blue-500 rounded px-2 py-1 text-white w-24 text-right outline-none"
                        autoFocus
                      />
                      <button
                        onClick={handleSaveLimit}
                        className="p-2 bg-green-500 rounded text-white"
                      >
                        <FiSave />
                      </button>
                      <button
                        onClick={() => setEditingCategory(null)}
                        className="p-2 bg-red-500 rounded text-white"
                      >
                        <FiX />
                      </button>
                    </div>
                  ) : (
                    <div className="text-right">
                      <span
                        className={`text-lg font-bold ${isOver ? "text-red-400" : "text-white"}`}
                      >
                        {formatCurrency(item.spent)}
                      </span>
                      <span className="text-gray-500 text-sm">
                        {" "}
                        / {formatCurrency(item.limit)}
                      </span>
                    </div>
                  )}
                </div>

                {/* Progress Bar */}
                <div className="relative w-full bg-white/10 h-3 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 1 }}
                    className={`h-full ${isOver ? "bg-red-500" : item.color}`}
                  ></motion.div>
                </div>

                {/* Status Message */}
                <div className="flex justify-between mt-2">
                  {isOver ? (
                    <p className="text-red-400 text-xs flex items-center gap-1">
                      <FiAlertTriangle /> Over budget by{" "}
                      {formatCurrency(item.spent - item.limit)}
                    </p>
                  ) : (
                    <p className="text-green-400 text-xs flex items-center gap-1">
                      <FiCheckCircle /> Within limits (
                      {Math.round(100 - percentage)}% remaining)
                    </p>
                  )}

                  {!isEditing && (
                    <button
                      onClick={() => handleEditClick(item)}
                      className="text-xs text-blue-400 hover:underline flex items-center gap-1"
                    >
                      <FiEdit2 /> Edit Limit
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default BudgetPlanner;
