// /components/SettingsTab.jsx
import React, { useState } from "react";

function SettingsTab() {
  const [language, setLanguage] = useState("en");
  const [privacy, setPrivacy] = useState(true);
  const [smsApiKey, setSmsApiKey] = useState("");

  const handleSave = () => {
    alert("✅ Settings saved successfully!");
    console.log({ language, privacy, smsApiKey });
  };

  return (
    <div className="p-6 space-y-6">
      <h2 className="text-2xl font-bold mb-4">⚙️ Settings</h2>

      {/* Language Selector */}
      <div className="bg-white p-4 rounded-xl shadow">
        <h3 className="text-lg font-semibold mb-2">🌐 Language</h3>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="border px-3 py-2 rounded-lg"
        >
          <option value="en">English</option>
          <option value="hi">हिंदी</option>
          <option value="gu">ગુજરાતી</option>
          <option value="ta">தமிழ்</option>
          <option value="bn">বাংলা</option>
        </select>
      </div>

      {/* Privacy Controls */}
      <div className="bg-white p-4 rounded-xl shadow">
        <h3 className="text-lg font-semibold mb-2">🔒 Privacy</h3>
        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={privacy}
            onChange={() => setPrivacy(!privacy)}
            className="w-5 h-5"
          />
          Enable Real-Time Tracking (opt-in)
        </label>
      </div>

      {/* API Configurations */}
      <div className="bg-white p-4 rounded-xl shadow">
        <h3 className="text-lg font-semibold mb-2">📡 API Settings</h3>
        <input
          type="text"
          placeholder="Enter SMS API Key"
          value={smsApiKey}
          onChange={(e) => setSmsApiKey(e.target.value)}
          className="w-full border px-3 py-2 rounded-lg"
        />
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button
          onClick={handleSave}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Save Settings
        </button>
      </div>
    </div>
  );
}

export default SettingsTab;
