import { useLocation } from 'react-router-dom'
import { pageMeta, skills, automations, agent } from '../data/agent'
import './SectionPage.css'

export function SectionPage() {
  const { pathname } = useLocation()
  const meta = pageMeta[pathname] ?? {
    title: '页面',
    desc: '该模块正在建设中。',
  }

  return (
    <div className="section-page">
      <div className="section-page__head">
        <h1>{meta.title}</h1>
        <p>{meta.desc}</p>
      </div>

      {pathname === '/skills' ? (
        <div className="section-page__cards">
          {skills.map((s) => (
            <article key={s.id} className="section-card">
              <header>
                <h3>{s.name}</h3>
                <span>{s.source}</span>
              </header>
              <p>{s.description}</p>
              <footer>
                {s.tags.map((t) => (
                  <em key={t}>{t}</em>
                ))}
                <button type="button" className="btn btn--ghost">
                  配置
                </button>
              </footer>
            </article>
          ))}
        </div>
      ) : null}

      {pathname === '/schedule' ? (
        <div className="section-page__cards">
          {automations.map((a) => (
            <article key={a.id} className="section-card">
              <header>
                <h3>{a.name}</h3>
                <span className="status status--success">运行中</span>
              </header>
              <p>调度节奏：{a.schedule}</p>
              <footer>
                <button type="button" className="btn btn--ghost">
                  编辑
                </button>
                <button type="button" className="btn btn--primary">
                  立即执行
                </button>
              </footer>
            </article>
          ))}
        </div>
      ) : null}

      {pathname === '/prompt' ? (
        <div className="section-card section-card--wide">
          <header>
            <h3>系统指令</h3>
            <span>已保存</span>
          </header>
          <pre className="prompt-box">{`你是「${agent.name}」，一名${agent.role}。
职责：${agent.mission}。

工作原则：
1. 先澄清业务目标与约束，再给出方案。
2. 优先使用已安装能力（钉钉文档、知识库、AONE）。
3. 输出结构化产品方案：背景 / 目标 / 方案 / 风险 / 里程碑。`}</pre>
          <footer>
            <button type="button" className="btn btn--ghost">
              重置
            </button>
            <button type="button" className="btn btn--primary">
              保存指令
            </button>
          </footer>
        </div>
      ) : null}

      {pathname === '/credits' ? (
        <div className="section-page__stats">
          <div className="stat-tile">
            <span>剩余 Credits</span>
            <strong>9,017</strong>
            <em className="status status--success">额度充足</em>
          </div>
          <div className="stat-tile">
            <span>近 7 日消耗</span>
            <strong>1,284</strong>
            <em>平台模型 · 统一网关</em>
          </div>
          <div className="stat-tile">
            <span>本月预算使用</span>
            <strong>42%</strong>
            <em>距预警阈值仍有余量</em>
          </div>
        </div>
      ) : null}

      {!['/skills', '/schedule', '/prompt', '/credits'].includes(pathname) ? (
        <div className="section-card section-card--wide section-card--empty">
          <header>
            <h3>{meta.title}</h3>
            <span>示例数据</span>
          </header>
          <p>
            这里展示「{agent.name}」在「{meta.title}」模块的配置入口。当前为演示数据，可继续扩展真实 API
            接入。
          </p>
          <footer>
            <button type="button" className="btn btn--primary">
              开始配置
            </button>
          </footer>
        </div>
      ) : null}
    </div>
  )
}
