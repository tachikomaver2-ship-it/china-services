import { AgentHeader } from '../components/AgentHeader'
import { ModuleGrid } from '../components/ModuleGrid'
import { SkillsPanel } from '../components/SkillsPanel'
import { AutomationsPanel } from '../components/AutomationsPanel'
import { UsageChart } from '../components/UsageChart'
import './Overview.css'

export function Overview() {
  return (
    <div className="overview">
      <AgentHeader />
      <ModuleGrid />
      <div className="overview__bottom">
        <div className="overview__left">
          <SkillsPanel />
          <AutomationsPanel />
        </div>
        <UsageChart />
      </div>
    </div>
  )
}
