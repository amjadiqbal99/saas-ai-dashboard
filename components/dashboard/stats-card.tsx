import type { LucideIcon } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface StatsCardProps {
  title: string
  value: string | number
  change?: string
  changeType?: "positive" | "negative" | "neutral"
  icon: LucideIcon
}

export function StatsCard({ title, value, change, changeType = "neutral", icon: Icon }: StatsCardProps) {
  const changeColor = {
    positive: "text-green-500",
    negative: "text-red-500",
    neutral: "text-zinc-500",
  }[changeType]

  return (
    <Card className="border-zinc-800 bg-zinc-950">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-zinc-400">{title}</p>
            <p className="mt-2 text-3xl font-bold text-white">{value}</p>
            {change && <p className={`mt-2 text-sm ${changeColor}`}>{change}</p>}
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-indigo-600/10">
            <Icon className="h-6 w-6 text-indigo-500" />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
