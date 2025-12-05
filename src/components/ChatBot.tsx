import { useState, useEffect } from "react";
import { MessageCircle, X, Send, User, Bot } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LeadFormDialog } from "@/components/LeadFormDialog";

interface Message {
  id: number;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);

  // Initial bot message
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const welcomeMessage: Message = {
        id: 1,
        text: "Hi! 👋 I'm here to help you transform your LinkedIn into a lead generation machine. Are you looking to generate more leads, optimize your profile, or learn about our services?",
        isBot: true,
        timestamp: new Date()
      };
      setMessages([welcomeMessage]);
    }
  }, [isOpen, messages.length]);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: inputValue,
      isBot: false,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");

    // Smart bot responses
    setTimeout(() => {
      let botResponse = "";
      const userText = inputValue.toLowerCase();

      if (userText.includes("price") || userText.includes("cost") || userText.includes("pricing") || userText.includes("quote")) {
        botResponse = "Great question! Our pricing depends on your specific needs. Let me connect you with our team for a personalized quote. Would you like to schedule a quick call?";
        setTimeout(() => setIsFormOpen(true), 1000);
      } else if (userText.includes("service") || userText.includes("what do you do") || userText.includes("offer")) {
        botResponse = "We offer 3 main services: ProfileIgnite (LinkedIn optimization), ContentFlow (AI content creation), and LeadBot (automated outreach). Want to know more about any specific service?";
      } else if (userText.includes("help") || userText.includes("contact") || userText.includes("call") || userText.includes("talk") || userText.includes("demo") || userText.includes("consultation")) {
        botResponse = "I'd love to help! Let me get your details so our team can give you a personalized consultation. It'll just take 30 seconds! 📞";
        setTimeout(() => setIsFormOpen(true), 1000);
      } else if (userText.includes("linkedin") || userText.includes("lead") || userText.includes("generation") || userText.includes("profile")) {
        botResponse = "Perfect! LinkedIn lead generation is our specialty. We've helped 500+ entrepreneurs turn their LinkedIn into a 24/7 lead machine. Ready to transform your LinkedIn presence?";
      } else if (userText.includes("interested") || userText.includes("yes") || userText.includes("sure") || userText.includes("okay") || userText.includes("get started")) {
        botResponse = "Awesome! Let me get your contact details and our team will reach out with a customized strategy for your business. This will only take a moment! 🚀";
        setTimeout(() => setIsFormOpen(true), 800);
      } else {
        botResponse = "That's interesting! I'd love to learn more about your specific needs. Let me connect you with our LinkedIn experts who can give you personalized advice. Shall I get your contact details?";
        setTimeout(() => setIsFormOpen(true), 1500);
      }

      const botMessage: Message = {
        id: messages.length + 2,
        text: botResponse,
        isBot: true,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Chat Button */}
      <div className="fixed bottom-6 right-6 z-50">
        {!isOpen && (
          <Button
            onClick={() => setIsOpen(true)}
            className="w-14 h-14 rounded-full bg-gradient-to-r from-primary to-pink-accent hover:from-primary/90 hover:to-pink-accent/90 shadow-lg hover:shadow-xl transition-all duration-300 glow-effect"
          >
            <MessageCircle className="w-6 h-6 text-white" />
          </Button>
        )}
      </div>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-80 h-96 bg-card/95 backdrop-blur-xl border border-border/50 rounded-lg shadow-2xl z-50 flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border/50">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary to-pink-accent flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">Deepiotics Assistant</h3>
                <p className="text-xs text-muted-foreground">Online now</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 p-0"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
              >
                <div className={`flex items-start gap-2 max-w-[98%] ${message.isBot ? '' : 'flex-row-reverse'}`}>
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                    message.isBot 
                      ? 'bg-gradient-to-r from-primary to-pink-accent' 
                      : 'bg-secondary'
                  }`}>
                    {message.isBot ? (
                      <Bot className="w-3 h-3 text-white" />
                    ) : (
                      <User className="w-3 h-3" />
                    )}
                  </div>
                  <div className={`rounded-lg p-2 text-sm ${
                    message.isBot
                      ? 'bg-secondary text-foreground'
                      : 'bg-primary text-primary-foreground'
                  }`}>
                    {message.text}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-border/50">
            <div className="flex gap-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="flex-1 text-sm"
              />
              <Button
                onClick={handleSendMessage}
                size="sm"
                className="px-3"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Lead Form Dialog */}
      <LeadFormDialog open={isFormOpen} onOpenChange={setIsFormOpen} />
    </>
  );
};

export default ChatBot;