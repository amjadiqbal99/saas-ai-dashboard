"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const data = [
  { priority: "Low", count: 8 },
  { priority: "Medium", count: 15 },
  { priority: "High", count: 9 },
  { priority: "Urgent", count: 2 },
]

const chartConfig = {
  count: {
    label: "Tasks",
    color: "hsl(var(--chart-1))",
  },
}

export function TaskPriorityChart() {
  return (
    <Card className="border-zinc-800 bg-zinc-950">
      <CardHeader>
        <CardTitle className="text-white">Tasks by Priority</CardTitle>
        <CardDescription className="text-zinc-400">Distribution of tasks across priority levels</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
            <XAxis dataKey="priority" stroke="#71717a" />
            <YAxis stroke="#71717a" />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="count" fill="#6366f1" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
