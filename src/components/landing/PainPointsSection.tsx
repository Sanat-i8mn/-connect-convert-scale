import { User, TrendingDown, MessageCircle, Clock, Bot, Lightbulb } from "lucide-react";

const painPoints = [
  {
    icon: User,
    emoji: "🧱",
    title: "Your profile looks good — but not \"client-ready.\"",
    description: "It reads like a résumé, not a sales page. People scroll past instead of reaching out."
  },
  {
    icon: TrendingDown,
    emoji: "📉",
    title: "You post sometimes, but nothing happens.",
    description: "No engagement, no reach, no leads — just silence."
  },
  {
    icon: MessageCircle,
    emoji: "💬",
    title: "You don't know what to say (or how often).",
    description: "Every time you sit to post, you overthink your words or design."
  },
  {
    icon: Clock,
    emoji: "⌛",
    title: "You don't have time to chase leads manually.",
    description: "You're too busy building your business to spend hours sending connection requests or follow-ups."
  },
  {
    icon: Bot,
    emoji: "🤖",
    title: "You've tried automation before — but it felt spammy.",
    description: "Generic messages killed your credibility instead of building it."
  },
  {
    icon: Lightbulb,
    emoji: "💡",
    title: "And the worst part?",
    description: "You know LinkedIn works — but you have no clear system to make it work for you."
  }
];

const PainPointsSection = () => {
  return (
    <section className="py-16 relative">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="container mx-auto px-4 relative">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Why Most Entrepreneurs Fail to
            <br />
            <span className="gradient-text">Get Clients from LinkedIn</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            You're brilliant at what you do.
            <br />
            But on LinkedIn… it feels like you're <span className="text-foreground font-medium">invisible</span>.
          </p>
        </div>
        
        {/* Pain Points Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {painPoints.map((point, index) => (
            <div 
              key={index}
              className="glass-card p-6 group hover:border-primary/50 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <span className="text-3xl">{point.emoji}</span>
                <div>
                  <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {point.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {point.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Solution Teaser */}
        <div className="mt-16 text-center">
          <div className="inline-block glass-card px-8 py-6 max-w-3xl">
            <p className="text-lg md:text-xl text-foreground">
              That's exactly why we created <span className="gradient-text font-bold">AI for Lead Generation</span> — 
              a 3-step system that transforms your LinkedIn from "just another profile" into a 
              <span className="text-primary font-semibold"> lead generation machine</span>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PainPointsSection;
