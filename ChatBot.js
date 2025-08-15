import React, { useState } from 'react';
import '../styles/ChatBot.css';

function ChatBot() {
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Hello! I am MediBot. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [visible, setVisible] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;

    const newMessages = [...messages, { sender: 'user', text: input }];
    const reply = getBotReply(input);
    newMessages.push({ sender: 'bot', text: reply });

    setMessages(newMessages);
    setInput('');
  };

  const getBotReply = (text) => {
    text = text.toLowerCase();

    if (text.includes('doctor') || text.includes('specialist')) {
      return 'You can view our specialists from the top-right menu.';
    } else if (text.includes('book') || text.includes('appointment')) {
      return 'To book an appointment, click "Book Appointment" on the home page.';
    } else if (text.includes('emergency')) {
      return 'Please call 108 for emergency services!';
    } else if (text.includes('visiting hours')) {
      return 'Visiting hours are from 4 PM to 7 PM every day.';
    }else if (text.includes('ambulance')) {
      return 'we offer 24/7 ambulance service. Call our helpline for assistance.';
    }else if (text.includes('beds')) {
      return 'We have 250 general beds and 50 ICU beds.';
    }else if (text.includes('bed')) {
      return 'We have 250 general beds and 50 ICU beds.';
    }else if (text.includes('ICU facility')) {
      return 'our hospital is equipped with advanced ICU facilities.';
    }else if (text.includes('lab report')) {
      return 'Lab reports can be collected from the diagnostics center or downloaded from your profile.';
    }else if (text.includes('general consultation')) {
      return 'General consultation costs ₹100 per visit.';
    }else if (text.includes('parking')) {
      return 'we offer free parking for all patients and visitors';
    }else {
      return 'Sorry, I am just a basic bot. Try asking about doctors, booking, or emergency.';
    }
  };

  return (
    <>
      <button onClick={() => setVisible(!visible)} className="bot-toggle">
        💬 Chat
      </button>

      {visible && (
        <div className="chatbot-window">
          <div className="chat-messages">
            {messages.map((msg, idx) => (
              <div key={idx} className={msg.sender === 'bot' ? 'bot-msg' : 'user-msg'}>
                {msg.text}
              </div>
            ))}
          </div>
          <div className="chat-input">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message..."
            />
            <button onClick={handleSend}>Send</button>
          </div>
        </div>
      )}
    </>
  );
}

export default ChatBot;