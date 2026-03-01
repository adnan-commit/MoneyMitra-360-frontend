import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const MonthlyBarChart = ({ data = [] }) => {
  if (!data || !Array.isArray(data)) return null;

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={data}
        margin={{
          top: 10,
          right: 10,
          left: -20, 
          bottom: 0,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.4} vertical={false} />
        
        <XAxis 
          dataKey="month" 
          stroke="#9ca3af" 
          tick={{ fill: "#9ca3af", fontSize: 12 }} 
          tickLine={false}
          axisLine={false}
        />
        
        <YAxis 
          stroke="#9ca3af" 
          tick={{ fill: "#9ca3af", fontSize: 12 }} 
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `₹${value / 1000}k`} // Numbers ko short format me dikhana (Optional)
        />
        
        <Tooltip
          cursor={{ fill: "rgba(255, 255, 255, 0.05)" }}
          contentStyle={{
            backgroundColor: "#0f172a", // Dark Blue/Black background
            borderColor: "#374151",     // Gray border
            borderRadius: "12px",
            color: "#fff",
            boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.5)",
          }}
          itemStyle={{ color: "#e5e7eb" }} // Text color inside tooltip
        />
        
        <Legend 
          wrapperStyle={{ paddingTop: "20px" }} 
          iconType="circle"
        />
        
        {/* Income Bar - Green Gradient Look */}
        <Bar 
          dataKey="income" 
          name="Income" 
          fill="#10b981" // Emerald 500
          radius={[4, 4, 0, 0]} // Top rounded corners
          barSize={30}
        />
        
        {/* Expense Bar - Red/Pink Gradient Look */}
        <Bar 
          dataKey="expense" 
          name="Expense" 
          fill="#f43f5e" // Rose 500
          radius={[4, 4, 0, 0]} 
          barSize={30}
        />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default MonthlyBarChart;