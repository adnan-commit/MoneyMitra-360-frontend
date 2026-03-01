import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import toast from "react-hot-toast";
import { FiDownloadCloud, FiCheckCircle } from "react-icons/fi";

const DownloadReport = () => {
  const navigate = useNavigate();
  const [downloading, setDownloading] = useState(false);
  const [statements, setStatements] = useState([]);

  useEffect(() => {
    // 1. Fetch latest statement ID to generate report for
    const fetchLatest = async () => {
        try {
            const res = await API.get("/dashboard/statements");
            if(res.data.length > 0) {
                setStatements(res.data);
            } else {
                toast.error("No statements found to generate report");
                navigate("/dashboard");
            }
        } catch (err) {
            console.error(err);
        }
    };
    fetchLatest();
  }, [navigate]);

  const handleDownload = async (statementId) => {
    try {
        setDownloading(true);
        toast.loading("Generating PDF Report...");

        // Direct Browser Download
        // Note: Using window.open or link for file download
        const token = localStorage.getItem("token"); // Assuming auth token is needed
        
        // Method 1: Fetch BLOB (Better for Auth headers)
        const response = await API.get(`/dashboard/report/${statementId}`, {
            responseType: 'blob', // Important for PDF
        });

        // Create Blob URL
        const url = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', `MoneyMitra_Report_${statementId}.pdf`);
        document.body.appendChild(link);
        link.click();
        
        toast.dismiss();
        toast.success("Report Downloaded Successfully! 📄");
        setDownloading(false);

    } catch (error) {
        toast.dismiss();
        toast.error("Failed to download report");
        setDownloading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto pb-10">
         <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold bg-linear-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Download Reports
            </h1>
            <p className="text-gray-400">Select a statement to generate a premium PDF report.</p>
        </div>

        <div className="grid gap-4">
            {statements.map((stmt) => (
                <div key={stmt._id} className="bg-[#0a0a0a] border border-white/10 p-6 rounded-2xl flex justify-between items-center hover:bg-white/5 transition">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-blue-500/20 text-blue-400 rounded-xl">
                            <FiDownloadCloud size={24} />
                        </div>
                        <div>
                            <h3 className="text-white font-bold">{stmt.fileName}</h3>
                            <p className="text-xs text-gray-500">
                                {new Date(stmt.createdAt).toLocaleDateString()} • {stmt.totalTransactions} Transactions
                            </p>
                        </div>
                    </div>
                    
                    <button 
                        onClick={() => handleDownload(stmt._id)}
                        disabled={downloading}
                        className="px-6 py-2 bg-linear-to-r from-blue-600 to-purple-600 text-white rounded-xl font-medium hover:opacity-90 transition disabled:opacity-50"
                    >
                        {downloading ? "Generating..." : "Download PDF"}
                    </button>
                </div>
            ))}
        </div>
    </div>
  );
};

export default DownloadReport;