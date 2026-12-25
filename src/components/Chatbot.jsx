import React, { useState, useRef, useEffect } from 'react';
import { SERVICES_DATA } from '../data/servicesData';
import { PROJECTS_DATA } from '../data/projectsData';

const QUICK_REPLIES = [
  'Our Services',
  'Our Projects',
  'About NexFero',
  'Tech Stack',
  'Contact Info',
  'Start a Project'
];

const INITIAL_MESSAGE = {
  id: 'welcome',
  sender: 'bot',
  text: "Hi there! Welcome to NexFero Innovations. I'm your virtual assistant — ask me about our services, projects, technology stack, or how to get in touch.",
  timestamp: new Date(),
  action: null
};

function generateBotReply(rawInput) {
  const input = rawInput.toLowerCase().trim();
  const servicesList = Object.values(SERVICES_DATA).sort((a, b) => a.order - b.order);

  // Greetings
  if (/^(hi|hello|hey|hai|hlo|greetings|good\s*(morning|afternoon|evening)|namaste)\b/.test(input)) {
    return {
      text: "Hello! Great to meet you. How can I help you explore NexFero Innovations today? You can ask about our 6 services, 6 engineering projects, tech stack, or contact details."
    };
  }

  // Thanks / Bye
  if (/\b(thanks|thank you|thx|awesome|great|bye|goodbye|see you)\b/.test(input)) {
    return {
      text: "You're welcome! Feel free to reach out anytime at nexferoinnovations@gmail.com or submit the contact form on this page. Beyond Ideas. Beyond Limits!"
    };
  }

  // Specific project inquiries
  if (/\b(vr|virtual reality|smart learning|classroom|unity|xr)\b/.test(input)) {
    const p = PROJECTS_DATA.find((x) => x.id === 'smart-learning-environment');
    if (p) {
      return {
        text: `${p.title} (${p.category}): ${p.fullDescription}\nTech: ${p.technologies.join(', ')}.`,
        action: { label: 'View Projects', target: 'projects' }
      };
    }
  }
  if (/\b(atlas|cane|visually impaired|blind|assistive|sensor|360)\b/.test(input)) {
    const p = PROJECTS_DATA.find((x) => x.id === 'atlas-assistive-tech');
    if (p) {
      return {
        text: `${p.title} (${p.category}): ${p.fullDescription}\nTech: ${p.technologies.join(', ')}.`,
        action: { label: 'View Projects', target: 'projects' }
      };
    }
  }
  if (/\b(traffic|signal|random forest|congestion)\b/.test(input)) {
    const p = PROJECTS_DATA.find((x) => x.id === 'traffic-signal-optimization');
    if (p) {
      return {
        text: `${p.title} (${p.category}): ${p.fullDescription}\nTech: ${p.technologies.join(', ')}.`,
        action: { label: 'View Projects', target: 'projects' }
      };
    }
  }
  if (/\b(event|registration|spring boot|overbooking|booking)\b/.test(input)) {
    const p = PROJECTS_DATA.find((x) => x.id === 'event-management-portal');
    if (p) {
      return {
        text: `${p.title} (${p.category}): ${p.fullDescription}\nTech: ${p.technologies.join(', ')}.`,
        action: { label: 'View Projects', target: 'projects' }
      };
    }
  }
  if (/\b(resume|cover letter|ats|generative ai)\b/.test(input)) {
    const p = PROJECTS_DATA.find((x) => x.id === 'ai-resume-generator');
    if (p) {
      return {
        text: `${p.title} (${p.category}): ${p.fullDescription}\nTech: ${p.technologies.join(', ')}.`,
        action: { label: 'View Projects', target: 'projects' }
      };
    }
  }
  if (/\b(blood|donor|donation|healthcare|hospital|tomcat|jsp|servlet)\b/.test(input)) {
    const p = PROJECTS_DATA.find((x) => x.id === 'blood-donation-system');
    if (p) {
      return {
        text: `${p.title} (${p.category}): ${p.fullDescription}\nTech: ${p.technologies.join(', ')}.`,
        action: { label: 'View Projects', target: 'projects' }
      };
    }
  }

  // General projects
  if (/\b(project|projects|portfolio|work|build|builds|showcase|demo)\b/.test(input)) {
    const list = PROJECTS_DATA.map((p) => `• ${p.title}`).join('\n');
    return {
      text: `We showcase ${PROJECTS_DATA.length} core engineering projects:\n${list}\n\nAsk about any project by name for full details!`,
      action: { label: 'Explore Projects', target: 'projects' }
    };
  }

  // Specific service inquiries
  if (/\b(web design|website|frontend|ui|ux|responsive|seo)\b/.test(input)) {
    const s = SERVICES_DATA['website-design-dev'];
    return {
      text: `${s.title}: ${s.description}\nTech: ${s.technologies.join(', ')}.`,
      action: { label: 'See Services', target: 'services' }
    };
  }
  if (/\b(full[\s-]?stack|api|rest|graphql|backend)\b/.test(input)) {
    const s = SERVICES_DATA['full-stack-dev'];
    return {
      text: `${s.title}: ${s.description}\nTech: ${s.technologies.join(', ')}.`,
      action: { label: 'See Services', target: 'services' }
    };
  }
  if (/\b(software|enterprise|application|app)\b/.test(input) && !/\b(contact|start|quote)\b/.test(input)) {
    const s = SERVICES_DATA['software-app-dev'];
    return {
      text: `${s.title}: ${s.description}\nTech: ${s.technologies.join(', ')}.`,
      action: { label: 'See Services', target: 'services' }
    };
  }
  if (/\b(ai|ml|machine learning|artificial intelligence|predictive|llm|gen\s*ai)\b/.test(input)) {
    const s = SERVICES_DATA['ai-ml-solutions'];
    return {
      text: `${s.title}: ${s.description}\nTech: ${s.technologies.join(', ')}.`,
      action: { label: 'See Services', target: 'services' }
    };
  }
  if (/\b(database|db|mysql|mongodb|sqlite|postgres|postgresql|sql)\b/.test(input)) {
    const s = SERVICES_DATA['database-management'];
    return {
      text: `${s.title}: ${s.description}\nTech: ${s.technologies.join(', ')}.`,
      action: { label: 'See Services', target: 'services' }
    };
  }
  if (/\b(automation|iot|smart tech|embedded|hardware|camera)\b/.test(input)) {
    const s = SERVICES_DATA['automation-smart-tech'];
    return {
      text: `${s.title}: ${s.description}\nTech: ${s.technologies.join(', ')}.`,
      action: { label: 'See Services', target: 'services' }
    };
  }

  // General services
  if (/\b(service|services|offer|offering|offerings|what do you do|capabilities|help with)\b/.test(input)) {
    const list = servicesList.map((s) => `• ${s.title}`).join('\n');
    return {
      text: `NexFero Innovations offers ${servicesList.length} core services:\n${list}`,
      action: { label: 'View Services', target: 'services' }
    };
  }

  // Tech stack
  if (/\b(tech|technology|technologies|stack|languages|tools|framework|frameworks|python|java|react|javascript)\b/.test(input)) {
    return {
      text: "Our core technology ecosystem includes:\n• Backend: Java, Spring Boot, Python\n• Frontend: JavaScript, React, HTML5, CSS3\n• AI & Data: AI & Machine Learning, Streamlit\n• Engines & Spatial: Unity, C#\n• Databases: MySQL, MongoDB",
      action: { label: 'View Tech Stack', target: 'tech-stack' }
    };
  }

  // Process / timeline
  if (/\b(process|workflow|how do you work|steps|methodology|timeline|stages)\b/.test(input)) {
    return {
      text: "Our 6-step development process takes your idea from concept to launch:\n01 Discover → 02 Plan → 03 Design → 04 Develop → 05 Test → 06 Launch.",
      action: { label: 'View Process', target: 'process' }
    };
  }

  // About / company / location
  if (/\b(about|who are you|company|nexfero|mission|vision|tagline|location|where|chennai|india|office)\b/.test(input)) {
    return {
      text: 'NexFero Innovations ("Beyond Ideas. Beyond Limits.") is a technology startup based in Chennai, Tamil Nadu, India. We build intelligent digital solutions, modern web applications, AI-powered systems, and smart technology products.',
      action: { label: 'About Us', target: 'about' }
    };
  }

  // Contact / email / socials
  if (/\b(contact|email|mail|reach|call|phone|social|instagram|linkedin|twitter|x\.com)\b/.test(input)) {
    return {
      text: "You can reach NexFero Innovations at:\n• Email: nexferoinnovations@gmail.com\n• Location: Chennai, Tamil Nadu, India\n• LinkedIn, Instagram & X links are in the Contact section.",
      action: { label: 'Go to Contact', target: 'contact' }
    };
  }

  // Pricing / quote / start project
  if (/\b(price|pricing|cost|budget|quote|hire|start|get started|collaborate|idea|proposal|estimate)\b/.test(input)) {
    return {
      text: "Every project is scoped based on your goals and technical requirements. Share your idea through our Contact form and our team in Chennai will follow up within 24 business hours.",
      action: { label: 'Start a Project', target: 'contact' }
    };
  }

  // Default fallback
  return {
    text: "I can help with information about NexFero's services, projects, tech stack, development process, and contact details. Try tapping one of the quick options below or send us a message directly!",
    action: { label: 'Contact Us', target: 'contact' }
  };
}

function formatTime(date) {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [hasUnread, setHasUnread] = useState(false);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const replyTimeoutRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setHasUnread(false);
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      const focusTimer = setTimeout(() => inputRef.current?.focus(), 180);
      return () => clearTimeout(focusTimer);
    }
  }, [isOpen, messages, isTyping]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (replyTimeoutRef.current) clearTimeout(replyTimeoutRef.current);
    };
  }, []);

  const sendMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: trimmed,
      timestamp: new Date(),
      action: null
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    replyTimeoutRef.current = setTimeout(() => {
      const reply = generateBotReply(trimmed);
      const botMsg = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: reply.text,
        timestamp: new Date(),
        action: reply.action || null
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
      if (!isOpen) setHasUnread(true);
    }, 420);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(inputValue);
  };

  const handleReset = () => {
    if (replyTimeoutRef.current) clearTimeout(replyTimeoutRef.current);
    setIsTyping(false);
    setMessages([
      {
        ...INITIAL_MESSAGE,
        id: `welcome-${Date.now()}`,
        timestamp: new Date()
      }
    ]);
  };

  const handleActionClick = (targetId) => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    if (window.innerWidth <= 640) {
      setIsOpen(false);
    }
  };

  return (
    <div className="nexfero-chatbot-root" aria-live="polite">
      {/* Chat Window */}
      {isOpen && (
        <section
          className="chatbot-panel"
          id="nexfero-chatbot-panel"
          role="dialog"
          aria-label="NexFero Assistant Chat"
        >
          {/* Header */}
          <div className="chatbot-header">
            <div className="chatbot-header-info">
              <div className="chatbot-avatar" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 8V4H8" />
                  <rect width="16" height="12" x="4" y="8" rx="2" />
                  <path d="M2 14h2" />
                  <path d="M20 14h2" />
                  <path d="M15 13v2" />
                  <path d="M9 13v2" />
                </svg>
                <span className="chatbot-status-dot" />
              </div>
              <div>
                <h3 className="chatbot-title">NexFero Assistant</h3>
                <span className="chatbot-subtitle">Online • Quick Help</span>
              </div>
            </div>

            <div className="chatbot-header-actions">
              <button
                type="button"
                className="chatbot-icon-btn"
                onClick={handleReset}
                title="Reset conversation"
                aria-label="Reset conversation"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                  <path d="M3 3v5h5" />
                </svg>
              </button>
              <button
                type="button"
                className="chatbot-icon-btn"
                onClick={() => setIsOpen(false)}
                title="Close chat"
                aria-label="Close chat"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
          </div>

          {/* Messages Feed */}
          <div className="chatbot-messages" role="log" aria-live="polite">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`chatbot-msg-row ${msg.sender === 'user' ? 'is-user' : 'is-bot'}`}
              >
                <div className={`chatbot-bubble ${msg.sender === 'user' ? 'bubble-user' : 'bubble-bot'}`}>
                  <p className="chatbot-bubble-text">{msg.text}</p>
                  {msg.action && (
                    <button
                      type="button"
                      className="chatbot-action-btn"
                      onClick={() => handleActionClick(msg.action.target)}
                    >
                      <span>{msg.action.label}</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  )}
                  <span className="chatbot-msg-time">{formatTime(msg.timestamp)}</span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="chatbot-msg-row is-bot">
                <div className="chatbot-bubble bubble-bot chatbot-typing" aria-label="Assistant is typing">
                  <span className="typing-dot" />
                  <span className="typing-dot" />
                  <span className="typing-dot" />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Reply Chips */}
          <div className="chatbot-quick-replies" aria-label="Suggested questions">
            {QUICK_REPLIES.map((label) => (
              <button
                key={label}
                type="button"
                className="chatbot-chip"
                onClick={() => sendMessage(label)}
                disabled={isTyping}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Message Input */}
          <form className="chatbot-input-bar" onSubmit={handleSubmit}>
            <input
              ref={inputRef}
              type="text"
              className="chatbot-input"
              placeholder="Ask about services, projects..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              maxLength={300}
              aria-label="Type your message"
            />
            <button
              type="submit"
              className="chatbot-send-btn"
              disabled={!inputValue.trim() || isTyping}
              aria-label="Send message"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </form>
        </section>
      )}

      {/* Side Floating Toggle Button */}
      <button
        type="button"
        className={`chatbot-fab ${isOpen ? 'is-open' : ''}`}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="nexfero-chatbot-panel"
        aria-label={isOpen ? 'Close NexFero Assistant' : 'Open NexFero Assistant chat'}
        title={isOpen ? 'Close chat' : 'Chat with NexFero Assistant'}
      >
        {hasUnread && !isOpen && <span className="chatbot-unread-dot" aria-hidden="true" />}
        {isOpen ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        ) : (
          <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            <path d="M8 10h8" />
            <path d="M8 14h5" />
          </svg>
        )}
        {!isOpen && <span className="chatbot-fab-tooltip">Chat with us</span>}
      </button>
    </div>
  );
}
