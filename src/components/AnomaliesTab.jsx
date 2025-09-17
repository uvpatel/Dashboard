// /components/AnomaliesTab.jsx
import React, { useState, useEffect } from "react";
import { AlertOctagon } from "lucide-react";

function AnomaliesTab() {
  const [anomalies, setAnomalies] = useState([]);

  useEffect(() => {
    // 🔴 Simulate anomaly detection updates every 15s
    const interval = setInterval(() => {
      const newAnomaly = {
        id: Date.now(),
        tourist: `Tourist ${Math.floor(Math.random() * 100)}`,
        issue:
          Math.random() > 0.5
            ? "Prolonged Inactivity"
            : "Deviation from Planned Route",
        severity: Math.random() > 0.5 ? "High" : "Medium",
        time: new Date().toLocaleTimeString(),
      };
      setAnomalies((prev) => [newAnomaly, ...prev]);
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">⚠️ Anomaly Detection</h2>

      {anomalies.length === 0 ? (
        <p className="text-gray-500">No anomalies detected yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-200 shadow-md rounded-lg">
            <thead>
              <tr className="bg-gray-100 text-gray-700 text-left">
                <th className="p-3">Tourist</th>
                <th className="p-3">Issue</th>
                <th className="p-3">Severity</th>
                <th className="p-3">Time</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {anomalies.map((a) => (
                <tr key={a.id} className="border-t">
                  <td className="p-3">{a.tourist}</td>
                  <td className="p-3 flex items-center gap-2">
                    <AlertOctagon className="w-4 h-4 text-red-600" />
                    {a.issue}
                  </td>
                  <td
                    className={`p-3 font-semibold ${
                      a.severity === "High"
                        ? "text-red-600"
                        : "text-yellow-600"
                    }`}
                  >
                    {a.severity}
                  </td>
                  <td className="p-3 text-sm text-gray-500">{a.time}</td>
                  <td className="p-3">
                    <button className="px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                      Investigate
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default AnomaliesTab;
