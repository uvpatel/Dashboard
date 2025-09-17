// /components/Sidebar.jsx
import React from "react";


function Sidebar({ activeTab, setActiveTab }) {
  const tabs = [
    { name: "overview", label: "📊 Overview" },
    { name: "tourists", label: "🧳 Tourists" },
    { name: "geofencing", label: "🗺️ Geo-Fencing" },
    { name: "panic", label: "🚨 Panic Alerts" },
    { name: "anomalies", label: "🤖 Anomalies" },
    { name: "settings", label: "⚙️ Settings" },
  ];

  return (
     <div className="w-64 bg-blue-900 text-white flex flex-col">
      <h1 className="text-2xl font-bold p-4 border-b border-blue-700">
        Tourist Safety
      </h1>
      <nav className="flex-1 p-4 space-y-2">
        {tabs.map((tab) => (
          <button
            key={tab.name}
            onClick={() => setActiveTab(tab.name)}
            className={`w-full text-left px-3 py-2 rounded-lg ${
              activeTab === tab.name ? "bg-blue-700" : "hover:bg-blue-800"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </nav>
    </div>
  );
}

export default Sidebar;
