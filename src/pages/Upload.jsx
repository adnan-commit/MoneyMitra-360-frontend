import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import {
  FiUploadCloud,
  FiFileText,
  FiType,
  FiX,
  FiCheckCircle,
  FiCpu,
} from "react-icons/fi";

const Upload = () => {
  const [file, setFile] = useState(null);
  const [rawText, setRawText] = useState("");
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  // Hidden input ref for click trigger
  const inputRef = useRef(null);
  const navigate = useNavigate();

  // --- Handlers ---

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const removeFile = () => {
    setFile(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  // --- API Calls ---

  const handleFileUpload = async () => {
    if (!file) {
      toast.error("Please select a file first");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      setLoading(true);
      const res = await API.post("/statements/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("Statement processed successfully 🚀");
      console.log(res.data);
      navigate(`/dashboard/${res.data.statementId}`);
    } catch (error) {
      toast.error(error.response?.data?.message || "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  const handleTextUpload = async () => {
    if (!rawText.trim()) {
      toast.error("Please enter statement text");
      return;
    }

    try {
      setLoading(true);
      const res = await API.post("/statements/upload-text", { rawText });
      toast.success("Text statement processed 🚀");
      console.log(res.data);
      navigate("/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Processing failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto pb-10">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10"
      >
        <h1 className="text-3xl font-bold bg-linear-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent mb-2">
          Upload Financial Data
        </h1>
        <p className="text-gray-400">
          Choose how you want to import your bank statement.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* --- Card 1: File Upload (Drag & Drop) --- */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white/5 border border-white/10 backdrop-blur-xl p-8 rounded-3xl shadow-lg relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 p-4 opacity-20">
            <FiUploadCloud
              size={100}
              className="text-blue-500 transform rotate-12"
            />
          </div>

          <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
            <FiFileText className="text-blue-400" /> Upload PDF / CSV
          </h2>

          {/* Drag Zone */}
          <div
            className={`border-2 border-dashed rounded-2xl h-64 flex flex-col items-center justify-center transition-all cursor-pointer relative z-10 
              ${dragActive ? "border-blue-500 bg-blue-500/10" : "border-white/20 hover:border-blue-400/50 hover:bg-white/5"}
              ${file ? "border-green-500/50 bg-green-500/5" : ""}
            `}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => !file && inputRef.current.click()}
          >
            <input
              ref={inputRef}
              type="file"
              accept=".pdf,.csv"
              onChange={handleFileChange}
              className="hidden"
            />

            {!file ? (
              <>
                <div className="w-16 h-16 bg-linear-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center mb-4 shadow-lg shadow-blue-900/40">
                  <FiUploadCloud className="text-2xl text-white" />
                </div>
                <p className="text-gray-300 font-medium">
                  Click to upload or drag & drop
                </p>
                <p className="text-xs text-gray-500 mt-2">
                  PDF, CSV (Max 10MB)
                </p>
              </>
            ) : (
              <div className="text-center w-full px-4">
                <div className="w-16 h-16 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center mx-auto mb-3">
                  <FiCheckCircle size={32} />
                </div>
                <p className="text-white font-medium truncate max-w-[80%] mx-auto">
                  {file.name}
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  {(file.size / 1024).toFixed(2)} KB
                </p>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeFile();
                  }}
                  className="mt-4 px-4 py-1.5 bg-red-500/10 text-red-400 text-xs rounded-full hover:bg-red-500/20 transition flex items-center gap-1 mx-auto"
                >
                  <FiX /> Remove File
                </button>
              </div>
            )}
          </div>

          <button
            onClick={handleFileUpload}
            disabled={loading || !file}
            className={`w-full mt-6 py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all
              ${
                !file
                  ? "bg-gray-700 text-gray-400 cursor-not-allowed"
                  : "bg-linear-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg hover:shadow-blue-600/20 hover:scale-[1.02]"
              }
            `}
          >
            {loading ? (
              <span className="animate-pulse">Processing...</span>
            ) : (
              <>
                {" "}
                <FiCpu /> Analyze File{" "}
              </>
            )}
          </button>
        </motion.div>

        {/* --- Card 2: Paste Text --- */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white/5 border border-white/10 backdrop-blur-xl p-8 rounded-3xl shadow-lg relative"
        >
          <div className="absolute top-0 right-0 p-4 opacity-20">
            <FiType
              size={100}
              className="text-purple-500 transform -rotate-12"
            />
          </div>

          <h2 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
            <FiType className="text-purple-400" /> Paste Statement Text
          </h2>

          <textarea
            rows="9"
            placeholder="Paste your raw bank statement text here..."
            value={rawText}
            onChange={(e) => setRawText(e.target.value)}
            className="w-full bg-black/40 border border-white/10 rounded-2xl p-4 text-gray-300 placeholder-gray-600 focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/50 transition-all resize-none font-mono text-sm"
          />

          <button
            onClick={handleTextUpload}
            disabled={loading || !rawText.trim()}
            className={`w-full mt-6 py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all
              ${
                !rawText.trim()
                  ? "bg-gray-700 text-gray-400 cursor-not-allowed"
                  : "bg-white text-black hover:bg-gray-200 hover:scale-[1.02]"
              }
            `}
          >
            {loading ? (
              <span className="animate-pulse">Processing...</span>
            ) : (
              <>
                {" "}
                <FiCpu /> Analyze Text{" "}
              </>
            )}
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default Upload;
