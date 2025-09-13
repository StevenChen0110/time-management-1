"use client"

import { useState } from "react"
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
} from "recharts"

// 模擬數據
const timeDistributionData = [
  { name: "工作", value: 8, color: "#2563eb" },
  { name: "學習", value: 3, color: "#059669" },
  { name: "健康", value: 2, color: "#dc2626" },
  { name: "娛樂", value: 4, color: "#7c3aed" },
  { name: "社交", value: 3, color: "#ea580c" },
]

const weeklyTrendData = [
  { day: "週一", 工作: 8, 學習: 2, 健康: 1, 娛樂: 3, 社交: 2 },
  { day: "週二", 工作: 7, 學習: 3, 健康: 2, 娛樂: 4, 社交: 1 },
  { day: "週三", 工作: 9, 學習: 2, 健康: 1, 娛樂: 2, 社交: 3 },
  { day: "週四", 工作: 8, 學習: 4, 健康: 2, 娛樂: 3, 社交: 2 },
  { day: "週五", 工作: 6, 學習: 2, 健康: 3, 娛樂: 5, 社交: 4 },
  { day: "週六", 工作: 2, 學習: 1, 健康: 4, 娛樂: 6, 社交: 5 },
  { day: "週日", 工作: 1, 學習: 3, 健康: 3, 娛樂: 7, 社交: 4 },
]

const roiData = [
  { category: "工作", roi: 4.2, color: "#2563eb" },
  { category: "學習", roi: 4.8, color: "#059669" },
  { category: "健康", roi: 4.5, color: "#dc2626" },
  { category: "娛樂", roi: 3.2, color: "#7c3aed" },
  { category: "社交", roi: 3.8, color: "#ea580c" },
]

interface TimeRecord {
  id: number
  activity: string
  category: string
  hours: number
  score: number
  date: string
}

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("dashboard")
  const [records, setRecords] = useState<TimeRecord[]>([
    { id: 1, activity: "專案開發", category: "工作", hours: 4, score: 4, date: "2024-01-15" },
    { id: 2, activity: "閱讀技術書籍", category: "學習", hours: 2, score: 5, date: "2024-01-15" },
    { id: 3, activity: "健身運動", category: "健康", hours: 1, score: 4, date: "2024-01-15" },
  ])

  const [newRecord, setNewRecord] = useState({
    activity: "",
    category: "",
    hours: "",
    score: "",
  })

  const remainingHours = 24 - timeDistributionData.reduce((sum, item) => sum + item.value, 0)

  const handleAddRecord = () => {
    if (newRecord.activity && newRecord.category && newRecord.hours && newRecord.score) {
      const record: TimeRecord = {
        id: Date.now(),
        activity: newRecord.activity,
        category: newRecord.category,
        hours: Number.parseFloat(newRecord.hours),
        score: Number.parseInt(newRecord.score),
        date: new Date().toISOString().split("T")[0],
      }
      setRecords([record, ...records])
      setNewRecord({ activity: "", category: "", hours: "", score: "" })
    }
  }

  const getCategoryColor = (category: string) => {
    const colorMap: { [key: string]: string } = {
      工作: "bg-blue-500",
      學習: "bg-green-600",
      健康: "bg-red-600",
      娛樂: "bg-purple-600",
      社交: "bg-orange-600",
    }
    return colorMap[category] || "bg-gray-500"
  }

  // 圖標組件
  const ClockIcon = () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10"></circle>
      <polyline points="12,6 12,12 16,14"></polyline>
    </svg>
  )

  const TrendingUpIcon = () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <polyline points="23,6 13.5,15.5 8.5,10.5 1,18"></polyline>
      <polyline points="17,6 23,6 23,12"></polyline>
    </svg>
  )

  const TargetIcon = () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10"></circle>
      <circle cx="12" cy="12" r="6"></circle>
      <circle cx="12" cy="12" r="2"></circle>
    </svg>
  )

  const PlusIcon = () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <line x1="12" y1="5" x2="12" y2="19"></line>
      <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
  )

  const BarChart3Icon = () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <line x1="12" y1="20" x2="12" y2="10"></line>
      <line x1="18" y1="20" x2="18" y2="4"></line>
      <line x1="6" y1="20" x2="6" y2="16"></line>
    </svg>
  )

  return (
    <div className="min-h-screen bg-white p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">時間理財</h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">像管理金錢一樣管理時間，追蹤每一分鐘的投資回報</p>
        </div>

        {/* Tab Navigation */}
        <div className="mb-8">
          <div className="bg-gray-50 p-1 rounded-lg max-w-md mx-auto border border-gray-200">
            <div className="grid grid-cols-3 gap-1">
              <button
                onClick={() => setActiveTab("dashboard")}
                className={`flex items-center justify-center gap-2 px-4 py-2 rounded-md font-medium transition-all duration-200 ${
                  activeTab === "dashboard"
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                }`}
              >
                <BarChart3Icon />
                儀表板
              </button>
              <button
                onClick={() => setActiveTab("record")}
                className={`flex items-center justify-center gap-2 px-4 py-2 rounded-md font-medium transition-all duration-200 ${
                  activeTab === "record"
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                }`}
              >
                <PlusIcon />
                記錄
              </button>
              <button
                onClick={() => setActiveTab("reports")}
                className={`flex items-center justify-center gap-2 px-4 py-2 rounded-md font-medium transition-all duration-200 ${
                  activeTab === "reports"
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                }`}
              >
                <TrendingUpIcon />
                報表
              </button>
            </div>
          </div>
        </div>

        {/* Tab Content */}
        <div className="space-y-6">
          {/* Dashboard Tab */}
          {activeTab === "dashboard" && (
            <div className="space-y-6">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-medium text-gray-700">今日剩餘時間</h3>
                    <div className="p-2 bg-blue-100 rounded-full">
                      <ClockIcon />
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-gray-900">{remainingHours}小時</div>
                  <p className="text-xs text-gray-500 mt-1">還有時間可以投資</p>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-medium text-gray-700">今日總投資</h3>
                    <div className="p-2 bg-green-100 rounded-full">
                      <TargetIcon />
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-gray-900">20小時</div>
                  <p className="text-xs text-gray-500 mt-1">已分配時間</p>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-medium text-gray-700">平均回報分數</h3>
                    <div className="p-2 bg-purple-100 rounded-full">
                      <TrendingUpIcon />
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-gray-900">4.2</div>
                  <p className="text-xs text-gray-500 mt-1">滿分 5 分</p>
                </div>
              </div>

              {/* Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Pie Chart */}
                <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">今日時間分佈</h3>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={timeDistributionData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={120}
                          paddingAngle={3}
                          dataKey="value"
                        >
                          {timeDistributionData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(value) => [`${value}小時`, "時間"]} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex flex-wrap gap-3 mt-4 justify-center">
                    {timeDistributionData.map((item, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                        <span className="text-sm text-gray-500">{item.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Line Chart */}
                <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">一週時間趨勢</h3>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={weeklyTrendData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis
                          dataKey="day"
                          stroke="#6b7280"
                          fontSize={12}
                          tickLine={{ stroke: "#d1d5db" }}
                          axisLine={{ stroke: "#d1d5db" }}
                        />
                        <YAxis
                          stroke="#6b7280"
                          fontSize={12}
                          tickLine={{ stroke: "#d1d5db" }}
                          axisLine={{ stroke: "#d1d5db" }}
                        />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "white",
                            border: "1px solid #e5e7eb",
                            borderRadius: "8px",
                            boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                          }}
                        />
                        <Line type="monotone" dataKey="工作" stroke="#2563eb" strokeWidth={2} dot={{ r: 4 }} />
                        <Line type="monotone" dataKey="學習" stroke="#059669" strokeWidth={2} dot={{ r: 4 }} />
                        <Line type="monotone" dataKey="健康" stroke="#dc2626" strokeWidth={2} dot={{ r: 4 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Record Tab */}
          {activeTab === "record" && (
            <div className="space-y-6">
              {/* Add Record Form */}
              <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">新增時間記錄</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">活動名稱</label>
                    <input
                      type="text"
                      placeholder="例：專案開發"
                      value={newRecord.activity}
                      onChange={(e) => setNewRecord({ ...newRecord, activity: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">分類</label>
                    <select
                      value={newRecord.category}
                      onChange={(e) => setNewRecord({ ...newRecord, category: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">選擇分類</option>
                      <option value="工作">工作</option>
                      <option value="學習">學習</option>
                      <option value="健康">健康</option>
                      <option value="娛樂">娛樂</option>
                      <option value="社交">社交</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">花費時間（小時）</label>
                    <input
                      type="number"
                      step="0.5"
                      placeholder="2.5"
                      value={newRecord.hours}
                      onChange={(e) => setNewRecord({ ...newRecord, hours: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">回報分數（1-5）</label>
                    <select
                      value={newRecord.score}
                      onChange={(e) => setNewRecord({ ...newRecord, score: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">評分</option>
                      <option value="1">1 - 很低</option>
                      <option value="2">2 - 低</option>
                      <option value="3">3 - 中等</option>
                      <option value="4">4 - 高</option>
                      <option value="5">5 - 很高</option>
                    </select>
                  </div>
                </div>

                <button
                  onClick={handleAddRecord}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <PlusIcon />
                  新增記錄
                </button>
              </div>

              {/* Records List */}
              <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">時間記錄清單</h3>
                <div className="space-y-3">
                  {records.map((record) => (
                    <div
                      key={record.id}
                      className="flex items-center justify-between p-4 border border-gray-200 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <span
                          className={`px-3 py-1 text-xs font-medium text-white rounded-full ${getCategoryColor(record.category)}`}
                        >
                          {record.category}
                        </span>
                        <div>
                          <h4 className="font-medium text-gray-900">{record.activity}</h4>
                          <p className="text-sm text-gray-500">{record.date}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-6 text-sm">
                        <div className="text-center">
                          <div className="font-medium text-gray-900">{record.hours}h</div>
                          <div className="text-gray-500">時間</div>
                        </div>
                        <div className="text-center">
                          <div className="font-medium text-blue-600">{record.score}/5</div>
                          <div className="text-gray-500">回報</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Reports Tab */}
          {activeTab === "reports" && (
            <div className="space-y-6">
              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                  <h3 className="text-sm font-medium text-gray-700 mb-2">最高效分類</h3>
                  <div className="text-2xl font-bold text-gray-900">學習</div>
                  <p className="text-xs text-gray-500">ROI: 4.8/5</p>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                  <h3 className="text-sm font-medium text-gray-700 mb-2">總投資時間</h3>
                  <div className="text-2xl font-bold text-gray-900">140小時</div>
                  <p className="text-xs text-gray-500">本週累計</p>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                  <h3 className="text-sm font-medium text-gray-700 mb-2">平均效率</h3>
                  <div className="text-2xl font-bold text-gray-900">85%</div>
                  <p className="text-xs text-gray-500">時間利用率</p>
                </div>
              </div>

              {/* ROI Chart */}
              <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">各分類投資回報率 (ROI)</h3>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={roiData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis
                        dataKey="category"
                        stroke="#6b7280"
                        fontSize={12}
                        tickLine={{ stroke: "#d1d5db" }}
                        axisLine={{ stroke: "#d1d5db" }}
                      />
                      <YAxis
                        stroke="#6b7280"
                        fontSize={12}
                        tickLine={{ stroke: "#d1d5db" }}
                        axisLine={{ stroke: "#d1d5db" }}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "white",
                          border: "1px solid #e5e7eb",
                          borderRadius: "8px",
                          boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                        }}
                      />
                      <Bar dataKey="roi" fill="#2563eb" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
