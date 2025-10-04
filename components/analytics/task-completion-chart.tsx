"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const data = [
  { date: "Jan", completed: 12, created: 15 },
  { date: "Feb", completed: 18, created: 20 },
  { date: "Mar", completed: 25, created: 22 },
  { date: "Apr", completed: 30, created: 28 },
  { date: "May", completed: 35, created: 32 },
  { date: "Jun", completed: 42, created: 38 },
]

const chartConfig = {
  completed: {
    label: "Completed",
    color: "hsl(var(--chart-1))",
  },
  created: {
    label: "Created",
    color: "hsl(var(--chart-2))",
  },
}

export function TaskCompletionChart() {
  return (
    <Card className="border-zinc-800 bg-zinc-950">
      <CardHeader>
        <CardTitle className="text-white">Task Completion Trend</CardTitle>
        <CardDescription className="text-zinc-400">Tasks created vs completed over time</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
            <XAxis dataKey="date" stroke="#71717a" />
            <YAxis stroke="#71717a" />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Area type="monotone" dataKey="completed" stackId="1" stroke="#6366f1" fill="#6366f1" fillOpacity={0.6} />
            <Area type="monotone" dataKey="created" stackId="2" stroke="#22d3ee" fill="#22d3ee" fillOpacity={0.6} />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
