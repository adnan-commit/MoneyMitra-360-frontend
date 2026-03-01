import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import API from "../api/axios";
import { 
  FiShield, 
  FiCheck, 
  FiX, 
  FiAlertTriangle, 
  FiActivity,
  FiTarget,
  FiTrendingUp
} from "react-icons/fi";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const HealthScore = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHealthData();
  }, []);

  const fetchHealthData = async () => {
    try {
      // 1. Get Latest Statement
      const statementsRes = await API.get("/dashboard/statements");
      if (!statementsRes.data.length) { setLoading(false); return; }
      const latestId = statementsRes.data[statementsRes.data.length - 1]._id;

      // 2. Get Analysis
      const res = await API.get(`/dashboard/statement/${latestId}`);
      setData(res.data.analysis);
    } catch (error) {
      console.error("Health Data Error:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return (
    <div className="flex h-[80vh] items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-green-500"></div>
    </div>
  );

  if (!data) return <div className="text-center text-white mt-20">No data found.</div>;

  // --- Dynamic Color Logic ---
  const getScoreColor = (score) => {
    if (score >= 80) return "#10b981"; // Green
    if (score >= 50) return "#f59e0b"; // Orange
    return "#ef4444"; // Red
  };

  const chartData = [
    { name: "Score", value: data.financialScore },
    { name: "Remaining", value: 100 - data.financialScore },
  ];

  const scoreColor = getScoreColor(data.financialScore);

  return (
    <div className="max-w-6xl mx-auto pb-10 space-y-10">
      
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
        <h1 className="text-3xl font-bold bg-linear-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
          Financial Health Check
        </h1>
        <p className="text-gray-400">
          AI-driven assessment of your financial stability.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        
        {/* --- Left: The Big Score Circle --- */}
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-[#0a0a0a] border border-white/10 rounded-3xl p-10 flex flex-col items-center justify-center relative shadow-2xl shadow-green-900/10"
        >
          <div className="h-72 w-72 relative">
             <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  startAngle={180}
                  endAngle={0}
                  innerRadius={90}
                  outerRadius={120}
                  paddingAngle={0}
                  dataKey="value"
                  stroke="none"
                >
                  <Cell fill={scoreColor} /> 
                  <Cell fill="#1f2937" /> {/* Dark Gray Background */}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            
            {/* Center Text */}
            <div className="absolute top-2/3 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
              <span className="text-7xl font-bold text-white tracking-tighter">{data.financialScore}</span>
              <p className="text-sm uppercase tracking-widest font-bold mt-2" style={{ color: scoreColor }}>
                {data.financialStatus}
              </p>
            </div>
          </div>

          <p className="text-center text-gray-400 mt-6 max-w-sm">
            You are in the <strong style={{ color: scoreColor }}>top {data.financialScore > 80 ? '10%' : '30%'}</strong> of financially healthy users. Keep maintaining a high savings rate.
          </p>
        </motion.div>

        {/* --- Right: Dynamic Health Checklist --- */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <FiShield className="text-green-400" /> Health Breakdown
          </h3>

          {/* 1. Savings Check */}
          <HealthCheckCard 
            title="Savings Habits"
            value={`${data.savingsRate}%`}
            isGood={data.savingsRate > 20}
            goodText="Excellent! You're saving a healthy portion."
            badText="Warning: Your savings rate is below recommended 20%."
            icon={FiTrendingUp}
          />

          {/* 2. Risk Check */}
          <HealthCheckCard 
            title="Risk Exposure"
            value={data.riskLevel}
            isGood={data.riskLevel === "Low"}
            goodText="Great! Your spending is stable and predictable."
            badText="Caution: High volatility detected in spending."
            icon={FiAlertTriangle}
          />

           {/* 3. Recurring Bills Check */}
           <HealthCheckCard 
            title="Fixed Obligations"
            value={`${data.recurringRatio}%`}
            isGood={data.recurringRatio < 50}
            goodText="Balanced. Your fixed bills are under control."
            badText="High. More than 50% of income goes to bills."
            icon={FiActivity}
          />

          {/* 4. Income Stability (Assumed Good if Score > 50) */}
          <HealthCheckCard 
             title="Financial Stability"
             value={data.financialScore > 50 ? "Stable" : "Unstable"}
             isGood={data.financialScore > 50}
             goodText="Your overall financial foundation is strong."
             badText="Consider building an emergency fund."
             icon={FiTarget}
          />

        </div>
      </div>
    </div>
  );
};

// --- Reusable Sub-Component for Checklist ---
const HealthCheckCard = ({ title, value, isGood, goodText, badText, icon: Icon }) => {
  return (
    <motion.div 
      initial={{ x: 20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className={`border p-5 rounded-2xl flex items-start gap-4 transition-all
        ${isGood 
          ? "bg-green-500/5 border-green-500/20" 
          : "bg-red-500/5 border-red-500/20"
        }
      `}
    >
      <div className={`p-3 rounded-full ${isGood ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"}`}>
        {isGood ? <FiCheck size={20} /> : <FiX size={20} />}
      </div>
      
      <div className="flex-1">
        <div className="flex justify-between items-center mb-1">
            <h4 className="text-white font-bold text-lg">{title}</h4>
            <span className={`text-sm font-mono font-bold ${isGood ? "text-green-400" : "text-red-400"}`}>
                {value}
            </span>
        </div>
        <p className="text-gray-400 text-sm">
            {isGood ? goodText : badText}
        </p>
      </div>
    </motion.div>
  );
};

export default HealthScore;