// /components/OverviewTab.jsx
import React from "react";

function OverviewTab() {
  // Dummy stats for now → replace with real data later
  const stats = [
    { title: "Total Tourists", value: 1200 },
    { title: "Active Alerts", value: 5 },
    { title: "Geo-Fenced Zones", value: 8 },
    { title: "Anomalies Detected", value: 3 },
  ];

  return (
    <div>
      {/* Page Title */}
      <h2 className="text-2xl font-bold mb-6">Overview</h2>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className="bg-white shadow-md rounded-xl p-6 text-center hover:shadow-lg transition"
          >
            <h3 className="text-gray-500">{stat.title}</h3>
            <p className="text-2xl font-bold text-blue-700">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Placeholder for charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4">Tourists Activity</h3>
          <div className="h-48 flex items-center justify-center text-gray-400">
            {/* Later: Add chart.js or recharts graph */}
            [Chart Placeholder]
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4">Alerts Trend</h3>
          <div className="h-48 flex items-center justify-center text-gray-400">
            [Chart Placeholder]
          </div>
        </div>
      </div>
    </div>
  );
}

export default OverviewTab;
