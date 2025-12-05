import { Linkedin, Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LeadFormDialog } from "@/components/LeadFormDialog";
import { useState } from "react";

const Footer = () => {
  const [isFormOpen, setIsFormOpen] = useState(false);
  
  return (
    <footer className="bg-card/50 border-t border-border">
      {/* CTA Section */}
      <div className="py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-pink-accent/10 pointer-events-none" />
        <div className="container mx-auto px-4 text-center relative">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Ready to Transform Your
            <br />
            <span className="gradient-text">LinkedIn Presence?</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join 500+ entrepreneurs who have turned their LinkedIn into a lead generation machine.
            Start your journey today.
          </p>
          <Button variant="hero" size="xl" onClick={() => setIsFormOpen(true)}>
            Get Started Now
            <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
      </div>
      
      {/* Main Footer */}
      <div className="py-12 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand */}
            <div className="lg:col-span-2">
              <img src="/LogoDeepiotics.png" alt="Deepiotics" className="h-14 mb-4" />
              <p className="text-muted-foreground mb-6 max-w-md">
                AI-powered LinkedIn optimization, content creation, and lead generation 
                that helps entrepreneurs attract their ideal clients automatically.
              </p>
              <div className="flex gap-4">
                <a 
                  href="https://www.linkedin.com/company/deepiotics" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
            
            {/* Quick Links */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Services</h4>
              <ul className="space-y-3">
                {[
                  { name: "ProfileIgnite", id: "services" },
                  { name: "ContentFlow", id: "services" },
                  { name: "LeadBot", id: "services" },
                  { name: "Testimonials", id: "testimonials" }
                ].map((link) => (
                  <li key={link.name}>
                    <a 
                      href={`#${link.id}`} 
                      className="text-muted-foreground hover:text-primary transition-colors"
                      onClick={(e) => {
                        e.preventDefault();
                        const element = document.getElementById(link.id);
                        if (element) {
                          element.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Contact */}
            <div>
              <h4 className="font-semibold text-foreground mb-4">Contact</h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-muted-foreground">
                  <MapPin className="w-4 h-4 text-primary flex-shrink-0 mt-1" />
                  <span>204, Atulya IT Park<br />Indore, MP 452016<br />India</span>
                </li>
                {/* <li className="flex items-center gap-3 text-muted-foreground">
                  <Phone className="w-4 h-4 text-primary" />
                  <span>+919826324365</span>
                </li> */}
                <li className="flex items-center gap-3 text-muted-foreground">
                  <Mail className="w-4 h-4 text-primary" />
                  <span>sales@deepiotics.com</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      
      {/* Bottom Bar */}
      <div className="py-6 border-t border-border">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © 2024 <a href="https://deepiotics.com/" target="_blank" rel="noopener noreferrer" className="text-yellow-500 hover:text-yellow-400 font-semibold transition-colors">Deepiotics</a>. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
      
      {/* Lead Form Dialog */}
      <LeadFormDialog open={isFormOpen} onOpenChange={setIsFormOpen} />
    </footer>
  );
};

export default Footer;
