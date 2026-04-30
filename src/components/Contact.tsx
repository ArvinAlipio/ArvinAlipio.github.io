import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, MapPin, Phone } from "lucide-react";
import Section from "./Section";

const Contact = () => {
  return (
    <Section id="contact">
      <div className="text-center mb-16 animate-fade-in">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Get in <span className="gradient-text">Touch</span>
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          If you need help with a web app, API, mobile app, or delivery-focused product build, I am open to freelance conversations.
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-12 items-center max-w-6xl mx-auto">
        <div className="w-full md:w-1/2 space-y-6 animate-fade-in-left">
          <Card>
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
              <CardDescription>
                Reach out if you have a project, contract opportunity, or product idea to discuss.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-start space-x-4">
                <Mail className="h-6 w-6 text-accent mt-0.5" />
                <div>
                  <h3 className="font-semibold">Email</h3>
                  <a href="mailto:arvinalipio@gmail.com" className="text-muted-foreground mt-1 block hover:text-accent transition-colors">
                    arvinalipio@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Phone className="h-6 w-6 text-accent mt-0.5" />
                <div>
                  <h3 className="font-semibold">Phone</h3>
                  <a href="tel:+639255681548" className="text-muted-foreground mt-1 block hover:text-accent transition-colors">
                    +63 (925) 568-1548
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <MapPin className="h-6 w-6 text-accent mt-0.5" />
                <div>
                  <h3 className="font-semibold">Location</h3>
                  <p className="text-muted-foreground mt-1">Philippines</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-accent text-white">
            <CardContent className="pt-6">
              <h3 className="text-xl font-semibold mb-2">Current Availability</h3>
              <p className="opacity-90">
                Available for freelance development work, with secondary support for Agile PM and AI automation initiatives.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="w-full md:w-1/2 animate-fade-in-right relative">
          <div className="aspect-square max-w-md mx-auto relative">
            <div className="absolute inset-0 rounded-2xl border-2 border-accent/20 transform rotate-6"></div>
            <div className="h-full w-full bg-gradient-to-br from-accent/20 to-blue-500/20 rounded-2xl overflow-hidden">
              <div className="h-full w-full flex items-center justify-center text-accent">
                <div className="w-full h-full bg-muted flex items-center justify-center">
                  <img
                    src="/profile_picture_2.jpg"
                    alt="Profile picture"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-4 -right-4 bg-card p-3 rounded-md shadow-lg border rotate-3 hidden md:block">
            <pre className="text-xs text-muted-foreground">
              <code>{'const connect = async () => {\n  await sayHello();\n}'}</code>
            </pre>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Contact;
