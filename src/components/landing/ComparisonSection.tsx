import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LeadFormDialog } from "@/components/LeadFormDialog";
import { useState } from "react";

const comparisonData = [
  {
    aspect: "Time Investment",
    diy: "Takes 10–15 hours weekly writing, posting, and managing connections",
    ai4sales: "You review and approve content in minutes — we handle everything else"
  },
  {
    aspect: "Profile Setup",
    diy: "Looks decent, but not optimized for conversions",
    ai4sales: "Fully rebuilt to attract and convert ideal clients (ProfileIgnite)"
  },
  {
    aspect: "Content Strategy",
    diy: "Random posting whenever inspiration strikes",
    ai4sales: "Strategic, authority-building content designed to convert (ContentFlow)"
  },
  {
    aspect: "Lead Generation",
    diy: "Manual cold outreach with inconsistent results",
    ai4sales: "AI-powered campaigns that connect, engage, and book calls (LeadBot)"
  },
  {
    aspect: "Growth Speed",
    diy: "Slow, unpredictable, and exhausting",
    ai4sales: "Consistent, measurable, and scalable growth every month"
  },
  {
    aspect: "Focus",
    diy: "You juggle marketing instead of growing your business",
    ai4sales: "You stay focused on your clients — while we grow your brand"
  }
];

const ComparisonSection = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  
  return (
    <section className="py-16 relative">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Why Not <span className="gradient-text">DIY?</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            You could spend hours trying to optimize your LinkedIn, write posts, and manually message leads…
            <br />
            But the truth? <span className="text-foreground font-medium">Without a system — you'll burn out before you see results.</span>
          </p>
        </div>
        
        {/* Comparison Table */}
        <div className="max-w-5xl mx-auto">
          {/* Table Header */}
          <div className="grid grid-cols-3 gap-4 mb-4 px-4">
            <div className="text-left">
              <span className="text-sm font-medium text-muted-foreground">💡 Aspect</span>
            </div>
            <div className="text-center">
              <span className="px-4 py-2 rounded-full bg-destructive/10 text-destructive text-sm font-medium">
                DIY Approach
              </span>
            </div>
            <div className="text-center">
              <span className="px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
                Our AI4Sales System
              </span>
            </div>
          </div>
          
          {/* Table Rows */}
          <div className="space-y-3">
            {comparisonData.map((row, index) => (
              <div 
                key={index}
                className="grid grid-cols-3 gap-4 glass-card p-4 items-center"
              >
                <div className="font-medium text-foreground text-sm">
                  {row.aspect}
                </div>
                <div className="flex items-start gap-2 text-sm text-muted-foreground">
                  <X className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                  <span>{row.diy}</span>
                </div>
                <div className="flex items-start gap-2 text-sm text-foreground">
                  <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span>{row.ai4sales}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* CTA */}
        <div className="text-center mt-16">
          <p className="text-xl text-muted-foreground mb-8">
            Why struggle to do it all yourself — when you can have an 
            <span className="gradient-text font-semibold"> AI-powered LinkedIn Growth System </span>
            working for you 24/7?
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="hero" size="xl" onClick={() => setIsFormOpen(true)}>
              Stop Guessing. Start Growing.
            </Button>
          </div>
        </div>
      </div>
      
      {/* Lead Form Dialog */}
      <LeadFormDialog open={isFormOpen} onOpenChange={setIsFormOpen} />
    </section>
  );
};

export default ComparisonSection;
