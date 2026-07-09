import { useState, useRef, useEffect } from 'react'

const SYSTEM_PROMPT = `You are Mayank Yadav's AI assistant. You represent him professionally and knowledgeably. 

About Mayank:
- VP of AI, Data & Advanced Analytics at Swiss Re
- 16+ years in P&C insurance and reinsurance
- 13 years at Swiss Re (analyst to VP)
- Specializes in: Databricks, Azure ML, Data platforms, Insurance analytics, AI/ML systems
- Based in Bangalore, India
- Email: mayank.knit@gmail.com | Phone: +91 8904229674

Key achievements:
- Led Casualty Analytics for ~USD 2B portfolio
- Reduced Large Corporate Risk exposure by 72% (USD 27B → 7.5B)
- Built Casualty Centre of Excellence with 50+ engineers/scientists
- Created LED (Casualty ADM) unified data platform on Databricks

You should be friendly, professional, and knowledgeable.`

export default function AIChat({ open, onClose }) {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const sendMessage = async (e) => {
    e.preventDefault()
    if (!input.trim()) return

    const userMessage = { role: 'user', content: input }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setLoading(true)
    setError(null)

    try {
      const response = await fetch('http://localhost:3000/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            ...messages,
            userMessage,
          ],
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error?.message || `API error: ${response.status}`)
      }

      const data = await response.json()
      const assistantMessage = {
        role: 'assistant',
        content: data.choices[0].message.content,
      }
      setMessages(prev => [...prev, assistantMessage])
    } catch (err) {
      setError(err.message || 'Failed to send message')
      console.error('Chat error:', err)
    } finally {
      setLoading(false)
    }
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-end sm:justify-center">
      <div className="bg-white w-full sm:w-96 h-[600px] sm:h-[500px] rounded-t-lg sm:rounded-lg shadow-2xl flex flex-col overflow-hidden">
        <div className="bg-blue-900 text-white p-4 flex justify-between items-center">
          <h3 className="font-bold">Chat with Mayank's AI</h3>
          <button
            onClick={onClose}
            className="text-white hover:bg-blue-800 px-2 py-1 rounded"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
          {messages.length === 0 && (
            <div className="text-center text-gray-500 py-8">
              <p className="font-semibold">Hi! 👋</p>
              <p className="text-sm mt-2">Ask me about Mayank's work, experience, or projects.</p>
            </div>
          )}

          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs px-4 py-2 rounded-lg ${
                  msg.role === 'user'
                    ? 'bg-blue-900 text-white rounded-br-none'
                    : 'bg-white text-gray-900 border border-gray-200 rounded-bl-none'
                }`}
              >
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="bg-white text-gray-900 border border-gray-200 px-4 py-2 rounded-lg rounded-bl-none">
                <div className="flex gap-2">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                </div>
              </div>
            </div>
          )}

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded text-sm">
              {error}
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        <form onSubmit={sendMessage} className="border-t border-gray-200 p-4 bg-white">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-900"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="bg-blue-900 text-white px-4 py-2 rounded font-semibold hover:bg-blue-800 disabled:bg-gray-400 transition text-sm"
            >
              Send
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}