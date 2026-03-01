import { motion } from "framer-motion";

const DashboardCard = ({ title, value, subtitle, color }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className="bg-white p-6 rounded-2xl shadow-md border-l-4"
      style={{ borderColor: color }}
    >
      <h3 className="text-gray-500 text-sm mb-2">{title}</h3>

      <div className="text-2xl font-bold text-gray-800">{value}</div>

      {subtitle && <p className="text-sm text-gray-400 mt-1">{subtitle}</p>}
    </motion.div>
  );
};

export default DashboardCard;
