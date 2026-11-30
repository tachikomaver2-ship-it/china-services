import { useState } from 'react'
import { Send } from 'lucide-react'
import { agent } from '../data/agent'
import './Chat.css'

type Msg = { id: number; role: 'user' | 'agent'; text: string }

const seed: Msg[] = [
  {
    id: 1,
    role: 'agent',
    text: `你好，我是${agent.name}，负责「${agent.mission}」。可以直接告诉我你的业务背景，或让我去查知识库 / 创建 AONE 需求。`,
  },
]

export function Chat() {
  const [messages, setMessages] = useState<Msg[]>(seed)
  const [input, setInput] = useState('')

  function send() {
    const text = input.trim()
    if (!text) return
    const userMsg: Msg = { id: Date.now(), role: 'user', text }
    const reply: Msg = {
      id: Date.now() + 1,
      role: 'agent',
      text: `已收到：「${text}」。我会结合知识库与已安装能力给出产品方案草案（演示回复）。`,
    }
    setMessages((prev) => [...prev, userMsg, reply])
    setInput('')
  }

  return (
    <div className="chat">
      <div className="chat__head">
        <div className="chat__avatar">万</div>
        <div>
          <h1>{agent.name}</h1>
          <p>
            {agent.role} · {agent.id} · 在线
          </p>
        </div>
      </div>
      <div className="chat__thread">
        {messages.map((m) => (
          <div key={m.id} className={`bubble bubble--${m.role}`}>
            {m.text}
          </div>
        ))}
      </div>
      <div className="chat__composer">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && send()}
          placeholder="输入消息，例如：帮我梳理跨境履约需求"
        />
        <button type="button" className="btn btn--primary" onClick={send}>
          <Send size={15} />
          发送
        </button>
      </div>
    </div>
  )
}
