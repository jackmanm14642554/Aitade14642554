import { useEffect, useRef, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { MessageCircle, Send, Square } from 'lucide-react'
import { Streamdown } from 'streamdown'

import { useAIChat } from '@/lib/ai-hook'
import type { ChatMessages } from '@/lib/ai-hook'

function Messages({ messages }: { messages: ChatMessages }) {
  const messagesContainerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop =
        messagesContainerRef.current.scrollHeight
    }
  }, [messages])

  if (!messages.length) {
    return null
  }

  return (
    <div ref={messagesContainerRef} className="flex-1 overflow-y-auto min-h-0">
      <div className="max-w-3xl mx-auto w-full px-4">
        {messages.map((message) => (
          <div key={message.id} className="py-4">
            <div
              className={`flex items-start gap-3 max-w-3xl mx-auto w-full ${
                message.role === 'user' ? 'flex-row-reverse' : ''
              }`}
            >
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0 ${
                  message.role === 'assistant'
                    ? 'bg-teal-100 text-teal-900'
                    : 'bg-stone-900 text-white'
                }`}
              >
                {message.role === 'assistant' ? 'F' : 'Y'}
              </div>
              <div
                className={`min-w-0 max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-6 shadow-sm ${
                  message.role === 'assistant'
                    ? 'bg-white border border-stone-200 text-stone-900'
                    : 'bg-stone-900 text-white'
                }`}
              >
                {message.parts.map((part, index) => {
                  if (part.type === 'text' && part.content) {
                    return (
                      <div
                        className="min-w-0 prose max-w-none prose-sm prose-p:my-0 prose-pre:my-2"
                        key={index}
                      >
                        <Streamdown>{part.content}</Streamdown>
                      </div>
                    )
                  }
                  return null
                })}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function Home() {
  const [input, setInput] = useState('')
  const { messages, sendMessage, isLoading, stop } = useAIChat()

  return (
    <div className="relative flex min-h-screen bg-stone-50 text-stone-950">
      <div className="flex-1 flex flex-col min-h-0">
        <header className="border-b border-stone-200 bg-white/90 backdrop-blur">
          <div className="max-w-3xl mx-auto px-4 py-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-teal-100 text-teal-900 flex items-center justify-center">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg font-semibold">Chat With My Friend</h1>
              <p className="text-sm text-stone-500">
                A friendly AI conversation whenever you want to talk.
              </p>
            </div>
          </div>
        </header>
        {messages.length === 0 && (
          <div className="flex-1 flex items-center justify-center px-4">
            <div className="text-center max-w-3xl mx-auto w-full">
              <h2 className="text-4xl font-bold mb-4">
                What's on your mind?
              </h2>
              <p className="mb-6 text-stone-600">
                Start a casual conversation, vent, ask for advice, or just say
                hi.
              </p>
            </div>
          </div>
        )}
        <Messages messages={messages} />

        <div className="sticky bottom-0 left-0 right-0 border-t border-stone-200 bg-white/95 backdrop-blur z-10">
          <div className="max-w-3xl mx-auto w-full px-4 py-3">
            {isLoading && (
              <div className="flex items-center justify-center mb-3">
                <button
                  onClick={stop}
                  className="px-4 py-2 border border-stone-300 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-stone-50"
                >
                  <Square className="w-4 h-4 fill-current" />
                  Stop
                </button>
              </div>
            )}
            <form
              onSubmit={(e) => {
                e.preventDefault()
                if (input.trim()) {
                  sendMessage(input)
                  setInput('')
                }
              }}
            >
              <div className="relative max-w-xl mx-auto flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Message your friend..."
                  className="w-full rounded-lg border border-stone-300 bg-white px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  aria-label="Send message"
                  className="p-3 border border-stone-900 bg-stone-900 text-white rounded-lg disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export const Route = createFileRoute('/')({
  component: Home,
})
