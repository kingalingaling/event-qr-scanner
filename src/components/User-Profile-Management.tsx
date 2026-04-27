// The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work.
import React, { useState } from "react";
const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>("general");
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [notificationsEnabled, setNotificationsEnabled] =
    useState<boolean>(true);
  const [selectedLanguage, setSelectedLanguage] = useState<string>("English");
  const [showLanguageDropdown, setShowLanguageDropdown] =
    useState<boolean>(false);
  const [showSettingsDialog, setShowSettingsDialog] = useState<boolean>(false);
  // User data
  const userData = {
    name: "Alexander Mitchell",
    email: "alex.mitchell@example.com",
    profileImageUrl:
      "https://readdy.ai/api/search-image?query=professional%20portrait%20photograph%20of%20a%20young%20man%20with%20short%20brown%20hair%20and%20blue%20eyes%2C%20wearing%20a%20business%20casual%20outfit%2C%20looking%20directly%20at%20camera%2C%20soft%20studio%20lighting%2C%20clean%20white%20background%2C%20high%20quality%20professional%20headshot&width=200&height=200&seq=1001&orientation=squarish",
    stats: {
      totalScans: 1247,
      successRate: 94.9,
      successfulScans: 1183,
      failedScans: 64,
    },
    recentActivity: [
      { date: "2025-06-15", scans: 47, successRate: 96 },
      { date: "2025-06-14", scans: 52, successRate: 94 },
      { date: "2025-06-13", scans: 38, successRate: 97 },
      { date: "2025-06-12", scans: 41, successRate: 93 },
      { date: "2025-06-11", scans: 45, successRate: 95 },
    ],
  };
  const languages = ["English", "Spanish", "French", "German", "Chinese"];
  return (
    <div className="relative bg-gray-50 min-h-screen w-full max-w-[375px] mx-auto overflow-hidden">
      {/* Nav Bar */}
      <div className="fixed top-0 w-full bg-white shadow-md z-50 px-4 py-3 flex items-center justify-between">
        <div className="w-8">{/* Empty div for spacing */}</div>
        <div className="text-center">
          <h1 className="text-lg font-semibold text-gray-800">Profile</h1>
        </div>
        <div className="w-8 flex justify-end">
          <button
            id="settingsButton"
            className="text-blue-600 cursor-pointer"
            onClick={() => setShowSettingsDialog(true)}
          >
            <i className="fas fa-cog text-lg"></i>
          </button>
        </div>

        {/* Settings Dialog */}
        {showSettingsDialog && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-[60] flex items-center justify-center px-4">
            <div className="bg-white rounded-lg w-full max-w-[340px] max-h-[90vh] overflow-y-auto">
              <div className="p-4 border-b border-gray-200 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-800">
                  Advanced Settings
                </h2>
                <button
                  id="closeSettingsDialog"
                  className="text-gray-500 hover:text-gray-700"
                  onClick={() => setShowSettingsDialog(false)}
                >
                  <i className="fas fa-times text-lg"></i>
                </button>
              </div>

              <div className="p-4">
                <div className="space-y-4">
                  {/* Account Section */}
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-3">
                      Account
                    </h3>
                    <div className="space-y-3">
                      <button className="!rounded-button w-full flex items-center justify-between py-3 px-4 bg-gray-50 hover:bg-gray-100 rounded-lg">
                        <div className="flex items-center">
                          <i className="fas fa-file-export text-gray-600 w-5"></i>
                          <span className="ml-3 text-gray-800">
                            Export Data
                          </span>
                        </div>
                        <i className="fas fa-chevron-right text-gray-400"></i>
                      </button>
                      <button className="!rounded-button w-full flex items-center justify-between py-3 px-4 bg-gray-50 hover:bg-gray-100 rounded-lg">
                        <div className="flex items-center">
                          <i className="fas fa-trash-alt text-red-600 w-5"></i>
                          <span className="ml-3 text-red-600">
                            Delete Account
                          </span>
                        </div>
                        <i className="fas fa-chevron-right text-gray-400"></i>
                      </button>
                    </div>
                  </div>

                  {/* Help & Support */}
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-3">
                      Help & Support
                    </h3>
                    <div className="space-y-3">
                      <button className="!rounded-button w-full flex items-center justify-between py-3 px-4 bg-gray-50 hover:bg-gray-100 rounded-lg">
                        <div className="flex items-center">
                          <i className="fas fa-question-circle text-gray-600 w-5"></i>
                          <span className="ml-3 text-gray-800">
                            Help Center
                          </span>
                        </div>
                        <i className="fas fa-chevron-right text-gray-400"></i>
                      </button>
                      <button className="!rounded-button w-full flex items-center justify-between py-3 px-4 bg-gray-50 hover:bg-gray-100 rounded-lg">
                        <div className="flex items-center">
                          <i className="fas fa-headset text-gray-600 w-5"></i>
                          <span className="ml-3 text-gray-800">
                            Contact Support
                          </span>
                        </div>
                        <i className="fas fa-chevron-right text-gray-400"></i>
                      </button>
                    </div>
                  </div>

                  {/* Legal */}
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-3">
                      Legal
                    </h3>
                    <div className="space-y-3">
                      <button className="!rounded-button w-full flex items-center justify-between py-3 px-4 bg-gray-50 hover:bg-gray-100 rounded-lg">
                        <div className="flex items-center">
                          <i className="fas fa-file-alt text-gray-600 w-5"></i>
                          <span className="ml-3 text-gray-800">
                            Terms of Service
                          </span>
                        </div>
                        <i className="fas fa-chevron-right text-gray-400"></i>
                      </button>
                      <button className="!rounded-button w-full flex items-center justify-between py-3 px-4 bg-gray-50 hover:bg-gray-100 rounded-lg">
                        <div className="flex items-center">
                          <i className="fas fa-shield-alt text-gray-600 w-5"></i>
                          <span className="ml-3 text-gray-800">
                            Privacy Policy
                          </span>
                        </div>
                        <i className="fas fa-chevron-right text-gray-400"></i>
                      </button>
                    </div>
                  </div>

                  {/* About */}
                  <div>
                    <h3 className="text-sm font-medium text-gray-700 mb-3">
                      About
                    </h3>
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-600 mb-2">
                        App Version: 2.1.0
                      </p>
                      <p className="text-sm text-gray-600">
                        Build: 2025.06.15.1
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Main Content */}
      <div className="pt-16 pb-20 px-4">
        {/* Profile Header */}
        <div className="mt-4 bg-white rounded-lg shadow-sm p-5 flex flex-col items-center">
          <div className="relative">
            <img
              src={userData.profileImageUrl}
              alt="Profile"
              className="w-20 h-20 rounded-full object-cover border-2 border-blue-100"
            />
            <button className="!rounded-button absolute bottom-0 right-0 bg-blue-600 text-white w-7 h-7 rounded-full flex items-center justify-center shadow-md cursor-pointer">
              <i className="fas fa-camera text-xs"></i>
            </button>
          </div>
          <h2 className="mt-3 text-xl font-semibold text-gray-800">
            {userData.name}
          </h2>
          <p className="text-gray-500 text-sm">{userData.email}</p>
          <button className="!rounded-button mt-4 text-blue-600 border border-blue-600 px-4 py-1.5 rounded-md text-sm font-medium cursor-pointer hover:bg-blue-50 transition-colors">
            Edit Profile
          </button>
        </div>
        {/* Stats Cards */}
        <div className="mt-6 grid grid-cols-2 gap-3">
          <div className="bg-white rounded-lg shadow-sm p-4">
            <div className="flex items-center mb-2">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center mr-2">
                <i className="fas fa-qrcode text-blue-600"></i>
              </div>
              <span className="text-gray-600 text-sm">Total Scans</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-800">
              {userData.stats.totalScans}
            </h3>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-4">
            <div className="flex items-center mb-2">
              <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center mr-2">
                <i className="fas fa-check text-green-600"></i>
              </div>
              <span className="text-gray-600 text-sm">Success Rate</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-800">
              {userData.stats.successRate}%
            </h3>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-4">
            <div className="flex items-center mb-2">
              <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center mr-2">
                <i className="fas fa-check-circle text-green-600"></i>
              </div>
              <span className="text-gray-600 text-sm">Successful</span>
            </div>
            <h3 className="text-2xl font-bold text-green-600">
              {userData.stats.successfulScans}
            </h3>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-4">
            <div className="flex items-center mb-2">
              <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center mr-2">
                <i className="fas fa-times-circle text-red-600"></i>
              </div>
              <span className="text-gray-600 text-sm">Failed</span>
            </div>
            <h3 className="text-2xl font-bold text-red-600">
              {userData.stats.failedScans}
            </h3>
          </div>
        </div>
        {/* Settings Tabs */}
        <div className="mt-6 bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="flex border-b border-gray-200">
            <button
              className={`flex-1 text-sm py-3 px-4 cursor-pointer ${
                activeTab === "general"
                  ? "text-blue-600 border-b-2 border-blue-600 font-medium"
                  : "text-gray-600"
              }`}
              onClick={() => setActiveTab("general")}
            >
              General
            </button>
            <button
              className={`flex-1 text-sm py-3 px-4 cursor-pointer ${
                activeTab === "security"
                  ? "text-blue-600 border-b-2 border-blue-600 font-medium"
                  : "text-gray-600"
              }`}
              onClick={() => setActiveTab("security")}
            >
              Security
            </button>
            <button
              className={`flex-1 text-sm py-3 px-4 cursor-pointer ${
                activeTab === "activity"
                  ? "text-blue-600 border-b-2 border-blue-600 font-medium"
                  : "text-gray-600"
              }`}
              onClick={() => setActiveTab("activity")}
            >
              Activity
            </button>
          </div>
          {activeTab === "general" && (
            <div className="p-4">
              <div className="mb-4">
                <div className="flex items-center justify-between py-3 border-b border-gray-100">
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center mr-3">
                      <i className="fas fa-moon text-gray-600"></i>
                    </div>
                    <span className="text-gray-800">Dark Mode</span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={darkMode}
                      onChange={() => setDarkMode(!darkMode)}
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-gray-100">
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center mr-3">
                      <i className="fas fa-bell text-gray-600"></i>
                    </div>
                    <span className="text-gray-800">Notifications</span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={notificationsEnabled}
                      onChange={() =>
                        setNotificationsEnabled(!notificationsEnabled)
                      }
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-gray-100 relative">
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center mr-3">
                      <i className="fas fa-globe text-gray-600"></i>
                    </div>
                    <span className="text-gray-800">Language</span>
                  </div>
                  <div className="relative">
                    <button
                      className="!rounded-button text-gray-700 flex items-center cursor-pointer"
                      onClick={() =>
                        setShowLanguageDropdown(!showLanguageDropdown)
                      }
                    >
                      <span>{selectedLanguage}</span>
                      <i className="fas fa-chevron-down ml-2 text-xs text-gray-500"></i>
                    </button>
                    {showLanguageDropdown && (
                      <div className="absolute right-0 mt-2 bg-white rounded-lg shadow-lg z-50 w-40 py-1">
                        {languages.map((language, index) => (
                          <div
                            key={index}
                            className="px-4 py-2 hover:bg-blue-50 cursor-pointer text-sm"
                            onClick={() => {
                              setSelectedLanguage(language);
                              setShowLanguageDropdown(false);
                            }}
                          >
                            {language}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex items-center justify-between py-3">
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center mr-3">
                      <i className="fas fa-sync-alt text-gray-600"></i>
                    </div>
                    <span className="text-gray-800">Auto-sync Data</span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      defaultChecked
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </div>
            </div>
          )}
          {activeTab === "security" && (
            <div className="p-4">
              <div className="mb-4">
                <div className="flex items-center justify-between py-3 border-b border-gray-100 cursor-pointer">
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center mr-3">
                      <i className="fas fa-lock text-gray-600"></i>
                    </div>
                    <span className="text-gray-800">Change Password</span>
                  </div>
                  <i className="fas fa-chevron-right text-gray-400"></i>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-gray-100 cursor-pointer">
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center mr-3">
                      <i className="fas fa-fingerprint text-gray-600"></i>
                    </div>
                    <span className="text-gray-800">
                      Biometric Authentication
                    </span>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      defaultChecked
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-gray-100 cursor-pointer">
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center mr-3">
                      <i className="fas fa-shield-alt text-gray-600"></i>
                    </div>
                    <span className="text-gray-800">
                      Two-Factor Authentication
                    </span>
                  </div>
                  <i className="fas fa-chevron-right text-gray-400"></i>
                </div>
                <div className="flex items-center justify-between py-3 cursor-pointer">
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center mr-3">
                      <i className="fas fa-user-shield text-gray-600"></i>
                    </div>
                    <span className="text-gray-800">Privacy Settings</span>
                  </div>
                  <i className="fas fa-chevron-right text-gray-400"></i>
                </div>
              </div>
            </div>
          )}
          {activeTab === "activity" && (
            <div className="p-4">
              <h3 className="text-sm font-medium text-gray-700 mb-3">
                Recent Activity
              </h3>
              {userData.recentActivity.map((activity, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between py-3 border-b border-gray-100"
                >
                  <div>
                    <p className="text-gray-800 font-medium">{activity.date}</p>
                    <p className="text-gray-500 text-sm">
                      {activity.scans} scans performed
                    </p>
                  </div>
                  <div className="flex items-center">
                    <div
                      className={`px-2 py-1 rounded-full text-xs ${
                        activity.successRate >= 95
                          ? "bg-green-100 text-green-700"
                          : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {activity.successRate}% success
                    </div>
                    <i className="fas fa-chevron-right text-gray-400 ml-3"></i>
                  </div>
                </div>
              ))}
              <button className="!rounded-button w-full mt-3 text-blue-600 text-sm py-2 cursor-pointer hover:bg-blue-50 transition-colors rounded-md">
                View Full Activity History
              </button>
            </div>
          )}
        </div>
        {/* Action Buttons */}
        <div className="mt-6 grid grid-cols-1 gap-3">
          <button className="!rounded-button bg-blue-600 text-white py-3 rounded-lg cursor-pointer hover:bg-blue-700 transition-colors flex items-center justify-center">
            <i className="fas fa-user-edit mr-2"></i>
            <span>Edit Profile</span>
          </button>
          <button className="!rounded-button bg-white border border-red-500 text-red-500 py-3 rounded-lg cursor-pointer hover:bg-red-50 transition-colors flex items-center justify-center">
            <i className="fas fa-sign-out-alt mr-2"></i>
            <span>Log Out</span>
          </button>
        </div>
      </div>
      {/* Tab Bar */}
      <div className="fixed bottom-0 w-full bg-white border-t border-gray-200 grid grid-cols-4 h-16 z-50">
        <button className="flex flex-col items-center justify-center cursor-pointer">
          <i className="fas fa-home text-gray-400 text-xl mb-1"></i>
          <span className="text-xs text-gray-600">Home</span>
        </button>
        <button className="flex flex-col items-center justify-center cursor-pointer">
          <i className="fas fa-qrcode text-gray-400 text-xl mb-1"></i>
          <span className="text-xs text-gray-600">Scan</span>
        </button>
        <a
          href="https://readdy.ai/home/7c3504ec-6898-4f8e-92ae-282c24b52e7d/798b2071-eae2-487f-a3b4-d6ef6555d4b0"
          data-readdy="true"
          className="flex flex-col items-center justify-center cursor-pointer"
        >
          <i className="fas fa-chart-bar text-gray-400 text-xl mb-1"></i>
          <span className="text-xs text-gray-600">Analytics</span>
        </a>
        <button className="flex flex-col items-center justify-center cursor-pointer">
          <i className="fas fa-user text-blue-600 text-xl mb-1"></i>
          <span className="text-xs text-blue-600">Profile</span>
        </button>
      </div>
    </div>
  );
};
export default App;
