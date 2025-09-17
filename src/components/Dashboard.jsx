import React, { useState } from "react";
import Sidebar from "./Sidebar";
import OverviewTab from "./OverviewTab";
import TouristsTab from "./TouristsTab";
import GeoFencingTab from "./GeoFencingTab";
import PanicAlertsTab from "./PanicAlertsTab";
import AnomaliesTab from "./AnomaliesTab";
import SettingsTab from "./SettingsTab";

function Dashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  // Renders the selected tab component
  const renderTab = () => {
    switch (activeTab) {
      case "overview":
        return <OverviewTab />;
      case "tourists":
        return <TouristsTab />;
      case "geofencing":
        return <GeoFencingTab />;
      case "panic":
        return <PanicAlertsTab />;
      case "anomalies":
        return <AnomaliesTab />;
      case "settings":
        return <SettingsTab />;
      default:
        return <OverviewTab />;
    }
  };

  return (
    <div className="flex h-screen">
      {/* Sidebar on the left */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content */}
      <div className="flex-1 bg-gray-50 p-6 overflow-auto">{renderTab()}</div>
    </div>
  );
}

export default Dashboard;
