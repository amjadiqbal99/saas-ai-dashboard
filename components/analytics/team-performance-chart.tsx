"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Bar, BarChart, CartesianGrid, Legend, XAxis, YAxis } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const data = [
  { week: "Week 1", completed: 12, inProgress: 8 },
  { week: "Week 2", completed: 15, inProgress: 10 },
  { week: "Week 3", completed: 18, inProgress: 7 },
  { week: "Week 4", completed: 22, inProgress: 9 },
]

const chartConfig = {
  completed: {
    label: "Completed",
    color: "#22c55e",
  },
  inProgress: {
    label: "In Progress",
    color: "#f59e0b",
  },
}

export function TeamPerformanceChart() {
  return (
    <Card className="border-zinc-800 bg-zinc-950">
      <CardHeader>
        <CardTitle className="text-white">Team Performance</CardTitle>
        <CardDescription className="text-zinc-400">Weekly task completion and progress</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
            <XAxis dataKey="week" stroke="#71717a" />
            <YAxis stroke="#71717a" />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Legend />
            <Bar dataKey="completed" fill="#22c55e" radius={[8, 8, 0, 0]} />
            <Bar dataKey="inProgress" fill="#f59e0b" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
