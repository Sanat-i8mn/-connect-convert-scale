import { Flame, Zap, Bot, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Flame,
    title: "ProfileIgnite",
    tagline: "Light Up Your LinkedIn Presence",
    description: "Your profile is your first impression — and your most powerful sales tool. With ProfileIgnite, we completely optimize your LinkedIn presence so it attracts attention, builds credibility, and gets you ready to generate leads instantly.",
    features: [
      "Complete Profile Optimization (Headline, About, Experience, CTA Buttons)",
      "Custom LinkedIn Banner Design",
      "Feature Section Setup (Lead Magnet, Calendar, or Case Study)",
      "Eye-Catching CTA Buttons & Visual Hooks",
      "Before–After Profile Audit Report"
    ],
    outcome: "A professional, conversion-focused profile that builds authority and brings inbound opportunities — even before you start posting.",
    pricing: "One-Time Setup",
    color: "from-orange-500 to-red-500",
    iconBg: "bg-orange-500/20",
    iconColor: "text-orange-400"
  },
  {
    icon: Zap,
    title: "ContentFlow",
    tagline: "Consistency That Converts",
    description: "Once your profile is ignited, the next step is consistent visibility. With ContentFlow, we handle your entire monthly LinkedIn posting — from strategy to design — so your brand stays active, relevant, and trusted.",
    features: [
      "8–12 AI-Crafted Posts (Text, Image, Carousel, or Video)",
      "1 Long-Form Article or Newsletter",
      "Branded Post Design + Hashtag Optimization",
      "Weekly Scheduling & Posting",
      "Performance Tracking + Weekly Insights"
    ],
    outcome: "A consistent, engaging LinkedIn presence that nurtures trust and attracts inbound opportunities — without you lifting a finger.",
    pricing: "Monthly Subscription",
    color: "from-primary to-purple-glow",
    iconBg: "bg-primary/20",
    iconColor: "text-primary"
  },
  {
    icon: Bot,
    title: "LeadBot",
    tagline: "Automate Your LinkedIn Outreach",
    description: "Ready to turn conversations into clients? With LeadBot, we integrate AI with your LinkedIn to launch your first automated campaign — from smart messaging to real leads in your inbox.",
    features: [
      "AI Campaign Tool Integration",
      "4-Step Personalized Messaging Sequence",
      "50 Prospect Research & Data Setup",
      "Complete Campaign Setup & Launch",
      "Campaign Report + 1 Week Support"
    ],
    outcome: "An AI-driven LinkedIn system that runs personalized outreach and generates qualified leads — automatically.",
    pricing: "One-Time Setup",
    color: "from-cyan-accent to-blue-500",
    iconBg: "bg-cyan-accent/20",
    iconColor: "text-cyan-accent"
  }
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-16 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-accent/10 rounded-full blur-3xl pointer-events-none" />
      
      <div className="container mx-auto px-4 relative">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            The 3-Step System to
            <br />
            <span className="gradient-text">Transform your LinkedIn into a lead generation machine</span>
          </h2>
        </div>
        
        {/* Services Cards */}
        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <div 
              key={index}
              className="glass-card p-8 flex flex-col group hover:scale-[1.05] hover:shadow-2xl transition-all duration-500 relative overflow-hidden border-2 border-primary/20 hover:border-primary/50"
            >
              {/* Permanent gradient background with enhanced hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-10 group-hover:opacity-25 transition-opacity duration-500`} />
              <div className="absolute -inset-1 bg-gradient-to-r from-primary via-pink-accent to-cyan-accent opacity-20 group-hover:opacity-40 blur-xl transition-opacity duration-500" />
              
              {/* Icon with glow effect */}
              <div className={`relative w-20 h-20 rounded-2xl ${service.iconBg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-50 blur-md transition-opacity duration-300`} />
                <service.icon className={`w-10 h-10 ${service.iconColor} relative z-10`} />
              </div>
              
              {/* Title & Tagline */}
              <div className="mb-4 relative z-10">
                <h3 className="font-display text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className={`text-sm font-semibold bg-gradient-to-r ${service.color} bg-clip-text text-transparent`}>
                  {service.tagline}
                </p>
              </div>
              
              {/* Description */}
              <p className="text-muted-foreground text-sm mb-6 leading-relaxed relative z-10">
                {service.description}
              </p>
              
              {/* Features */}
              <div className="space-y-3 mb-6 flex-grow relative z-10">
                {service.features.map((feature, fIndex) => (
                  <div key={fIndex} className="flex items-start gap-3 group/item">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5 group-hover/item:scale-125 transition-transform" />
                    <span className="text-sm text-foreground/80 group-hover/item:text-foreground transition-colors">{feature}</span>
                  </div>
                ))}
              </div>
              
              {/* Outcome */}
              <div className="bg-gradient-to-br from-secondary/80 to-secondary/40 rounded-xl p-4 mb-6 border border-border/30 relative z-10">
                <p className="text-sm text-muted-foreground">
                  <span className="font-bold text-foreground">✨ Outcome: </span>
                  {service.outcome}
                </p>
              </div>
              
              {/* Pricing & CTA */}
              <div className="flex items-center justify-between mt-auto relative z-10">
                <span className="text-sm font-bold text-primary">💰 {service.pricing}</span>
                {/* <Button variant="outline" size="sm" className="group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                  Learn More
                </Button> */}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
