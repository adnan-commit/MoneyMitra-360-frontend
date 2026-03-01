import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";
import Layout from "./components/Layout"; 

// Pages
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Upload from "./pages/Upload";
import MainDashboard from "./pages/MainDashboard";
import Analytics from "./pages/Analytics";
import BudgetPlanner from "./pages/BudgetPlanner";
import HealthScore from "./pages/HealthScore";
import Statements from "./pages/Statements";
import Transactions from "./pages/Transactions";
import DownloadReport from "./pages/DownloadReport";



function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />

        <Route
          path="/register"
          element={
            <PublicRoute>
              <Register />
            </PublicRoute>
          }
        />

       
        <Route
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<MainDashboard />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/statements" element={<Statements />} />
        <Route path="/transactions" element={<Transactions />} />

        <Route path="/transactions/:statementId" element={<Transactions />} />
          <Route path="/budget" element={<BudgetPlanner />} />
          <Route path="/health-score" element={<HealthScore />} />
          <Route path="/dashboard/:statementId" element={<Dashboard />} />{" "}
          <Route path="/upload" element={<Upload />} />
          <Route path="/report" element={<DownloadReport />} />
    
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
