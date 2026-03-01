import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

// Neon & Vibrant Colors for Dark Theme
const COLORS = [
  "#2dd4bf", // Teal 400
  "#60a5fa", // Blue 400
  "#a78bfa", // Purple 400
  "#fb7185", // Rose 400
  "#fbbf24", // Amber 400
  "#22d3ee", // Cyan 400
];

const CategoryPieChart = ({ data = [] }) => {
  if (!Array.isArray(data)) return null;

  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={60} // Donut Effect (Beech me khali)
          outerRadius={80}
          paddingAngle={5} // Slices ke beech gap
          dataKey="value"
          nameKey="name"
          stroke="none" // White border hataya
        >
          {data.map((entry, index) => (
            <Cell 
              key={`cell-${index}`} 
              fill={COLORS[index % COLORS.length]} 
            />
          ))}
        </Pie>
        
        <Tooltip 
           contentStyle={{
            backgroundColor: "#0f172a", // Dark Background
            borderColor: "#374151",
            borderRadius: "12px",
            color: "#fff",
            boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.5)",
          }}
          itemStyle={{ color: "#e5e7eb" }}
          formatter={(value) => `₹${value}`} // Currency format
        />
        
        <Legend 
          verticalAlign="bottom" 
          height={36}
          iconType="circle"
          wrapperStyle={{ color: "#9ca3af", paddingTop: "20px" }} // Light text for legend
        />
      </PieChart>
    </ResponsiveContainer>
  );
};

export default CategoryPieChart;