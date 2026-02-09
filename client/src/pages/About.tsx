import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Target, Eye, Sparkles } from "lucide-react";

const stats = [
  { value: "10K+", label: "Happy Customers" },
  { value: "200+", label: "Shoe Models" },
  { value: "15+", label: "Years Experience" },
  { value: "50+", label: "Awards Won" },
];

const values = [
  {
    icon: Target,
    title: "Our Mission",
    description: "To design footwear that blends innovation, comfort, and timeless style, made for people who move with purpose.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    description: "To become the world's most trusted footwear brand, known for quality craftsmanship and designs that inspire confidence.",
  },
  {
    icon: Sparkles,
    title: "Our Values",
    description: "Quality, innovation, sustainability, and customer satisfaction drive everything we do at KicksPlug.",
  },
];

export const About = (): JSX.Element => {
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
            <h1 className="font-bold text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight mb-4 sm:mb-6" data-testid="text-about-title">
              About KicksPlug
            </h1>
            <p className="font-medium text-white/80 text-sm sm:text-base lg:text-lg leading-7">
              We craft footwear that tells a story - your story. Every pair is designed with passion, built with purpose, and made to move with you.
            </p>
          </div>
        </div>
      </div>

      <section className="py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1270px] mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16">
            <div className="w-full lg:w-1/2">
              <div className="rounded-3xl overflow-hidden">
                <img
                  src="/figmaAssets/5-image-1.png"
                  alt="About KicksPlug"
                  className="w-full h-[300px] sm:h-[400px] lg:h-[500px] object-cover"
                  data-testid="img-about-hero"
                />
              </div>
            </div>
            <div className="w-full lg:w-1/2 flex flex-col gap-6">
              <h2 className="font-semibold text-[#1f2524] text-2xl sm:text-3xl lg:text-4xl" data-testid="text-our-story">
                Our Story
              </h2>
              <p className="font-medium text-[#1f2524]/70 text-sm sm:text-base leading-7">
                Founded with a passion for footwear that doesn't compromise on style or comfort, KicksPlug has grown from a small workshop to a trusted name in the shoe industry. We believe that the right pair of shoes can transform not just your look, but your entire day.
              </p>
              <p className="font-medium text-[#1f2524]/70 text-sm sm:text-base leading-7">
                Every shoe in our collection is carefully curated, combining cutting-edge design with premium materials. From casual everyday sneakers to statement pieces that turn heads, we have something for everyone who values quality and style.
              </p>
              <p className="font-medium text-[#1f2524]/70 text-sm sm:text-base leading-7">
                Our team of skilled designers and craftsmen work tirelessly to bring you footwear that meets the highest standards. We source sustainable materials whenever possible and ensure that every stitch, sole, and finish is perfect.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-[#f7f7f7] px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1270px] mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center" data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}>
                <p className="font-bold text-[#f36202] text-3xl sm:text-4xl lg:text-5xl mb-2">
                  {stat.value}
                </p>
                <p className="font-medium text-[#1f2524]/70 text-sm sm:text-base">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1270px] mx-auto">
          <h2 className="font-semibold text-[#1f2524] text-2xl sm:text-3xl lg:text-4xl text-center mb-10 sm:mb-14" data-testid="text-what-drives-us">
            What Drives Us
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {values.map((value) => (
              <Card key={value.title} className="bg-[#f7f7f7] border-0 rounded-3xl">
                <CardContent className="p-6 sm:p-8 flex flex-col gap-4 sm:gap-6">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 bg-[#1d4840] rounded-2xl flex items-center justify-center">
                    <value.icon className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
                  </div>
                  <h3 className="font-semibold text-[#1f2524] text-xl sm:text-2xl" data-testid={`text-value-${value.title.toLowerCase().replace(/\s+/g, '-')}`}>
                    {value.title}
                  </h3>
                  <p className="font-medium text-[#1f2524]/70 text-sm sm:text-base leading-7">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};
