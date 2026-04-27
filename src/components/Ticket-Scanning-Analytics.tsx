// The exported code uses Tailwind CSS. Install Tailwind CSS in your dev environment to ensure all styles work.
import React, { useState, useEffect } from "react";
import * as echarts from "echarts";
const App: React.FC = () => {
  const [activeTimeFilter, setActiveTimeFilter] = useState<
    "day" | "week" | "month"
  >("week");
  const [chartInstance, setChartInstance] = useState<echarts.ECharts | null>(
    null
  );
  const [barChartInstance, setBarChartInstance] =
    useState<echarts.ECharts | null>(null);
  const [dateRange, setDateRange] = useState<string>("Last 7 days");
  const [showDatePicker, setShowDatePicker] = useState<boolean>(false);
  const [selectedTab, setSelectedTab] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState<number>(1);
  // Sample data for analytics
  const analyticsData = {
    totalScans: 1247,
    percentChange: 12.4,
    successfulScans: 1183,
    failedScans: 64,
    averageScanTime: "1.2s",
    recentScans: [
      {
        id: "TK-9385",
        date: "2025-06-15 14:32",
        status: "success",
        location: "Main Entrance",
      },
      {
        id: "TK-9384",
        date: "2025-06-15 14:28",
        status: "success",
        location: "VIP Gate",
      },
      {
        id: "TK-9383",
        date: "2025-06-15 14:15",
        status: "failed",
        location: "West Entrance",
      },
      {
        id: "TK-9382",
        date: "2025-06-15 14:07",
        status: "success",
        location: "Main Entrance",
      },
      {
        id: "TK-9381",
        date: "2025-06-15 13:52",
        status: "success",
        location: "East Entrance",
      },
      {
        id: "TK-9380",
        date: "2025-06-15 13:45",
        status: "success",
        location: "VIP Gate",
      },
      {
        id: "TK-9379",
        date: "2025-06-15 13:38",
        status: "failed",
        location: "Main Entrance",
      },
      {
        id: "TK-9378",
        date: "2025-06-15 13:22",
        status: "success",
        location: "East Entrance",
      },
      {
        id: "TK-9377",
        date: "2025-06-15 13:15",
        status: "success",
        location: "Main Entrance",
      },
      {
        id: "TK-9376",
        date: "2025-06-15 13:08",
        status: "success",
        location: "West Entrance",
      },
    ],
  };
  // Initialize line chart
  useEffect(() => {
    const chartContainer = document.getElementById("line-chart");
    if (chartContainer) {
      const chart = echarts.init(chartContainer);
      setChartInstance(chart);
      const option = {
        tooltip: {
          trigger: "axis",
          backgroundColor: "rgba(255, 255, 255, 0.9)",
          borderWidth: 0,
          textStyle: {
            color: "#333",
          },
          formatter: function (params: any) {
            return `<div style="font-weight: bold; margin-bottom: 4px;">${params[0].name}</div>
<div style="display: flex; align-items: center; margin-bottom: 3px;">
<span style="display: inline-block; width: 10px; height: 10px; background: #3B82F6; margin-right: 5px; border-radius: 50%;"></span>
<span>Scans: ${params[0].value}</span>
</div>`;
          },
        },
        grid: {
          left: "3%",
          right: "4%",
          bottom: "3%",
          top: "8%",
          containLabel: true,
        },
        xAxis: {
          type: "category",
          boundaryGap: false,
          data: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
          axisLine: {
            lineStyle: {
              color: "#ddd",
            },
          },
          axisLabel: {
            color: "#666",
          },
        },
        yAxis: {
          type: "value",
          axisLine: {
            show: false,
          },
          axisTick: {
            show: false,
          },
          splitLine: {
            lineStyle: {
              color: "#eee",
            },
          },
          axisLabel: {
            color: "#666",
          },
        },
        series: [
          {
            name: "Scans",
            type: "line",
            smooth: true,
            data: [120, 132, 101, 134, 190, 230, 210],
            symbol: "circle",
            symbolSize: 6,
            itemStyle: {
              color: "#3B82F6",
            },
            lineStyle: {
              width: 3,
              color: "#3B82F6",
            },
            areaStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                {
                  offset: 0,
                  color: "rgba(59, 130, 246, 0.3)",
                },
                {
                  offset: 1,
                  color: "rgba(59, 130, 246, 0.05)",
                },
              ]),
            },
          },
        ],
      };
      chart.setOption(option);
      const handleResize = () => {
        chart.resize();
      };
      window.addEventListener("resize", handleResize);
      return () => {
        window.removeEventListener("resize", handleResize);
        chart.dispose();
      };
    }
  }, [activeTimeFilter]);
  // Initialize bar chart
  useEffect(() => {
    const barChartContainer = document.getElementById("bar-chart");
    if (barChartContainer) {
      const chart = echarts.init(barChartContainer);
      setBarChartInstance(chart);
      const option = {
        tooltip: {
          trigger: "axis",
          backgroundColor: "rgba(255, 255, 255, 0.9)",
          borderWidth: 0,
          textStyle: {
            color: "#333",
          },
        },
        grid: {
          left: "3%",
          right: "4%",
          bottom: "3%",
          top: "8%",
          containLabel: true,
        },
        xAxis: {
          type: "category",
          data: ["8-10", "10-12", "12-14", "14-16", "16-18", "18-20", "20-22"],
          axisLine: {
            lineStyle: {
              color: "#ddd",
            },
          },
          axisLabel: {
            color: "#666",
          },
        },
        yAxis: {
          type: "value",
          axisLine: {
            show: false,
          },
          axisTick: {
            show: false,
          },
          splitLine: {
            lineStyle: {
              color: "#eee",
            },
          },
          axisLabel: {
            color: "#666",
          },
        },
        series: [
          {
            name: "Successful",
            type: "bar",
            stack: "total",
            data: [120, 132, 101, 134, 190, 230, 210],
            itemStyle: {
              color: "#10B981",
            },
            barWidth: "60%",
          },
          {
            name: "Failed",
            type: "bar",
            stack: "total",
            data: [5, 8, 4, 7, 9, 12, 8],
            itemStyle: {
              color: "#EF4444",
            },
          },
        ],
      };
      chart.setOption(option);
      const handleResize = () => {
        chart.resize();
      };
      window.addEventListener("resize", handleResize);
      return () => {
        window.removeEventListener("resize", handleResize);
        chart.dispose();
      };
    }
  }, []);
  // Update charts when time filter changes
  useEffect(() => {
    if (chartInstance) {
      let xAxisData;
      let seriesData;
      switch (activeTimeFilter) {
        case "day":
          xAxisData = ["8am", "10am", "12pm", "2pm", "4pm", "6pm", "8pm"];
          seriesData = [45, 82, 101, 134, 90, 130, 110];
          break;
        case "week":
          xAxisData = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
          seriesData = [120, 132, 101, 134, 190, 230, 210];
          break;
        case "month":
          xAxisData = ["Week 1", "Week 2", "Week 3", "Week 4"];
          seriesData = [520, 632, 701, 834];
          break;
        default:
          xAxisData = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
          seriesData = [120, 132, 101, 134, 190, 230, 210];
      }
      chartInstance.setOption({
        xAxis: {
          data: xAxisData,
        },
        series: [
          {
            data: seriesData,
          },
        ],
      });
    }
  }, [activeTimeFilter, chartInstance]);
  // Filter scans based on selected tab
  const filteredScans = analyticsData.recentScans.filter((scan) => {
    if (selectedTab === "all") return true;
    return scan.status === selectedTab;
  });
  // Pagination
  const itemsPerPage = 5;
  const totalPages = Math.ceil(filteredScans.length / itemsPerPage);
  const paginatedScans = filteredScans.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
  return (
    <div className="relative bg-gray-50 min-h-screen w-full max-w-[375px] mx-auto overflow-hidden">
      {/* Nav Bar */}
      <div className="fixed top-0 w-full bg-white shadow-md z-50 px-4 py-3 flex items-center justify-between">
        <div className="w-8">{/* Empty div for spacing */}</div>
        <div className="text-center">
          <h1 className="text-lg font-semibold text-gray-800">Analytics</h1>
        </div>
        <div className="relative">
          <button
            onClick={() => setShowDatePicker(!showDatePicker)}
            className="text-blue-600 flex items-center cursor-pointer text-sm"
          >
            <span>{dateRange}</span>
            <i className="fas fa-chevron-down ml-1 text-xs"></i>
          </button>
          {showDatePicker && (
            <div className="absolute right-0 mt-2 bg-white rounded-lg shadow-lg z-50 w-48 py-2">
              <div
                className="px-4 py-2 hover:bg-blue-50 cursor-pointer text-sm"
                onClick={() => {
                  setDateRange("Today");
                  setShowDatePicker(false);
                }}
              >
                Today
              </div>
              <div
                className="px-4 py-2 hover:bg-blue-50 cursor-pointer text-sm"
                onClick={() => {
                  setDateRange("Last 7 days");
                  setShowDatePicker(false);
                }}
              >
                Last 7 days
              </div>
              <div
                className="px-4 py-2 hover:bg-blue-50 cursor-pointer text-sm"
                onClick={() => {
                  setDateRange("Last 30 days");
                  setShowDatePicker(false);
                }}
              >
                Last 30 days
              </div>
              <div
                className="px-4 py-2 hover:bg-blue-50 cursor-pointer text-sm"
                onClick={() => {
                  setDateRange("Custom range");
                  setShowDatePicker(false);
                }}
              >
                Custom range
              </div>
            </div>
          )}
        </div>
      </div>
      {/* Main Content */}
      <div className="pt-16 pb-20 px-4">
        {/* Summary Cards */}
        <div className="mt-4 overflow-x-auto pb-2 -mx-4 px-4">
          <div className="flex space-x-3 w-max">
            <div className="bg-white rounded-lg shadow-sm p-4 w-36 flex-shrink-0">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-xs text-gray-500 font-medium">
                    Total Scans
                  </p>
                  <h3 className="text-xl font-bold mt-1">
                    {analyticsData.totalScans}
                  </h3>
                </div>
                <div className="flex items-center text-green-500 text-xs font-medium">
                  <i className="fas fa-arrow-up mr-1"></i>
                  <span>{analyticsData.percentChange}%</span>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-4 w-36 flex-shrink-0">
              <div>
                <p className="text-xs text-gray-500 font-medium">Successful</p>
                <div className="flex items-end mt-1">
                  <h3 className="text-xl font-bold text-green-500">
                    {analyticsData.successfulScans}
                  </h3>
                  <p className="text-xs text-gray-500 ml-1 mb-0.5">scans</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-4 w-36 flex-shrink-0">
              <div>
                <p className="text-xs text-gray-500 font-medium">Failed</p>
                <div className="flex items-end mt-1">
                  <h3 className="text-xl font-bold text-red-500">
                    {analyticsData.failedScans}
                  </h3>
                  <p className="text-xs text-gray-500 ml-1 mb-0.5">scans</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-4 w-36 flex-shrink-0">
              <div>
                <p className="text-xs text-gray-500 font-medium">
                  Average Time
                </p>
                <h3 className="text-xl font-bold mt-1">
                  {analyticsData.averageScanTime}
                </h3>
              </div>
            </div>
          </div>
        </div>
        {/* Daily Scan Activity Chart */}
        <div className="mt-6 bg-white rounded-lg shadow-sm p-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-base font-semibold text-gray-800">
              Scan Activity
            </h2>
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                className={`text-xs px-3 py-1 rounded-md cursor-pointer transition-colors ${
                  activeTimeFilter === "day"
                    ? "bg-white shadow-sm text-blue-600"
                    : "text-gray-600"
                }`}
                onClick={() => setActiveTimeFilter("day")}
              >
                Day
              </button>
              <button
                className={`text-xs px-3 py-1 rounded-md cursor-pointer transition-colors ${
                  activeTimeFilter === "week"
                    ? "bg-white shadow-sm text-blue-600"
                    : "text-gray-600"
                }`}
                onClick={() => setActiveTimeFilter("week")}
              >
                Week
              </button>
              <button
                className={`text-xs px-3 py-1 rounded-md cursor-pointer transition-colors ${
                  activeTimeFilter === "month"
                    ? "bg-white shadow-sm text-blue-600"
                    : "text-gray-600"
                }`}
                onClick={() => setActiveTimeFilter("month")}
              >
                Month
              </button>
            </div>
          </div>
          <div id="line-chart" className="w-full h-64"></div>
        </div>
        {/* Scan Distribution Chart */}
        <div className="mt-6 bg-white rounded-lg shadow-sm p-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-base font-semibold text-gray-800">
              Scan Distribution
            </h2>
            <div className="text-xs text-gray-500">By time of day</div>
          </div>
          <div id="bar-chart" className="w-full h-64"></div>
        </div>
        {/* Recent Scans Table */}
        <div className="mt-6 bg-white rounded-lg shadow-sm p-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-base font-semibold text-gray-800">
              Recent Scans
            </h2>
            <button className="!rounded-button text-xs bg-blue-600 text-white px-3 py-1.5 rounded-md cursor-pointer hover:bg-blue-700 transition-colors">
              <i className="fas fa-download mr-1"></i>
              Export
            </button>
          </div>
          {/* Tabs */}
          <div className="flex border-b border-gray-200 mb-4">
            <button
              className={`text-sm py-2 px-4 cursor-pointer ${
                selectedTab === "all"
                  ? "text-blue-600 border-b-2 border-blue-600 font-medium"
                  : "text-gray-600"
              }`}
              onClick={() => setSelectedTab("all")}
            >
              All
            </button>
            <button
              className={`text-sm py-2 px-4 cursor-pointer ${
                selectedTab === "success"
                  ? "text-blue-600 border-b-2 border-blue-600 font-medium"
                  : "text-gray-600"
              }`}
              onClick={() => setSelectedTab("success")}
            >
              Successful
            </button>
            <button
              className={`text-sm py-2 px-4 cursor-pointer ${
                selectedTab === "failed"
                  ? "text-blue-600 border-b-2 border-blue-600 font-medium"
                  : "text-gray-600"
              }`}
              onClick={() => setSelectedTab("failed")}
            >
              Failed
            </button>
          </div>
          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 text-xs">
                  <th className="pb-2 font-medium">Ticket ID</th>
                  <th className="pb-2 font-medium">Date & Time</th>
                  <th className="pb-2 font-medium">Status</th>
                  <th className="pb-2 font-medium">Location</th>
                </tr>
              </thead>
              <tbody>
                {paginatedScans.map((scan, index) => (
                  <tr key={index} className="border-t border-gray-100">
                    <td className="py-3 font-medium">{scan.id}</td>
                    <td className="py-3 text-gray-600">{scan.date}</td>
                    <td className="py-3">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-full text-xs ${
                          scan.status === "success"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {scan.status === "success" ? "Success" : "Failed"}
                      </span>
                    </td>
                    <td className="py-3 text-gray-600">{scan.location}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-between items-center mt-4 pt-2 border-t border-gray-100">
              <button
                className={`text-sm text-gray-600 cursor-pointer ${
                  currentPage === 1 ? "opacity-50 cursor-not-allowed" : ""
                }`}
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
              >
                <i className="fas fa-chevron-left mr-1 text-xs"></i>
                Previous
              </button>
              <div className="text-sm text-gray-600">
                Page {currentPage} of {totalPages}
              </div>
              <button
                className={`text-sm text-gray-600 cursor-pointer ${
                  currentPage === totalPages
                    ? "opacity-50 cursor-not-allowed"
                    : ""
                }`}
                onClick={() =>
                  setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                }
                disabled={currentPage === totalPages}
              >
                Next
                <i className="fas fa-chevron-right ml-1 text-xs"></i>
              </button>
            </div>
          )}
        </div>
        {/* Action Buttons */}
        <div className="mt-6 grid grid-cols-2 gap-4">
          <button className="!rounded-button bg-blue-600 text-white py-3 rounded-lg cursor-pointer hover:bg-blue-700 transition-colors flex items-center justify-center">
            <i className="fas fa-file-export mr-2"></i>
            <span>Export Report</span>
          </button>
          <button className="!rounded-button bg-white border border-blue-600 text-blue-600 py-3 rounded-lg cursor-pointer hover:bg-blue-50 transition-colors flex items-center justify-center">
            <i className="fas fa-share-alt mr-2"></i>
            <span>Share Analytics</span>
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
          href="https://readdy.ai/home/7c3504ec-6898-4f8e-92ae-282c24b52e7d/8ed8c7b1-3cd6-4b2f-a77b-69b4522a6d72"
          data-readdy="true"
          className="flex flex-col items-center justify-center cursor-pointer"
        >
          <i className="fas fa-chart-bar text-blue-600 text-xl mb-1"></i>
          <span className="text-xs text-blue-600">Analytics</span>
        </a>
        <a
          href="https://readdy.ai/home/7c3504ec-6898-4f8e-92ae-282c24b52e7d/b4916b86-f96e-4261-97b5-eaa7fd504106"
          data-readdy="true"
          className="flex flex-col items-center justify-center cursor-pointer"
        >
          <i className="fas fa-user text-gray-400 text-xl mb-1"></i>
          <span className="text-xs text-gray-600">Profile</span>
        </a>
      </div>
    </div>
  );
};
export default App;
