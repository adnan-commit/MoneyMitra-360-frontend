import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

const MainDashboard = () => {
  const [statements, setStatements] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStatements = async () => {
      try {
        const res = await API.get("/dashboard/statements");
        const data = res.data;

        if (data.length > 0) {
          // Auto redirect to latest statement
          navigate(`/dashboard/${data[0]._id}`);
        } else {
          setStatements([]);
        }
      } catch (err) {
        console.error(err);
      }
    };

    fetchStatements();
  }, [navigate]);

  // Still loading
  if (statements === null) {
    return <div className="p-10">Loading...</div>;
  }

  // No data case
  if (statements.length === 0) {
    return (
      <div className="p-10 text-center">
        <h2 className="text-2xl font-semibold mb-4">
          No Financial Data Available
        </h2>
        <p className="text-gray-500">
          Upload your first bank statement to see analytics.
        </p>
      </div>
    );
  }

  return null; // because we redirect
};

export default MainDashboard;