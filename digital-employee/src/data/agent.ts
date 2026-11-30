export type NavItem = {
  id: string
  label: string
  path: string
  badge?: string
}

export type ModuleCard = {
  id: string
  tag: string
  title: string
  description: string
  path: string
  status?: { label: string; tone: 'success' | 'info' | 'warning' | 'neutral' }
  meta?: string
  action?: string
}

export type Skill = {
  id: string
  name: string
  source: string
  description: string
  tags: string[]
}

export type Automation = {
  id: string
  name: string
  schedule: string
  status: 'running' | 'paused'
  icon: 'clock' | 'zap'
}

export type UsagePoint = {
  day: string
  calls: number
}

export const topNav = [
  { id: 'mine', label: '我的数字员工', path: '/' },
  { id: 'org', label: '组织管理', path: '/org' },
  { id: 'templates', label: '模板广场', path: '/templates' },
]

export const configNav: NavItem[] = [
  { id: 'overview', label: '概览', path: '/' },
  { id: 'runtime', label: '主程序', path: '/runtime' },
  { id: 'sandbox', label: '运行环境', path: '/sandbox' },
  { id: 'prompt', label: '角色与指令', path: '/prompt' },
  { id: 'skills', label: '能力配置', path: '/skills' },
  { id: 'knowledge', label: '知识与记忆', path: '/knowledge' },
  { id: 'schedule', label: '定时任务', path: '/schedule' },
  { id: 'events', label: '事件订阅', path: '/events' },
  { id: 'proactive', label: '主动消息', path: '/proactive' },
  { id: 'workflow', label: '动态工作流', path: '/workflow', badge: 'NEW' },
]

export const governNav: NavItem[] = [
  { id: 'identity', label: '身份授权', path: '/identity' },
  { id: 'permission', label: '权限管理', path: '/permission' },
  { id: 'channel', label: '渠道分发', path: '/channel' },
  { id: 'credits', label: '用量与计费', path: '/credits' },
  { id: 'insights', label: '运营洞察', path: '/insights' },
]

export const advancedNav: NavItem[] = [
  { id: 'template-learn', label: '模版学习', path: '/templates' },
  { id: 'experimental', label: '实验特性', path: '/experimental' },
  { id: 'open-service', label: '开放服务', path: '/open-service' },
]

export const agent = {
  name: '万来单',
  id: 'AI274',
  applicant: '京果',
  role: '产品经理',
  mission: '分析业务需求，产出产品方案',
  managers: [
    { name: '京果', color: '#1677ff' },
    { name: '阿梨', color: '#13c2c2' },
    { name: '小川', color: '#722ed1' },
    { name: '林夏', color: '#eb2f96' },
    { name: '周舟', color: '#fa8c16' },
  ],
  credits: 9017,
  creditStatus: '额度充足',
  channels: ['自定义渠道', 'Web 渠道'],
  knowledge: { sources: 2, integrations: 2 },
}

export const modules: ModuleCard[] = [
  {
    id: 'runtime',
    tag: 'RUNTIME',
    title: '主程序',
    description: '内置程序',
    path: '/runtime',
    status: { label: '内置程序', tone: 'info' },
  },
  {
    id: 'sandbox',
    tag: 'SANDBOX',
    title: '运行环境',
    description: '云沙箱 · 运行中',
    path: '/sandbox',
    status: { label: '运行中', tone: 'success' },
  },
  {
    id: 'prompt',
    tag: 'PROMPT',
    title: '角色与指令',
    description: '角色设定，自定义指令',
    path: '/prompt',
  },
  {
    id: 'knowledge',
    tag: 'KNOWLEDGE',
    title: '知识与记忆',
    description: '2 个数据源 · 2 个集成',
    path: '/knowledge',
  },
  {
    id: 'credits',
    tag: 'CREDITS & USAGE',
    title: '用量与计费',
    description: '平台模型 · 统一网关',
    path: '/credits',
    status: { label: '额度充足', tone: 'success' },
    meta: '剩余 9,017 credits',
  },
  {
    id: 'channel',
    tag: 'CHANNEL',
    title: '渠道',
    description: '自定义渠道 · Web 渠道',
    path: '/channel',
    meta: '2 个渠道已启用',
  },
  {
    id: 'template',
    tag: 'TEMPLATE',
    title: '模版 · 学习',
    description: '发现、复用与分享最佳实践',
    path: '/templates',
  },
]

export const skills: Skill[] = [
  {
    id: 'sutee-cli',
    name: 'sutee-cli',
    source: '技能市场',
    description:
      'Sutee 平台命令行工具，支持 Link 日志查询、API 管理与 SRE 工单处理。',
    tags: ['CLI', 'SRE'],
  },
  {
    id: 'dingding-flash-doc',
    name: 'dingding-flash-doc',
    source: '技能市场',
    description:
      '高速读写钉钉文档。该技能应优先于标准 MCP 工具调用。',
    tags: ['钉钉', '文档'],
  },
  {
    id: 'kbase-search',
    name: 'kbase-search',
    source: '技能市场',
    description:
      '通过 MCP 检索 1688 内部知识库（repo 21283）。用户询问内部资料时使用。',
    tags: ['MCP', 'RAG'],
  },
  {
    id: 'aone-requirement-create',
    name: 'aone-requirement-create',
    source: '技能市场',
    description:
      '创建跨境外域 AONE 需求。触发词：「创建 AONE 需求」「提交需求」。',
    tags: ['AONE', '需求'],
  },
]

export const automations: Automation[] = [
  {
    id: 'mail',
    name: '定时邮件读取',
    schedule: '每 30 分钟',
    status: 'running',
    icon: 'clock',
  },
  {
    id: 'wiki',
    name: 'AI274 · Wiki 编译',
    schedule: '每天 03:38',
    status: 'running',
    icon: 'zap',
  },
]

export const usageTrend: UsagePoint[] = [
  { day: '周一', calls: 120 },
  { day: '周二', calls: 145 },
  { day: '周三', calls: 132 },
  { day: '周四', calls: 480 },
  { day: '周五', calls: 520 },
  { day: '周六', calls: 390 },
  { day: '周日', calls: 310 },
]

export const usageStats = {
  sessions: 286,
  messages: 674,
  avgPerUser: 2.4,
}

export const pageMeta: Record<string, { title: string; desc: string }> = {
  '/runtime': { title: '主程序', desc: '管理数字员工的核心运行逻辑与内置程序版本。' },
  '/sandbox': { title: '运行环境', desc: '配置云端沙箱、资源限额与网络策略。' },
  '/prompt': { title: '角色与指令', desc: '定义人设、职责边界与自定义系统指令。' },
  '/skills': { title: '能力配置', desc: '从技能市场安装、启停与编排数字员工能力。' },
  '/knowledge': { title: '知识与记忆', desc: '接入数据源、知识库与长期记忆策略。' },
  '/schedule': { title: '定时任务', desc: '配置周期性任务与执行日历。' },
  '/events': { title: '事件订阅', desc: '订阅业务事件并触发自动化响应。' },
  '/proactive': { title: '主动消息', desc: '设定主动消息策略与触达节奏。' },
  '/workflow': { title: '动态工作流', desc: '编排多步骤自动化流程与条件分支。' },
  '/identity': { title: '身份授权', desc: '管理数字员工的身份凭证与外部授权。' },
  '/permission': { title: '权限管理', desc: '配置协管员、可见范围与操作权限。' },
  '/credits': { title: '用量与计费', desc: '查看 Credits 余额、消耗明细与网关路由。' },
  '/channel': { title: '渠道分发', desc: '管理 Web、自定义等对外接入渠道。' },
  '/insights': { title: '运营洞察', desc: '查看调用趋势、会话质量与运营指标。' },
  '/templates': { title: '模版学习', desc: '发现、复用与分享数字员工最佳实践。' },
  '/experimental': { title: '实验特性', desc: '开启尚未正式发布的实验能力。' },
  '/open-service': { title: '开放服务', desc: '开放 API 与第三方服务接入。' },
  '/org': { title: '组织管理', desc: '管理组织成员、部门与数字员工归属。' },
  '/chat': { title: '对话', desc: '与数字员工「万来单」实时对话。' },
}
