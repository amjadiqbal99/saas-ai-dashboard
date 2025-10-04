import { Card, CardContent } from "@/components/ui/card"
import { ArrowDown, ArrowUp, Minus } from "lucide-react"

interface MetricCardProps {
  title: string
  value: string | number
  change: number
  suffix?: string
}

export function MetricCard({ title, value, change, suffix = "%" }: MetricCardProps) {
  const isPositive = change > 0
  const isNeutral = change === 0

  return (
    <Card className="border-zinc-800 bg-zinc-950">
      <CardContent className="p-6">
        <div className="space-y-2">
          <p className="text-sm font-medium text-zinc-400">{title}</p>
          <div className="flex items-baseline gap-2">
            <p className="text-3xl font-bold text-white">{value}</p>
            {suffix && <span className="text-sm text-zinc-500">{suffix}</span>}
          </div>
          <div className="flex items-center gap-1">
            {isNeutral ? (
              <Minus className="h-4 w-4 text-zinc-500" />
            ) : isPositive ? (
              <ArrowUp className="h-4 w-4 text-green-500" />
            ) : (
              <ArrowDown className="h-4 w-4 text-red-500" />
            )}
            <span className={`text-sm ${isNeutral ? "text-zinc-500" : isPositive ? "text-green-500" : "text-red-500"}`}>
              {Math.abs(change)}% from last month
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
