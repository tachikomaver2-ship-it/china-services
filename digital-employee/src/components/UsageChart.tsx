import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { usageStats, usageTrend } from '../data/agent'
import './Panel.css'

export function UsageChart() {
  return (
    <section className="panel panel--usage">
      <div className="panel__head">
        <h2>近 7 天调用趋势</h2>
      </div>
      <div className="usage-chart">
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={usageTrend} barSize={22}>
            <CartesianGrid vertical={false} stroke="#f0f0f0" />
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#8c8c8c', fontSize: 12 }}
            />
            <YAxis hide />
            <Tooltip
              cursor={{ fill: 'rgba(22,119,255,0.06)' }}
              contentStyle={{
                borderRadius: 8,
                border: '1px solid #e8e8e8',
                boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
                fontSize: 12,
              }}
              formatter={(value) => [`${value ?? 0} 次`, '调用']}
            />
            <Bar dataKey="calls" fill="#1677ff" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="usage-stats">
        <div>
          <strong>{usageStats.sessions}</strong>
          <span>近7日会话</span>
        </div>
        <div>
          <strong>{usageStats.messages}</strong>
          <span>近7日消息</span>
        </div>
        <div>
          <strong>{usageStats.avgPerUser}</strong>
          <span>人均消息</span>
        </div>
      </div>
    </section>
  )
}
