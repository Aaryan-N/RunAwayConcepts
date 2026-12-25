import { EvilAreaChart } from '@/components/evilcharts/charts/recharts-area-chart'
import type { ChartConfig } from '@/components/evilcharts/ui/recharts-chart'

// A joke, not data.
const data = [
  { when: 'Idea', good: 90, wild: 4 },
  { when: 'Day 1', good: 84, wild: 9 },
  { when: 'Week 1', good: 66, wild: 24 },
  { when: 'Month 1', good: 52, wild: 58 },
  { when: 'Now', good: 47, wild: 100 },
]

const config = {
  good: { label: 'Good idea', colors: { light: ['#0f0d0c'], dark: ['#0f0d0c'] } },
  wild: { label: 'Out of hand', colors: { light: ['#ffffff'], dark: ['#ffffff'] } },
} satisfies ChartConfig

export default function IdeaChart() {
  return (
    <EvilAreaChart data={data} config={config} xDataKey="when" className="chart" curveType="monotone">
      <EvilAreaChart.XAxis dataKey="when" padding={{ left: 36, right: 24 }} interval={0} />
      <EvilAreaChart.Area dataKey="good" variant="gradient" strokeVariant="solid" strokeWidth={4} />
      <EvilAreaChart.Area dataKey="wild" variant="gradient" strokeVariant="solid" strokeWidth={6} />
    </EvilAreaChart>
  )
}
