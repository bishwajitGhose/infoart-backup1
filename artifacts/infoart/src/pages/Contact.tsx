import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Message sent",
      description: "Thanks for reaching out. I'll get back to you shortly.",
    });
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <section className="bg-secondary/30 pt-24 pb-16 md:pt-32 md:pb-24 border-b">
          <div className="container max-w-7xl mx-auto px-4 md:px-8">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground mb-4">Let's Talk</h1>
            <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
              Available for consulting, architecture reviews, and engineering complex data interfaces.
            </p>
          </div>
        </section>

        <section className="py-20">
          <div className="container max-w-7xl mx-auto px-4 md:px-8 grid md:grid-cols-2 gap-16">
            <div>
              <h2 className="text-2xl font-bold mb-6">Send a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" required placeholder="Jane Doe" data-testid="input-contact-name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" required placeholder="jane@example.com" data-testid="input-contact-email" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="subject">Subject</Label>
                  <Input id="subject" required placeholder="Project Inquiry" data-testid="input-contact-subject" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea 
                    id="message" 
                    required 
                    placeholder="Tell me about what you're building..." 
                    className="min-h-[150px]"
                    data-testid="input-contact-message"
                  />
                </div>
                <Button type="submit" size="lg" className="w-full md:w-auto" data-testid="btn-contact-submit">
                  Send Inquiry
                </Button>
              </form>
            </div>
            
            <div className="space-y-8">
              <div className="bg-card border rounded-xl p-8">
                <h3 className="font-bold text-lg mb-4">Current Availability</h3>
                <p className="text-muted-foreground mb-4">
                  Currently accepting new projects starting next month. Open to contract roles and specialized consulting.
                </p>
                <div className="flex items-center gap-2 text-sm">
                  <div className="h-2 w-2 rounded-full bg-green-500"></div>
                  <span className="font-medium">Accepting inquiries</span>
                </div>
              </div>
              
              <div>
                <h3 className="font-bold text-lg mb-4">Location</h3>
                <p className="text-muted-foreground">
                  Based in North America.<br/>
                  Operating globally across time zones.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
