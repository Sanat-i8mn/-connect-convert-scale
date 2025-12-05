import { Linkedin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LeadFormDialog } from "@/components/LeadFormDialog";
import { useState } from "react";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background z-10" />
      
      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 py-20 text-center">
        {/* Badge */}
        <div className="relative inline-block mb-12 animate-fade-in">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary via-pink-accent to-cyan-accent rounded-full opacity-75 blur-sm animate-pulse-glow"></div>
          <div className="relative inline-flex items-center gap-3 px-6 py-3 rounded-full bg-card/80 backdrop-blur-sm border border-primary/30">
            <img 
              src="https://cdn-icons-png.flaticon.com/512/174/174857.png" 
              alt="LinkedIn" 
              className="w-6 h-6 flex-shrink-0" 
            />
            <span className="text-[10px] sm:text-xs md:text-sm font-semibold text-foreground text-center bg-gradient-to-r from-primary to-pink-accent bg-clip-text text-transparent leading-tight max-w-[200px] sm:max-w-none">
              AI-Powered LinkedIn Lead Generation<br className="sm:hidden" /> for Business Growth
            </span>
          </div>
        </div>
        
        {/* Main Headline */}
        <h1 className="font-display text-4xl md:text-5xl lg:text-7xl font-bold mb-12 leading-tight animate-slide-up">
          Stop Scrolling, Stop Pitching
          <br className="mb-4" />
          <span className="gradient-text">Turn Your LinkedIn Into a</span>
          <br className="mb-4" />
          <span className="gradient-text">24/7 Lead Generation Machine</span>
        </h1>
        
        {/* Subheadline */}
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground mb-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          Most entrepreneurs struggle with visibility and leads on LinkedIn because their profile isn't optimized, 
          their content isn't consistent, and their outreach isn't strategic.
        </p>
        
        <p className="max-w-2xl mx-auto text-base md:text-lg text-foreground/80 mb-10 animate-slide-up" style={{ animationDelay: '0.3s' }}>
          We fix all that — using <span className="text-primary font-semibold">AI-powered optimization</span>, content, and campaigns 
          that attract your ideal clients <span className="text-primary font-semibold">automatically</span>.
        </p>
        
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <Button variant="hero" size="xl" onClick={() => setIsFormOpen(true)}>
            Get Started Today
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
        
        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto animate-fade-in" style={{ animationDelay: '0.6s' }}>
          {[
            { number: "500+", label: "Clients Served" },
            { number: "10k+", label: "Leads Generated" },
            { number: "95%", label: "Satisfaction Rate" },
            { number: "24/7", label: "Automation Active" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold gradient-text font-display">{stat.number}</div>
              <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-20" />
      
      {/* Lead Form Dialog */}
      <LeadFormDialog open={isFormOpen} onOpenChange={setIsFormOpen} />
    </section>
  );
};

export default HeroSection;
