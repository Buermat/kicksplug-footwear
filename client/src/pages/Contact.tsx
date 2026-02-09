import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    title: "Visit Us",
    details: ["123 KicksPlug Avenue", "Accra, Ghana"],
  },
  {
    icon: Phone,
    title: "Call Us",
    details: ["+233 (0) 123 456 789", "+233 (0) 987 654 321"],
  },
  {
    icon: Mail,
    title: "Email Us",
    details: ["hello@kicksplug.com", "support@kicksplug.com"],
  },
  {
    icon: Clock,
    title: "Opening Hours",
    details: ["Mon - Fri: 9:00 AM - 6:00 PM", "Sat: 10:00 AM - 4:00 PM"],
  },
];

export const Contact = (): JSX.Element => {
  return (
    <div className="bg-white w-full overflow-x-hidden">
      <div className="relative bg-[#1d4840]">
        <img
          className="absolute top-0 left-0 w-full h-full object-cover opacity-30"
          alt="Background pattern"
          src="/figmaAssets/grid-and-lines.png"
        />
        <Navbar />
        <div className="relative z-10 mx-auto max-w-[1298px] px-4 sm:px-6 lg:px-4 pt-12 sm:pt-16 lg:pt-20 pb-12 sm:pb-16 lg:pb-24">
          <div className="text-center max-w-[700px] mx-auto">
            <h1 className="font-bold text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight mb-4 sm:mb-6" data-testid="text-contact-title">
              Get in Touch
            </h1>
            <p className="font-medium text-white/80 text-sm sm:text-base lg:text-lg leading-7">
              Have a question, suggestion, or just want to say hello? We'd love to hear from you. Reach out and we'll get back to you as soon as possible.
            </p>
          </div>
        </div>
      </div>

      <section className="py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1270px] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 mb-12 sm:mb-16">
            {contactInfo.map((info) => (
              <Card key={info.title} className="bg-[#f7f7f7] border-0 rounded-3xl" data-testid={`card-contact-${info.title.toLowerCase().replace(/\s+/g, '-')}`}>
                <CardContent className="p-5 sm:p-6 flex flex-col gap-4">
                  <div className="w-12 h-12 bg-[#1d4840] rounded-xl flex items-center justify-center">
                    <info.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-[#1f2524] text-lg">
                    {info.title}
                  </h3>
                  {info.details.map((detail, index) => (
                    <p key={index} className="font-medium text-[#1f2524]/70 text-sm sm:text-base">
                      {detail}
                    </p>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
            <div className="w-full lg:w-1/2">
              <h2 className="font-semibold text-[#1f2524] text-2xl sm:text-3xl lg:text-4xl mb-6" data-testid="text-send-message">
                Send Us a Message
              </h2>
              <form className="flex flex-col gap-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-2">
                    <label className="font-medium text-[#1f2524] text-sm">Full Name</label>
                    <Input
                      placeholder="John Doe"
                      className="h-14 bg-[#f7f7f7] rounded-2xl border-0 pl-5 font-medium text-[#1f2524] text-base placeholder:text-[#1f2524]/40"
                      data-testid="input-full-name"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-medium text-[#1f2524] text-sm">Email Address</label>
                    <Input
                      type="email"
                      placeholder="john@example.com"
                      className="h-14 bg-[#f7f7f7] rounded-2xl border-0 pl-5 font-medium text-[#1f2524] text-base placeholder:text-[#1f2524]/40"
                      data-testid="input-email"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-medium text-[#1f2524] text-sm">Subject</label>
                  <Input
                    placeholder="How can we help?"
                    className="h-14 bg-[#f7f7f7] rounded-2xl border-0 pl-5 font-medium text-[#1f2524] text-base placeholder:text-[#1f2524]/40"
                    data-testid="input-subject"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-medium text-[#1f2524] text-sm">Message</label>
                  <Textarea
                    placeholder="Tell us more about your inquiry..."
                    className="min-h-[160px] bg-[#f7f7f7] rounded-2xl border-0 p-5 font-medium text-[#1f2524] text-base placeholder:text-[#1f2524]/40 resize-none"
                    data-testid="input-message"
                  />
                </div>
                <Button
                  className="h-14 w-full sm:w-[200px] bg-[#f36202] hover:bg-[#f36202]/90 rounded-[100px] font-semibold text-white text-base"
                  data-testid="button-send-message"
                >
                  Send Message
                </Button>
              </form>
            </div>

            <div className="w-full lg:w-1/2">
              <div className="bg-[#1d4840] rounded-3xl p-8 sm:p-10 h-full flex flex-col justify-center">
                <h3 className="font-semibold text-white text-xl sm:text-2xl mb-4" data-testid="text-contact-cta">
                  Let's Start a Conversation
                </h3>
                <p className="font-medium text-white/70 text-sm sm:text-base leading-7 mb-6">
                  Whether you're looking for the perfect pair of sneakers, need help with an order, or want to explore a partnership opportunity, our team is here to help.
                </p>
                <p className="font-medium text-white/70 text-sm sm:text-base leading-7 mb-6">
                  We typically respond within 24 hours during business days. For urgent matters, please call us directly.
                </p>
                <div className="flex gap-3 mt-auto">
                  <img className="w-12 h-12 sm:w-14 sm:h-14" alt="Social Icon" src="/figmaAssets/frame-21.svg" />
                  <img className="w-12 h-12 sm:w-14 sm:h-14" alt="Social Icon" src="/figmaAssets/frame-22.svg" />
                  <img className="w-12 h-12 sm:w-14 sm:h-14" alt="Social Icon" src="/figmaAssets/frame-23.svg" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};
