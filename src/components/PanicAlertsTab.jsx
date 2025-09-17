// /components/PanicAlertsTab.jsx
import React, { useState, useEffect } from "react";
import { AlertTriangle } from "lucide-react";

function PanicAlertsTab() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    // 🔴 Simulate receiving real-time alerts every 10 seconds
    const interval = setInterval(() => {
      const newAlert = {
        id: Date.now(),
        tourist: `Tourist ${Math.floor(Math.random() * 100)}`,
        location: "Lat: 22.3039, Lng: 70.8022",
        time: new Date().toLocaleTimeString(),
      };
      setAlerts((prev) => [newAlert, ...prev]);
    }, 10000);

    return () => clearInterval(interval); // cleanup
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">🚨 Panic Alerts</h2>

      {/* If no alerts */}
      {alerts.length === 0 ? (
        <p className="text-gray-500">No alerts yet. Stay safe!</p>
      ) : (
        <div className="space-y-4">
          {alerts.map((alert) => (
            <div
              key={alert.id}
              className="flex items-center justify-between bg-red-100 border-l-4 border-red-600 p-4 rounded-lg shadow"
            >
              <div>
                <p className="font-semibold text-red-700 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  Panic Alert from {alert.tourist}
                </p>
                <p className="text-sm text-gray-700">{alert.location}</p>
                <p className="text-xs text-gray-500">Time: {alert.time}</p>
              </div>

              {/* Action buttons */}
              <div className="flex gap-2">
                <button className="px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700">
                  Resolve
                </button>
                <button className="px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  Track
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default PanicAlertsTab;
