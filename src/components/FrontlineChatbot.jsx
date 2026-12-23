import { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Paperclip, RotateCcw, MessageSquare, CheckCircle2 } from 'lucide-react';
import { ASSETS } from '../data/siteData';
import { sendChatMessage, sanitizeInput } from '../services/chatbotService';

const WELCOME_MSG =
  "Hi! Welcome to Frontline Coins USA. I'm here to help you create custom challenge coins, badges, and promotional products. What can I help you with today?";

const QUICK_ACTIONS = [
  'Explore Our Products',
  'Custom Coin Pricing',
  'Design My Coin',
  'Request a Quote',
  'Production & Shipping',
  'Talk to Our Team',
];

function nowTime() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export default function FrontlineChatbot() {
  const location = useLocation();
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [attachmentName, setAttachmentName] = useState('');

  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'bot',
      text: WELCOME_MSG,
      time: nowTime(),
      quickReplies: [],
      ctas: [],
    },
  ]);

  const [memory, setMemory] = useState({});
  const [leadMode, setLeadMode] = useState(false);
  const [showLeadSummary, setShowLeadSummary] = useState(false);
  const [leadConsent, setLeadConsent] = useState(false);
  const [leadSubmitted, setLeadSubmitted] = useState(false);

  const listEndRef = useRef(null);

  useEffect(() => {
    listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, showLeadSummary]);

  const handleOpen = () => {
    setIsOpen(true);
    setHasUnread(false);
  };

  const handleNewConversation = () => {
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        sender: 'bot',
        text: WELCOME_MSG,
        time: nowTime(),
        quickReplies: [],
        ctas: [],
      },
    ]);
    setMemory({});
    setLeadMode(false);
    setShowLeadSummary(false);
    setLeadConsent(false);
    setLeadSubmitted(false);
    setAttachmentName('');
  };

  const handleSend = async (overrideText) => {
    const raw = typeof overrideText === 'string' ? overrideText : input;
    const clean = sanitizeInput(raw);
    if (!clean || isTyping) return;

    const userMsg = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: attachmentName ? `${clean}\n[Attached: ${attachmentName}]` : clean,
      time: nowTime(),
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    if (typeof overrideText !== 'string') setInput('');
    setAttachmentName('');
    setIsTyping(true);

    const result = await sendChatMessage({
      message: clean,
      history: nextHistory,
      currentPath: location.pathname,
      memory,
      leadMode,
    });

    if (result.updatedMemory) setMemory(result.updatedMemory);
    if (typeof result.leadMode === 'boolean') setLeadMode(result.leadMode);
    if (result.showLeadSummary) {
      setShowLeadSummary(true);
      setLeadSubmitted(false);
    }

    setMessages((prev) => [
      ...prev,
      {
        id: `b-${Date.now()}`,
        sender: 'bot',
        text: result.reply,
        time: nowTime(),
        quickReplies: result.quickReplies || [],
        ctas: result.ctas || [],
      },
    ]);
    setIsTyping(false);
  };

  const handleAttachment = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAttachmentName(file.name);
    setMemory((prev) => ({
      ...prev,
      projectDescription: prev.projectDescription
        ? `${prev.projectDescription} (Attached: ${file.name})`
        : `Logo/sketch attached: ${file.name}`,
    }));
  };

  const handleLeadSubmit = (e) => {
    e.preventDefault();
    if (!leadConsent || leadSubmitted) return;
    setLeadSubmitted(true);
    setMessages((prev) => [
      ...prev,
      {
        id: `b-lead-${Date.now()}`,
        sender: 'bot',
        text: `Your quote summary for ${memory.quantity || ''} ${
          memory.productType || 'custom products'
        } is ready! Use the button below to email it directly to info@frontlinecoinsusa.com or customize your 3D design in our AI Coin Forge.`,
        time: nowTime(),
        ctas: [{ label: 'Open AI Coin Forge', to: '/get-a-quote' }],
      },
    ]);
  };

  const buildLeadMailto = () => {
    const subject = encodeURIComponent(
      `Quote Lead from Chat - ${memory.fullName || 'Customer'}`
    );
    const body = encodeURIComponent(
      `Full Name: ${memory.fullName || ''}\nEmail: ${memory.email || ''}\nPhone: ${
        memory.phone || ''
      }\nOrganization: ${memory.organization || ''}\nProduct: ${
        memory.productType || ''
      }\nQuantity: ${memory.quantity || ''}\nProject Details: ${
        memory.projectDescription || ''
      }\nExpected Delivery: ${memory.expectedDeliveryDate || 'Flexible'}`
    );
    return `mailto:info@frontlinecoinsusa.com?subject=${subject}&body=${body}`;
  };

  return (
    <>
      {/* Floating Chat Button */}
      {!isOpen && (
        <motion.button
          type="button"
          onClick={handleOpen}
          aria-label="Open Frontline Assistant Chat"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.96 }}
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#343916] text-white border-[3px] double border-[#ffcd01] shadow-2xl cursor-pointer"
        >
          <div className="relative">
            <img
              src={ASSETS.headerLogo}
              alt="Frontline Coins USA"
              className="w-8 h-8 object-contain"
            />
            {hasUnread && (
              <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[#ffcd01] border-2 border-[#343916] animate-pulse" />
            )}
          </div>
          <span className="hidden sm:inline font-oswald text-[15px] uppercase tracking-wide text-[#ffcd01]">
            Chat With Us
          </span>
          <MessageSquare className="w-4 h-4 sm:hidden text-[#ffcd01]" />
        </motion.button>
      )}

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            className="fixed bottom-4 right-3 sm:right-5 z-50 w-[calc(100vw-24px)] sm:w-[400px] h-[580px] max-h-[84vh] bg-white rounded-[10px] shadow-2xl border-2 border-[#343916] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-[#343916] text-white px-4 py-3 flex items-center justify-between border-b-[3px] border-[#ffcd01]">
              <div className="flex items-center gap-2.5">
                <img
                  src={ASSETS.headerLogo}
                  alt="Frontline Coins USA"
                  className="w-10 h-7 object-contain"
                />
                <div>
                  <h3 className="font-oswald text-[17px] text-[#ffcd01] leading-tight uppercase">
                    Frontline Assistant
                  </h3>
                  <div className="flex items-center gap-1.5 font-sans text-[11px] text-[#f0f0f0]">
                    <span className="w-2 h-2 rounded-full bg-green-400 inline-block" />
                    <span>Online</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleNewConversation}
                  title="New Conversation"
                  aria-label="New Conversation"
                  className="p-1.5 rounded hover:bg-[#4b5320] text-[#f0f0f0] hover:text-[#ffcd01]"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close Chat"
                  className="p-1.5 rounded hover:bg-[#4b5320] text-[#f0f0f0] hover:text-[#ffcd01]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Quick Action Buttons Strip */}
            <div className="bg-[#4b5320] px-3 py-2 flex gap-1.5 overflow-x-auto shrink-0">
              {QUICK_ACTIONS.map((action) => (
                <button
                  key={action}
                  type="button"
                  onClick={() => handleSend(action)}
                  className="whitespace-nowrap px-2.5 py-1 rounded-full bg-[#343916] hover:bg-[#ffcd01] text-[#f0f0f0] hover:text-[#343916] font-oswald text-[11px] uppercase transition-colors shrink-0"
                >
                  {action}
                </button>
              ))}
            </div>

            {/* Scrollable Message History */}
            <div className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-[#f7f7f7]">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.sender === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[85%] px-3.5 py-2.5 rounded-[8px] font-sans text-[13.5px] leading-[1.5] whitespace-pre-line shadow-sm ${
                      msg.sender === 'user'
                        ? 'bg-[#4b5320] text-white'
                        : 'bg-white text-[#353434] border border-gray-200'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="font-sans text-[10px] text-gray-400 mt-1 px-1">
                    {msg.time}
                  </span>

                  {/* Inline CTAs */}
                  {msg.ctas && msg.ctas.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-1.5">
                      {msg.ctas.map((cta) =>
                        cta.to ? (
                          <button
                            key={cta.label}
                            type="button"
                            onClick={() => {
                              setIsOpen(false);
                              navigate(cta.to);
                            }}
                            className="px-3 py-1.5 rounded-[5px] bg-[#ffcd01] text-[#343916] border border-[#0c0b0b] font-oswald text-[12px] font-semibold uppercase hover:bg-[#f2c200]"
                          >
                            {cta.label}
                          </button>
                        ) : (
                          <a
                            key={cta.label}
                            href={cta.href}
                            className="px-3 py-1.5 rounded-[5px] bg-[#343916] text-[#ffcd01] font-oswald text-[12px] uppercase hover:bg-[#4b5320]"
                          >
                            {cta.label}
                          </a>
                        )
                      )}
                    </div>
                  )}

                  {/* Quick Replies */}
                  {msg.quickReplies && msg.quickReplies.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-1.5">
                      {msg.quickReplies.map((qr) => (
                        <button
                          key={qr}
                          type="button"
                          onClick={() => handleSend(qr)}
                          className="px-2.5 py-1 rounded-full bg-white border border-[#4b5320] text-[#4b5320] hover:bg-[#4b5320] hover:text-white font-sans text-[12px] transition-colors"
                        >
                          {qr}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {/* Lead Summary & Consent Card */}
              {showLeadSummary && (
                <form
                  onSubmit={handleLeadSubmit}
                  className="bg-white border-2 border-[#4b5320] rounded-[8px] p-3.5 space-y-2.5 shadow-sm"
                >
                  <p className="font-oswald text-[15px] text-[#4b5320] uppercase">
                    Review Your Quote Details
                  </p>
                  <div className="grid grid-cols-2 gap-2 font-sans text-[12px]">
                    <input
                      type="text"
                      placeholder="Full Name"
                      value={memory.fullName || ''}
                      onChange={(e) => setMemory({ ...memory, fullName: e.target.value })}
                      className="px-2 py-1.5 border rounded"
                    />
                    <input
                      type="email"
                      placeholder="Email"
                      value={memory.email || ''}
                      onChange={(e) => setMemory({ ...memory, email: e.target.value })}
                      className="px-2 py-1.5 border rounded"
                    />
                    <input
                      type="tel"
                      placeholder="Phone"
                      value={memory.phone || ''}
                      onChange={(e) => setMemory({ ...memory, phone: e.target.value })}
                      className="px-2 py-1.5 border rounded"
                    />
                    <input
                      type="text"
                      placeholder="Quantity"
                      value={memory.quantity || ''}
                      onChange={(e) => setMemory({ ...memory, quantity: e.target.value })}
                      className="px-2 py-1.5 border rounded"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Product & Design Description"
                    value={memory.projectDescription || ''}
                    onChange={(e) =>
                      setMemory({ ...memory, projectDescription: e.target.value })
                    }
                    className="w-full px-2 py-1.5 border rounded font-sans text-[12px]"
                  />
                  <label className="flex items-start gap-2 font-sans text-[11px] text-[#404040] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={leadConsent}
                      onChange={(e) => setLeadConsent(e.target.checked)}
                      className="mt-0.5"
                    />
                    <span>I consent to share these details with Frontline Coins USA for a quote.</span>
                  </label>
                  {!leadSubmitted ? (
                    <button
                      type="submit"
                      disabled={!leadConsent}
                      className="fl-btn-gold w-full h-[38px] text-[12px] disabled:opacity-50"
                    >
                      Confirm &amp; Prepare Quote
                    </button>
                  ) : (
                    <div className="space-y-2">
                      <p className="flex items-center gap-1.5 text-[#4b5320] font-sans text-[12px] font-semibold">
                        <CheckCircle2 className="w-4 h-4" /> Ready to Send
                      </p>
                      <a
                        href={buildLeadMailto()}
                        className="fl-btn-gold w-full h-[36px] text-[11px]"
                      >
                        Email Quote to Team
                      </a>
                    </div>
                  )}
                </form>
              )}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex items-center gap-1 px-3.5 py-2 bg-white border border-gray-200 rounded-[8px] w-fit">
                  <span className="w-2 h-2 bg-[#4b5320] rounded-full animate-bounce" />
                  <span className="w-2 h-2 bg-[#4b5320] rounded-full animate-bounce [animation-delay:0.15s]" />
                  <span className="w-2 h-2 bg-[#4b5320] rounded-full animate-bounce [animation-delay:0.3s]" />
                </div>
              )}

              <div ref={listEndRef} />
            </div>

            {/* Attachment Indicator */}
            {attachmentName && (
              <div className="px-3 py-1 bg-[#f0f0f0] border-t text-[11px] font-sans text-[#343916] flex items-center justify-between">
                <span>Attached: {attachmentName}</span>
                <button
                  type="button"
                  onClick={() => setAttachmentName('')}
                  className="text-red-600 font-semibold"
                >
                  Remove
                </button>
              </div>
            )}

            {/* Chat Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="p-2.5 bg-white border-t border-gray-200 flex items-center gap-2"
            >
              <label
                title="Attach logo or sketch"
                className="p-2 text-[#4b5320] hover:bg-[#f0f0f0] rounded cursor-pointer"
              >
                <Paperclip className="w-4 h-4" />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleAttachment}
                  className="hidden"
                />
              </label>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about coins, pricing, or designs..."
                className="flex-1 px-3 py-2 bg-[#f7f7f7] border border-gray-300 rounded-[6px] font-sans text-[13.5px] focus:outline-none focus:ring-2 focus:ring-[#4b5320]"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                aria-label="Send Message"
                className="p-2.5 bg-[#ffcd01] text-[#343916] border border-[#0c0b0b] rounded-[6px] hover:bg-[#f2c200] disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
