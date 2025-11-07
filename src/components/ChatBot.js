import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { sendMessageToBot, addUserMessage, clearChat } from '../features/chat/chatSlice';
import { FaRobot, FaTimes, FaPaperPlane, FaTrash } from 'react-icons/fa';

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputMessage, setInputMessage] = useState('');
  const dispatch = useDispatch();
  const { messages, status } = useSelector((state) => state.chat);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      // Focus input with a slight delay to ensure proper rendering on mobile
      setTimeout(() => {
        inputRef.current?.focus();
      }, 300);
    }
  }, [isOpen]);

  // Handle mobile keyboard visibility
  useEffect(() => {
    if (!isOpen) return;

    const isMobile = window.innerWidth <= 768;
    if (!isMobile) return;

    const handleResize = () => {
      // Adjust viewport when keyboard opens/closes on mobile
      if (window.visualViewport) {
        const viewport = window.visualViewport;
        const viewportHeight = viewport.height;
        document.documentElement.style.setProperty(
          '--viewport-height',
          `${viewportHeight}px`
        );
      }
    };

    const handleFocus = () => {
      // Ensure input stays visible when keyboard opens
      setTimeout(() => {
        if (inputRef.current) {
          inputRef.current.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'end',
            inline: 'nearest'
          });
          // Also scroll messages to bottom
          scrollToBottom();
        }
      }, 300);
    };

    const handleBlur = () => {
      // Scroll back to normal when keyboard closes
      setTimeout(() => {
        window.scrollTo(0, 0);
      }, 100);
    };

    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', handleResize);
      window.visualViewport.addEventListener('scroll', handleResize);
    }
    
    const inputElement = inputRef.current;
    if (inputElement) {
      inputElement.addEventListener('focus', handleFocus);
      inputElement.addEventListener('blur', handleBlur);
    }

    return () => {
      if (window.visualViewport) {
        window.visualViewport.removeEventListener('resize', handleResize);
        window.visualViewport.removeEventListener('scroll', handleResize);
      }
      if (inputElement) {
        inputElement.removeEventListener('focus', handleFocus);
        inputElement.removeEventListener('blur', handleBlur);
      }
    };
  }, [isOpen]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputMessage.trim() || status === 'loading') return;

    const message = inputMessage.trim();
    setInputMessage('');

    // Add user message
    dispatch(addUserMessage(message));

    // Send to bot
    dispatch(sendMessageToBot(message));
  };

  const handleClearChat = () => {
    if (window.confirm('Clear all chat history?')) {
      dispatch(clearChat());
    }
  };

  const toggleChat = () => {
    const newIsOpen = !isOpen;
    setIsOpen(newIsOpen);
    
    // Add/remove body class for mobile
    if (window.innerWidth <= 768) {
      if (newIsOpen) {
        document.body.classList.add('chat-open-mobile');
      } else {
        document.body.classList.remove('chat-open-mobile');
      }
    }
  };

  // Cleanup body class on unmount
  useEffect(() => {
    return () => {
      document.body.classList.remove('chat-open-mobile');
    };
  }, []);

  return (
    <>
      {/* Floating Chat Button */}
      <motion.button
        className="chat-fab"
        onClick={toggleChat}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        animate={{
          boxShadow: isOpen 
            ? "0 0 0 0 rgba(0, 255, 255, 0)" 
            : [
                "0 0 0 0 rgba(0, 255, 255, 0.7)",
                "0 0 0 20px rgba(0, 255, 255, 0)",
              ]
        }}
        transition={{
          boxShadow: {
            duration: 2,
            repeat: Infinity,
            repeatType: "loop"
          }
        }}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <FaTimes />
            </motion.div>
          ) : (
            <motion.div
              key="robot"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <FaRobot />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="chat-window"
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          >
            {/* Chat Header */}
            <div className="chat-header">
              <div className="chat-header-left">
                <div className="chat-avatar">
                  <FaRobot />
                </div>
                <div className="chat-header-info">
                  <h3>AI Assistant</h3>
                  <span className="chat-status">
                    {status === 'loading' ? '⌛ Typing...' : '✅ Online'}
                  </span>
                </div>
              </div>
              <div className="chat-header-actions">
                <motion.button
                  className="chat-action-btn"
                  onClick={handleClearChat}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  title="Clear Chat"
                >
                  <FaTrash />
                </motion.button>
                <motion.button
                  className="chat-action-btn"
                  onClick={toggleChat}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  title="Close"
                >
                  <FaTimes />
                </motion.button>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="chat-messages">
              {messages.length === 0 && (
                <motion.div 
                  className="chat-welcome"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="welcome-icon">👋</div>
                  <h4>Hello! I'm your AI assistant</h4>
                  <p>Ask me anything about my experience, skills, or projects!</p>
                  <div className="quick-questions">
                    <button onClick={() => setInputMessage('Tell me about your experience')}>
                      💼 Experience
                    </button>
                    <button onClick={() => setInputMessage('What are your technical skills?')}>
                      🛠️ Skills
                    </button>
                    <button onClick={() => setInputMessage('What projects have you worked on?')}>
                      🚀 Projects
                    </button>
                  </div>
                </motion.div>
              )}

              {messages.map((msg, index) => (
                <motion.div
                  key={index}
                  className={`chat-message ${msg.role === 'user' ? 'user-message' : 'bot-message'}`}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="message-avatar">
                    {msg.role === 'user' ? '👤' : '🤖'}
                  </div>
                  <div className="message-content">
                    <p>{msg.content}</p>
                  </div>
                </motion.div>
              ))}

              {status === 'loading' && (
                <motion.div
                  className="chat-message bot-message"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="message-avatar">🤖</div>
                  <div className="message-content">
                    <div className="typing-indicator">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Chat Input */}
            <form className="chat-input-form" onSubmit={handleSendMessage}>
              <input
                ref={inputRef}
                type="text"
                className="chat-input"
                placeholder="Type your message..."
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                disabled={status === 'loading'}
              />
              <motion.button
                type="submit"
                className="chat-send-btn"
                disabled={!inputMessage.trim() || status === 'loading'}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <FaPaperPlane />
              </motion.button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatBot;


