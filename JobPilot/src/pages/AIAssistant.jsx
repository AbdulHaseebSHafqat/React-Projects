
import { useState } from "react";

import {
  Bot,
  Send,
  FileText,
  Mail,
  MessageSquare,
  Sparkles,
  UserRound,
} from "lucide-react";

import DashboardLayout from "../components/dashboard/DashboardLayout";

function AIAssistant() {
  const [prompt, setPrompt] = useState("");

  const [messages, setMessages] = useState([
    {
      id: 1,
      role: "assistant",
      text: "Hello! I'm your JobPilot AI Assistant. I can help you create cover letters, write application emails, and prepare for interviews. What would you like help with?",
    },
  ]);

  // Suggested Prompts
  const suggestions = [
    {
      title: "Create Cover Letter",
      description: "Generate a professional cover letter.",
      icon: FileText,
      prompt: "Help me create a professional cover letter.",
    },
    {
      title: "Application Email",
      description: "Write a job application email.",
      icon: Mail,
      prompt: "Write a professional job application email.",
    },
    {
      title: "Interview Preparation",
      description: "Practice common interview questions.",
      icon: MessageSquare,
      prompt: "Help me prepare for a frontend developer interview.",
    },
  ];

  // Mock AI Response
  function generateResponse(userPrompt) {
    const lowerPrompt = userPrompt.toLowerCase();

    if (lowerPrompt.includes("cover letter")) {
      return "I'd be happy to help you create a cover letter! Please share the job title, company name, your experience, and key skills so we can prepare a tailored draft.";
    }

    if (
      lowerPrompt.includes("email") ||
      lowerPrompt.includes("application")
    ) {
      return "Let's create a professional job application email. Please provide the company name, job title, and your relevant experience.";
    }

    if (
      lowerPrompt.includes("interview") ||
      lowerPrompt.includes("question")
    ) {
      return "Let's prepare for your interview! For a Frontend Developer role, start with these topics: React components, props, state, hooks, JavaScript fundamentals, and responsive design. Which topic would you like to practice?";
    }

    return "Thanks for your message! I'm your JobPilot AI Assistant. Please tell me whether you need help with a cover letter, application email, or interview preparation.";
  }

  // Send Message
  function handleSendMessage(e) {
    e.preventDefault();

    if (!prompt.trim()) return;

    const userMessage = {
      id: Date.now(),
      role: "user",
      text: prompt,
    };

    const assistantMessage = {
      id: Date.now() + 1,
      role: "assistant",
      text: generateResponse(prompt),
    };

    setMessages((prevMessages) => [
      ...prevMessages,
      userMessage,
      assistantMessage,
    ]);

    setPrompt("");
  }

  // Handle Suggested Prompt
  function handleSuggestion(selectedPrompt) {
    setPrompt(selectedPrompt);
  }

  return (
    <DashboardLayout>
      <div className="find-jobs-page ai-assistant-page">

        {/* Page Header */}
        <div className="find-jobs-header">
          <div>
            <h2>AI Assistant</h2>
            <p>Your personal AI-powered job search assistant.</p>
          </div>
        </div>

        {/* AI Welcome Section */}
        <div className="ai-welcome">
          <div className="ai-welcome-icon">
            <Sparkles size={28} />
          </div>

          <h2>How can I help you today?</h2>

          <p>
            Get assistance with your job applications,
            cover letters, and interview preparation.
          </p>
        </div>

        {/* Suggested Prompts */}
        <div className="ai-suggestions">

          {suggestions.map((suggestion) => {
            const Icon = suggestion.icon;

            return (
              <button
                className="ai-suggestion-card"
                key={suggestion.title}
                onClick={() =>
                  handleSuggestion(suggestion.prompt)
                }
              >
                <Icon size={23} />

                <h4>{suggestion.title}</h4>

                <p>{suggestion.description}</p>
              </button>
            );
          })}

        </div>

        {/* Chat Messages */}
        <div className="ai-chat-container">

          <div className="ai-chat-header">
            <div>
              <Bot size={22} />
              <h3>JobPilot Assistant</h3>
            </div>

            <span>Mock AI Mode</span>
          </div>

          <div className="ai-messages">

            {messages.map((message) => (
              <div
                className={`ai-message ${message.role}`}
                key={message.id}
              >
                <div className="ai-message-avatar">
                  {message.role === "assistant" ? (
                    <Bot size={20} />
                  ) : (
                    <UserRound size={20} />
                  )}
                </div>

                <div className="ai-message-content">
                  <p>{message.text}</p>
                </div>
              </div>
            ))}

          </div>

          {/* Message Input */}
          <form
            className="ai-chat-input"
            onSubmit={handleSendMessage}
          >
            <input
              type="text"
              placeholder="Ask me anything about your job search..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />

            <button type="submit" disabled={!prompt.trim()}>
              <Send size={19} />
            </button>
          </form>

        </div>

      </div>
    </DashboardLayout>
  );
}

export default AIAssistant;
