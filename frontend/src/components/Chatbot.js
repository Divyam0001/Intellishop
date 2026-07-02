import { useState, useRef, useEffect } from 'react';

const SUGGESTED_QUESTIONS = [
  '📱 Show me featured phones',
  '👗 Best women\'s dresses under ₹3000',
  '⌚ Do you have Casio watches?',
  '👟 Nike shoes available?',
  '🚚 What is your delivery policy?',
  '↩️ How do I return a product?',
];

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Hi! 👋 I\'m ShopBot, your IntelliShop assistant. I can help you find products, check prices, compare items and answer any shopping questions. What are you looking for today?',
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  // Auto scroll to bottom on new message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  // Focus input when chat opens
  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 300);
  }, [open]);

  const sendMessage = async (text) => {
    const msg = (text || input).trim();
    if (!msg || loading) return;

    setInput('');
    setShowSuggestions(false);

    // Add user message
    const newMessages = [...messages, { role: 'user', content: msg }];
    setMessages(newMessages);
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: msg,
          history: newMessages.slice(-10), // send last 10 messages as context
        }),
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.error || 'Failed to get response');

      setMessages(prev => [...prev, { role: 'assistant', content: data.reply }]);
    } catch (err) {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: '😔 Sorry, I\'m having trouble connecting right now. Please try again in a moment.',
      }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const clearChat = () => {
    setMessages([{
      role: 'assistant',
      content: 'Hi! 👋 I\'m ShopBot, your IntelliShop assistant. I can help you find products, check prices, compare items and answer any shopping questions. What are you looking for today?',
    }]);
    setShowSuggestions(true);
  };

  return (
    <>
      {/* ── Floating Button ─────────────────────────────────────────────────── */}
      <button
        onClick={() => setOpen(o => !o)}
        style={styles.fab}
        title="Chat with ShopBot"
      >
        {open ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        ) : (
          <>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
              <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
            </svg>
            {/* Notification dot */}
            <span style={styles.fabDot} />
          </>
        )}
      </button>

      {/* ── Chat Window ─────────────────────────────────────────────────────── */}
      <div style={{ ...styles.window, ...(open ? styles.windowOpen : styles.windowClosed) }}>

        {/* Header */}
        <div style={styles.header}>
          <div style={styles.headerLeft}>
            <div style={styles.botAvatar}>🤖</div>
            <div>
              <div style={styles.botName}>ShopBot</div>
              <div style={styles.botStatus}>
                <span style={styles.statusDot} />
                Powered by Gemini AI
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={clearChat} style={styles.headerBtn} title="Clear chat">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="1,4 1,10 7,10" />
                <path d="M3.51 15a9 9 0 102.13-9.36L1 10" />
              </svg>
            </button>
            <button onClick={() => setOpen(false)} style={styles.headerBtn} title="Close">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        {/* Messages */}
        <div style={styles.messages}>
          {messages.map((msg, i) => (
            <div key={i} style={{ ...styles.msgRow, justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start' }}>
              {msg.role === 'assistant' && (
                <div style={styles.msgAvatar}>🤖</div>
              )}
              <div style={msg.role === 'user' ? styles.userBubble : styles.botBubble}>
                {msg.content.split('\n').map((line, j) => (
                  <span key={j}>{line}{j < msg.content.split('\n').length - 1 && <br />}</span>
                ))}
              </div>
            </div>
          ))}

          {/* Typing indicator */}
          {loading && (
            <div style={{ ...styles.msgRow, justifyContent: 'flex-start' }}>
              <div style={styles.msgAvatar}>🤖</div>
              <div style={styles.botBubble}>
                <div style={styles.typing}>
                  <span style={{ ...styles.typingDot, animationDelay: '0ms' }} />
                  <span style={{ ...styles.typingDot, animationDelay: '150ms' }} />
                  <span style={{ ...styles.typingDot, animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}

          {/* Suggested questions */}
          {showSuggestions && messages.length === 1 && (
            <div style={styles.suggestions}>
              {SUGGESTED_QUESTIONS.map((q, i) => (
                <button key={i} style={styles.suggestionBtn} onClick={() => sendMessage(q)}>
                  {q}
                </button>
              ))}
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div style={styles.inputArea}>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about products, prices..."
            style={styles.input}
            disabled={loading}
          />
          <button
            onClick={() => sendMessage()}
            disabled={!input.trim() || loading}
            style={{
              ...styles.sendBtn,
              opacity: (!input.trim() || loading) ? 0.5 : 1,
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22,2 15,22 11,13 2,9" />
            </svg>
          </button>
        </div>

        <div style={styles.footer}>🔒 Powered by Google Gemini · IntelliShop</div>
      </div>

      {/* Typing animation keyframes */}
      <style>{`
        @keyframes typingBounce {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
          30% { transform: translateY(-6px); opacity: 1; }
        }
        @keyframes chatSlideUp {
          from { opacity: 0; transform: translateY(20px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .chatbot-window-open {
          animation: chatSlideUp 0.25s ease forwards;
        }
      `}</style>
    </>
  );
}

const styles = {
  // ── FAB Button ──
  fab: {
    position: 'fixed', bottom: 28, right: 28, zIndex: 9999,
    width: 58, height: 58, borderRadius: '50%',
    background: 'linear-gradient(135deg, #e94560, #c0392b)',
    border: 'none', cursor: 'pointer',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    boxShadow: '0 4px 20px rgba(233,69,96,0.5)',
    transition: 'all 0.3s ease',
  },
  fabDot: {
    position: 'absolute', top: 8, right: 8,
    width: 10, height: 10, borderRadius: '50%',
    background: '#22c55e', border: '2px solid white',
  },

  // ── Chat Window ──
  window: {
    position: 'fixed', bottom: 100, right: 28, zIndex: 9998,
    width: 360, height: 520,
    background: 'white', borderRadius: 20,
    boxShadow: '0 20px 60px rgba(0,0,0,0.2)',
    display: 'flex', flexDirection: 'column',
    overflow: 'hidden', transition: 'all 0.25s ease',
    fontFamily: "'DM Sans', sans-serif",
  },
  windowOpen: {
    opacity: 1, transform: 'translateY(0) scale(1)', pointerEvents: 'all',
  },
  windowClosed: {
    opacity: 0, transform: 'translateY(16px) scale(0.95)', pointerEvents: 'none',
  },

  // ── Header ──
  header: {
    background: '#1a1a2e',
    padding: '14px 16px',
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    flexShrink: 0,
  },
  headerLeft: { display: 'flex', alignItems: 'center', gap: 10 },
  botAvatar: {
    width: 36, height: 36, borderRadius: '50%',
    background: 'rgba(233,69,96,0.2)', border: '2px solid #e94560',
    display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
  },
  botName: { color: 'white', fontWeight: 700, fontSize: 14 },
  botStatus: { color: 'rgba(255,255,255,0.6)', fontSize: 11, display: 'flex', alignItems: 'center', gap: 4, marginTop: 1 },
  statusDot: { width: 6, height: 6, borderRadius: '50%', background: '#22c55e', display: 'inline-block' },
  headerBtn: {
    background: 'rgba(255,255,255,0.1)', border: 'none', cursor: 'pointer',
    color: 'rgba(255,255,255,0.7)', width: 28, height: 28, borderRadius: 8,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
  },

  // ── Messages ──
  messages: {
    flex: 1, overflowY: 'auto', padding: '16px 14px',
    display: 'flex', flexDirection: 'column', gap: 10,
    scrollbarWidth: 'thin',
  },
  msgRow: { display: 'flex', alignItems: 'flex-end', gap: 6 },
  msgAvatar: {
    width: 26, height: 26, borderRadius: '50%',
    background: '#f0f0f7', display: 'flex', alignItems: 'center',
    justifyContent: 'center', fontSize: 14, flexShrink: 0,
  },
  botBubble: {
    background: '#f4f4f8', color: '#1a1a2e',
    padding: '10px 13px', borderRadius: '16px 16px 16px 4px',
    fontSize: 13.5, lineHeight: 1.5, maxWidth: '80%',
  },
  userBubble: {
    background: 'linear-gradient(135deg, #e94560, #c0392b)',
    color: 'white', padding: '10px 13px',
    borderRadius: '16px 16px 4px 16px',
    fontSize: 13.5, lineHeight: 1.5, maxWidth: '80%',
  },

  // ── Typing ──
  typing: { display: 'flex', gap: 4, alignItems: 'center', padding: '2px 0' },
  typingDot: {
    width: 7, height: 7, borderRadius: '50%', background: '#999',
    display: 'inline-block',
    animation: 'typingBounce 1s ease infinite',
  },

  // ── Suggestions ──
  suggestions: { display: 'flex', flexDirection: 'column', gap: 6, marginTop: 4 },
  suggestionBtn: {
    background: 'white', border: '1px solid #e8e8f0',
    borderRadius: 10, padding: '8px 12px', fontSize: 12.5,
    color: '#444', cursor: 'pointer', textAlign: 'left',
    transition: 'all 0.15s ease', fontFamily: 'inherit',
  },

  // ── Input ──
  inputArea: {
    padding: '12px 14px', borderTop: '1px solid #f0f0f7',
    display: 'flex', gap: 8, flexShrink: 0,
    background: 'white',
  },
  input: {
    flex: 1, border: '1.5px solid #e8e8f0', borderRadius: 12,
    padding: '9px 13px', fontSize: 13.5, outline: 'none',
    fontFamily: 'inherit', color: '#1a1a2e',
    transition: 'border 0.2s',
  },
  sendBtn: {
    width: 40, height: 40, borderRadius: 12, flexShrink: 0,
    background: 'linear-gradient(135deg, #e94560, #c0392b)',
    border: 'none', cursor: 'pointer',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    transition: 'opacity 0.2s',
  },

  // ── Footer ──
  footer: {
    textAlign: 'center', fontSize: 10.5, color: '#bbb',
    padding: '6px 0 8px', background: 'white', flexShrink: 0,
  },
};
