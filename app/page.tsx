"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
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
} from "recharts"
import { Clock, TrendingUp, Target, Plus, BarChart3 } from "lucide-react"

// 模擬數據
const timeDistributionData = [
  { name: "工作", value: 8, color: "hsl(var(--chart-1))" },
  { name: "學習", value: 3, color: "hsl(var(--chart-2))" },
  { name: "健康", value: 2, color: "hsl(var(--chart-3))" },
  { name: "娛樂", value: 4, color: "hsl(var(--chart-4))" },
  { name: "社交", value: 3, color: "hsl(var(--chart-5))" },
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
  { category: "工作", roi: 4.2 },
  { category: "學習", roi: 4.8 },
  { category: "健康", roi: 4.5 },
  { category: "娛樂", roi: 3.2 },
  { category: "社交", roi: 3.8 },
]

interface TimeRecord {
  id: number
  activity: string
  category: string
  hours: number
  score: number
  date: string
}

export default function TimeManagementApp() {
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
      工作: "bg-chart-1",
      學習: "bg-chart-2",
      健康: "bg-chart-3",
      娛樂: "bg-chart-4",
      社交: "bg-chart-5",
    }
    return colorMap[category] || "bg-gray-500"
  }

  const NotionTabButton = ({
    value,
    isActive,
    onClick,
    icon: Icon,
    children,
  }: {
    value: string
    isActive: boolean
    onClick: () => void
    icon: any
    children: React.ReactNode
  }) => {
    return (
      <button
        onClick={onClick}
        className={`
          flex items-center justify-center gap-2 px-4 py-2 rounded-md font-medium transition-all duration-200
          ${isActive ? "bg-blue-600 text-white shadow-sm" : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"}
        `}
      >
        <Icon className="w-4 h-4" />
        {children}
      </button>
    )
  }

  return (
    <div className="min-h-screen bg-white p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">時間理財</h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">像管理金錢一樣管理時間，追蹤每一分鐘的投資回報</p>
        </div>

        <div className="mb-8">
          <div className="bg-gray-50 p-1 rounded-lg max-w-md mx-auto border border-gray-200">
            <div className="grid grid-cols-3 gap-1">
              <NotionTabButton
                value="dashboard"
                isActive={activeTab === "dashboard"}
                onClick={() => setActiveTab("dashboard")}
                icon={BarChart3}
              >
                儀表板
              </NotionTabButton>
              <NotionTabButton
                value="record"
                isActive={activeTab === "record"}
                onClick={() => setActiveTab("record")}
                icon={Plus}
              >
                記錄
              </NotionTabButton>
              <NotionTabButton
                value="reports"
                isActive={activeTab === "reports"}
                onClick={() => setActiveTab("reports")}
                icon={TrendingUp}
              >
                報表
              </NotionTabButton>
            </div>
          </div>
        </div>

        {/* Tab Content */}
        <div className="space-y-6">
          {/* Dashboard Tab */}
          {activeTab === "dashboard" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="notion-card notion-hover">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-700">今日剩餘時間</CardTitle>
                    <div className="p-2 bg-blue-100 rounded-full">
                      <Clock className="h-4 w-4 text-blue-600" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-gray-900">{remainingHours}小時</div>
                    <p className="text-xs text-gray-500 mt-1">還有時間可以投資</p>
                  </CardContent>
                </Card>

                <Card className="notion-card notion-hover">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-700">今日總投資</CardTitle>
                    <div className="p-2 bg-green-100 rounded-full">
                      <Target className="h-4 w-4 text-green-600" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-gray-900">20小時</div>
                    <p className="text-xs text-gray-500 mt-1">已分配時間</p>
                  </CardContent>
                </Card>

                <Card className="notion-card notion-hover">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium text-gray-700">平均回報分數</CardTitle>
                    <div className="p-2 bg-purple-100 rounded-full">
                      <TrendingUp className="h-4 w-4 text-purple-600" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-gray-900">4.2</div>
                    <p className="text-xs text-gray-500 mt-1">滿分 5 分</p>
                  </CardContent>
                </Card>
              </div>

              {/* Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="notion-card notion-hover">
                  <CardHeader>
                    <CardTitle className="text-gray-900 flex items-center gap-2">今日時間分佈</CardTitle>
                  </CardHeader>
                  <CardContent>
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
                  </CardContent>
                </Card>

                <Card className="notion-card notion-hover">
                  <CardHeader>
                    <CardTitle className="text-gray-900 flex items-center gap-2">一週時間趨勢</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={weeklyTrendData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                          <XAxis
                            dataKey="day"
                            stroke="#6b7280"
                            fontSize={12}
                            fontFamily="Inter, system-ui, sans-serif"
                            tickLine={{ stroke: "#d1d5db" }}
                            axisLine={{ stroke: "#d1d5db" }}
                            tick={{ fill: "#6b7280", fontSize: 12 }}
                            height={40}
                          />
                          <YAxis
                            stroke="#6b7280"
                            fontSize={12}
                            fontFamily="Inter, system-ui, sans-serif"
                            tickLine={{ stroke: "#d1d5db" }}
                            axisLine={{ stroke: "#d1d5db" }}
                            tick={{ fill: "#6b7280", fontSize: 12 }}
                            width={40}
                            label={{
                              value: "小時",
                              angle: -90,
                              position: "insideLeft",
                              style: { textAnchor: "middle", fill: "#6b7280", fontSize: "12px" },
                            }}
                          />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: "white",
                              border: "1px solid #e5e7eb",
                              borderRadius: "8px",
                              boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                              fontSize: "12px",
                              fontFamily: "Inter, system-ui, sans-serif",
                            }}
                            labelStyle={{ color: "#374151", fontWeight: "500" }}
                          />
                          <Line type="monotone" dataKey="工作" stroke="#2563eb" strokeWidth={2} dot={{ r: 4 }} />
                          <Line type="monotone" dataKey="學習" stroke="#059669" strokeWidth={2} dot={{ r: 4 }} />
                          <Line type="monotone" dataKey="健康" stroke="#dc2626" strokeWidth={2} dot={{ r: 4 }} />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* Record Tab */}
          {activeTab === "record" && (
            <div className="space-y-6">
              <Card className="notion-card notion-hover">
                <CardHeader>
                  <CardTitle className="text-gray-900 flex items-center gap-2">新增時間記錄</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="activity">活動名稱</Label>
                      <Input
                        id="activity"
                        placeholder="例：專案開發"
                        value={newRecord.activity}
                        onChange={(e) => setNewRecord({ ...newRecord, activity: e.target.value })}
                        className="rounded-xl"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="category">分類</Label>
                      <Select
                        value={newRecord.category}
                        onValueChange={(value) => setNewRecord({ ...newRecord, category: value })}
                      >
                        <SelectTrigger className="rounded-xl">
                          <SelectValue placeholder="選擇分類" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="工作">工作</SelectItem>
                          <SelectItem value="學習">學習</SelectItem>
                          <SelectItem value="健康">健康</SelectItem>
                          <SelectItem value="娛樂">娛樂</SelectItem>
                          <SelectItem value="社交">社交</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="hours">花費時間（小時）</Label>
                      <Input
                        id="hours"
                        type="number"
                        step="0.5"
                        placeholder="2.5"
                        value={newRecord.hours}
                        onChange={(e) => setNewRecord({ ...newRecord, hours: e.target.value })}
                        className="rounded-xl"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="score">回報分數（1-5）</Label>
                      <Select
                        value={newRecord.score}
                        onValueChange={(value) => setNewRecord({ ...newRecord, score: value })}
                      >
                        <SelectTrigger className="rounded-xl">
                          <SelectValue placeholder="評分" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">1 - 很低</SelectItem>
                          <SelectItem value="2">2 - 低</SelectItem>
                          <SelectItem value="3">3 - 中等</SelectItem>
                          <SelectItem value="4">4 - 高</SelectItem>
                          <SelectItem value="5">5 - 很高</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <Button
                    onClick={handleAddRecord}
                    className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white rounded-md"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    新增記錄
                  </Button>
                </CardContent>
              </Card>

              <Card className="notion-card notion-hover">
                <CardHeader>
                  <CardTitle className="text-gray-900 flex items-center gap-2">時間記錄清單</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {records.map((record) => (
                      <div
                        key={record.id}
                        className="flex items-center justify-between p-4 border border-gray-200 rounded-lg bg-gray-50 notion-hover"
                      >
                        <div className="flex items-center gap-4">
                          <Badge className={`${getCategoryColor(record.category)} text-white rounded-full`}>
                            {record.category}
                          </Badge>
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
                            <div className="font-medium text-primary">{record.score}/5</div>
                            <div className="text-gray-500">回報</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Reports Tab */}
          {activeTab === "reports" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="notion-card notion-hover">
                  <CardHeader>
                    <CardTitle className="text-sm font-medium text-gray-700">最高效分類</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-gray-900">學習</div>
                    <p className="text-xs text-gray-500">ROI: 4.8/5</p>
                  </CardContent>
                </Card>

                <Card className="notion-card notion-hover">
                  <CardHeader>
                    <CardTitle className="text-sm font-medium text-gray-700">總投資時間</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-gray-900">140小時</div>
                    <p className="text-xs text-gray-500">本週累計</p>
                  </CardContent>
                </Card>

                <Card className="notion-card notion-hover">
                  <CardHeader>
                    <CardTitle className="text-sm font-medium text-gray-700">平均效率</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-gray-900">85%</div>
                    <p className="text-xs text-gray-500">時間利用率</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
