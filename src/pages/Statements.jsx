import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import toast from "react-hot-toast"; // Toast notification ke liye
import { FiFileText, FiCalendar, FiHash, FiArrowRight, FiTrash2 } from "react-icons/fi";

const Statements = () => {
  const [statements, setStatements] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchStatements();
  }, []);

  const fetchStatements = async () => {
    try {
      const res = await API.get("/dashboard/statements"); // Ensure endpoint is correct
      setStatements(res.data);
    } catch (error) {
      console.error("Error fetching statements:", error);
    } finally {
      setLoading(false);
    }
  };

  // --- DELETE HANDLER ---
  const handleDelete = async (e, id) => {
    e.stopPropagation(); //  Card click hone se rokega
    
    if (!window.confirm("Are you sure you want to delete this statement? All associated transactions will be lost.")) {
      return;
    }

    try {
      // Call Backend API
      await API.delete(`/statements/${id}`); 
      
      // Update UI immediately (Optimistic Update)
      setStatements((prev) => prev.filter((s) => s._id !== id));
      toast.success("Statement deleted successfully");
    } catch (error) {
      console.error("Delete failed:", error);
      toast.error("Failed to delete statement");
    }
  };

  if (loading) return (
    <div className="flex h-[80vh] items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto pb-10">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-3xl font-bold bg-linear-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          Uploaded Statements
        </h1>
        <p className="text-gray-400">Manage and view your processed files.</p>
      </motion.div>

      {statements.length === 0 ? (
        <div className="text-center py-20 bg-white/5 rounded-3xl border border-white/10">
           <FiFileText size={48} className="mx-auto text-gray-600 mb-4" />
           <p className="text-gray-400">No statements found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {statements.map((file, index) => (
            <motion.div
              key={file._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => navigate(`/transactions/${file._id}`)}
              className="bg-[#0a0a0a] border border-white/10 p-6 rounded-2xl hover:border-blue-500/50 hover:bg-white/5 transition-all group cursor-pointer relative overflow-hidden"
            >
              {/* Hover Effect Blob */}
              <div className="absolute -right-10 -top-10 w-24 h-24 bg-blue-500/20 rounded-full blur-2xl group-hover:bg-blue-500/30 transition-all"></div>

              <div className="flex items-start justify-between mb-4 relative z-10">
                <div className="flex items-center gap-3">
                    <div className="p-3 bg-blue-500/10 text-blue-400 rounded-xl group-hover:bg-blue-500/20 transition">
                        <FiFileText size={24} />
                    </div>
                    <span className="text-xs font-mono bg-white/10 px-2 py-1 rounded text-gray-400 border border-white/5">
                        {file.fileType === "application/pdf" ? "PDF" : "CSV"}
                    </span>
                </div>

                {/* --- DELETE BUTTON --- */}
                <button
                    onClick={(e) => handleDelete(e, file._id)}
                    className="p-2 bg-red-500/10 text-red-400 rounded-lg hover:bg-red-500 hover:text-white transition-colors z-20"
                    title="Delete Statement"
                >
                    <FiTrash2 size={18} />
                </button>
              </div>
              
              <h3 className="text-lg font-semibold text-white truncate mb-4" title={file.fileName}>
                {file.fileName}
              </h3>

              <div className="space-y-2 text-sm text-gray-400 relative z-10">
                <div className="flex items-center gap-2">
                  <FiHash className="text-gray-600" /> 
                  <span>{file.totalTransactions} Transactions</span>
                </div>
                <div className="flex items-center gap-2">
                  <FiCalendar className="text-gray-600" /> 
                  <span>{new Date(file.createdAt).toLocaleDateString()}</span>
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2 text-sm font-medium text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                  View Details <FiArrowRight />
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Statements;