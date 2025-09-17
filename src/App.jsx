// // /src/App.jsx
// import React, { useState } from "react";
// import Dashboard from "./components/Dashboard";
// import Sidebar from "./components/Sidebar";

// import OverviewTab from "./components/OverviewTab";
// import TouristsTab from "./components/TouristsTab";
// import GeoFencingTab from "./components/GeoFencingTab";
// import PanicAlertsTab from "./components/PanicAlertsTab";
// import AnomaliesTab from "./components/AnomaliesTab";
// import SettingsTab from "./components/SettingsTab";

// function App() {
//   const [activeTab, setActiveTab] = useState("Overview");

//   const renderTab = () => {
//     switch (activeTab) {
//       case "Overview":
//         return <OverviewTab />;
//       case "Tourists":
//         return <TouristsTab />;
//       case "GeoFencing":
//         return <GeoFencingTab />;
//       case "PanicAlerts":
//         return <PanicAlertsTab />;
//       case "Anomalies":
//         return <AnomaliesTab />;
//       case "Settings":
//         return <SettingsTab />;
//       default:
//         return <OverviewTab />;
//     }
//   };

//   return (
//     <div className="flex h-screen bg-gray-100">
//       {/* Sidebar for Navigation */}
//       <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

//       {/* Main Dashboard Area */}
//       <div className="flex-1 overflow-y-auto p-4">
//         <Dashboard>{renderTab()}</Dashboard>
//       </div>
//     </div>
//   );
// }

// export default App;


import React from "react";
import Dashboard from "./components/Dashboard";

function App() {
  return (
    <div className="h-screen w-screen bg-gray-100">
      <Dashboard />
    </div>
  );
}

export default App;
